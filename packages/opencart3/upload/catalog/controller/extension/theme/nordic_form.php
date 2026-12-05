<?php
class ControllerExtensionThemeNordicForm extends Controller {
	public function event(&$route, &$data, &$output = null) {
		if ($this->config->get('config_theme') !== 'nordic_form') {
			return;
		}

		$this->load->language('extension/theme/nordic_form');

		// Ensure theme chrome strings are always present in Twig $data
		foreach (array(
			'text_catalog','text_shop','text_call','text_menu','text_home_nav','text_search_ph',
			'text_delivery','text_showrooms','text_cookie','text_cookie_ok','text_free_ship',
			'text_free_ship_note','text_oneclick','text_oneclick_name','text_oneclick_phone',
			'text_oneclick_submit','text_callback','text_callback_comment','text_callback_submit',
			'text_quickview','text_cart_drawer','text_checkout_go','text_wishlist_short',
			'text_add_interior','text_kit','text_all_photos','text_studio','text_detail',
			'text_interior','text_zoom_note','text_tab_ship','text_ship_body','text_hero_fallback',
			'text_hero_lede','text_mobile_nav','text_archive','text_tab_desc','text_tab_spec',
			'text_tab_plan','text_tab_rev','text_spec_empty','text_viewed','text_view',
			'text_categories','text_all','text_featured','text_new','text_specials','text_view_all',
			'text_manufacturers','text_brands_all','text_banner_archive','text_banner_archive_meta',
			'text_banner_catalog','text_banner_catalog_meta','text_banner_journal','text_banner_journal_meta',
			'text_usp_1_title','text_usp_1_text','text_usp_2_title','text_usp_2_text',
			'text_usp_3_title','text_usp_3_text','text_usp_4_title','text_usp_4_text',
			'text_filters','text_availability','text_in_stock','text_on_sale','text_sort','text_show',
			'text_grid','text_list','text_cart_empty','text_continue_shopping',
			'text_fact_1_kicker','text_fact_1_title','text_fact_1_text',
			'text_fact_2_kicker','text_fact_2_title','text_fact_2_text',
			'text_fact_3_kicker','text_fact_3_title','text_fact_3_text',
			'text_plan_head','text_unit_cm','text_dim_depth','text_dim_width',
			'text_ship_threshold','text_return_body','text_ships_today',
			'text_installment','text_installment_parts','text_urgency',
			'text_option_base','text_option_selected','text_option_extras',
			'text_qv_has_options','text_qv_add'
		) as $key) {
			if (!isset($data[$key])) {
				$data[$key] = $this->language->get($key);
			}
		}

		if (!isset($data['nf'])) {
			$data['nf'] = $this->pack();
		}

		// Inject Architects JSON (draft when ?nf_preview=token matches; else published)
		if (!isset($data['nf_config'])) {
			$data['nf_config'] = $this->activeConfig();
		}

		// OC Twig ArrayLoader cannot {% include %} sibling templates — pre-render cards.
		$this->hydrateProductCards($route, $data);
		$this->hydrateHome($route, $data);
		$this->hydrateCategory($route, $data);
		$this->hydrateEmptyCart($route, $data);
		$this->hydrateCheckoutSummary($route, $data);

		if ($route === 'common/footer' && !empty($data['nf']['viewed'])) {
			$data['nf_viewed'] = $this->load->controller('extension/module/nordic_viewed');
		}
	}

	/**
	 * Stage 6 checkout aside: empty plane or filled cart lines (not Bootstrap panels).
	 */
	protected function hydrateCheckoutSummary($route, &$data) {
		if ($route !== 'checkout/checkout') {
			return;
		}

		$products = array();
		$totals = array();
		$has = ($this->cart->hasProducts() || !empty($this->session->data['vouchers']));

		if ($has) {
			$this->load->model('tool/image');
			foreach ($this->cart->getProducts() as $product) {
				$image = '';
				if ($product['image']) {
					$image = $this->model_tool_image->resize(
						$product['image'],
						(int)$this->config->get('theme_' . $this->config->get('config_theme') . '_image_cart_width') ?: 120,
						(int)$this->config->get('theme_' . $this->config->get('config_theme') . '_image_cart_height') ?: 120
					);
				}
				$products[] = array(
					'name'     => $product['name'],
					'quantity' => $product['quantity'],
					'price'    => $this->currency->format($this->tax->calculate($product['price'], $product['tax_class_id'], $this->config->get('config_tax')), $this->session->data['currency']),
					'total'    => $this->currency->format($this->tax->calculate($product['price'], $product['tax_class_id'], $this->config->get('config_tax')) * $product['quantity'], $this->session->data['currency']),
					'thumb'    => $image,
					'href'     => $this->url->link('product/product', 'product_id=' . $product['product_id'])
				);
			}

			// Lightweight aside totals (avoid shipping/coupon modules that need address session)
			$currency = isset($this->session->data['currency']) ? $this->session->data['currency'] : $this->config->get('config_currency');
			$sub = $this->cart->getSubTotal();
			$tax_sum = 0;
			foreach ($this->cart->getTaxes() as $tax_rate) {
				$tax_sum += $tax_rate;
			}
			$this->load->language('extension/total/sub_total');
			$totals[] = array(
				'title' => $this->language->get('text_sub_total'),
				'text'  => $this->currency->format($sub, $currency)
			);
			if ($tax_sum > 0) {
				$this->load->language('extension/total/tax');
				$totals[] = array(
					'title' => $this->language->get('text_tax'),
					'text'  => $this->currency->format($tax_sum, $currency)
				);
			}
			$this->load->language('extension/total/total');
			$totals[] = array(
				'title' => $this->language->get('text_total'),
				'text'  => $this->currency->format($sub + $tax_sum, $currency)
			);
		}

		$data['nf_checkout_summary'] = array(
			'empty'    => !$has,
			'products' => $products,
			'totals'   => $totals,
			'cart'     => $this->url->link('checkout/cart')
		);
		if (empty($data['text_cart_empty'])) {
			$data['text_cart_empty'] = $this->language->get('text_cart_empty');
		}
	}

	/**
	 * ocStore renders empty cart via error/not_found — flag Stage 6 empty composition.
	 */
	protected function hydrateEmptyCart($route, &$data) {
		if ($route !== 'error/not_found') {
			return;
		}

		$is_cart = false;
		if (!empty($data['breadcrumbs']) && is_array($data['breadcrumbs'])) {
			foreach ($data['breadcrumbs'] as $crumb) {
				if (!empty($crumb['href']) && strpos($crumb['href'], 'route=checkout/cart') !== false) {
					$is_cart = true;
					break;
				}
			}
		}

		if (!$is_cart && isset($this->request->get['route']) && $this->request->get['route'] === 'checkout/cart') {
			$is_cart = true;
		}

		if (!$is_cart) {
			return;
		}

		$this->load->language('checkout/cart');
		$data['nf_empty_cart'] = true;
		$data['heading_title'] = $this->language->get('heading_title');
		if (empty($data['text_cart_empty'])) {
			$data['text_cart_empty'] = $this->language->get('text_empty');
		}
		if (empty($data['text_continue_shopping'])) {
			$data['text_continue_shopping'] = $this->language->get('button_shopping');
		}
		if (empty($data['continue'])) {
			$data['continue'] = $this->url->link('common/home');
		}
	}

	/** True when Architects iframe passes a matching preview token. */
	protected function isPreviewMode() {
		$token = isset($this->request->get['nf_preview']) ? (string)$this->request->get['nf_preview'] : '';
		if ($token === '') {
			return false;
		}
		$expected = (string)$this->config->get('theme_nordic_form_preview_token');
		return ($expected !== '' && hash_equals($expected, $token));
	}

	/** Draft document when previewing; otherwise published config. */
	protected function activeConfig() {
		if ($this->isPreviewMode()) {
			$raw = $this->config->get('theme_nordic_form_draft');
			if ($raw) {
				if (is_array($raw)) {
					$raw['status'] = 'draft';
					$raw['previewMode'] = true;
					return $raw;
				}
				$decoded = json_decode($raw, true);
				if (is_array($decoded)) {
					$decoded['status'] = 'draft';
					$decoded['previewMode'] = true;
					return $decoded;
				}
			}
		}
		return $this->publishedConfig();
	}

	/** Stage 6 home modules: banners, category tiles, manufacturers, USPs (OC catalog data). */
	protected function hydrateHome($route, &$data) {
		if ($route !== 'common/home') {
			return;
		}

		$lang = $this->language;
		$special = $this->url->link('product/special');
		$home = $this->url->link('common/home');
		$contact = $this->url->link('information/contact');

		if (!isset($data['nf_banners'])) {
			$data['nf_banners'] = array(
				array(
					'title' => $lang->get('text_banner_archive'),
					'meta'  => $lang->get('text_banner_archive_meta'),
					'href'  => $special,
					'dark'  => true
				),
				array(
					'title' => $lang->get('text_banner_catalog'),
					'meta'  => $lang->get('text_banner_catalog_meta'),
					'href'  => $this->url->link('product/category', 'path=20'),
					'dark'  => false
				),
				array(
					'title' => $lang->get('text_banner_journal'),
					'meta'  => $lang->get('text_banner_journal_meta'),
					'href'  => $this->url->link('blog/latest'),
					'dark'  => false
				)
			);
		}

		if (!isset($data['nf_home_categories'])) {
			$data['nf_home_categories'] = array();
			$this->load->model('catalog/category');
			$top = $this->model_catalog_category->getCategories(0);
			$count = 0;
			foreach ($top as $category) {
				if ($count >= 6) {
					break;
				}
				$data['nf_home_categories'][] = array(
					'name' => $category['name'],
					'href' => $this->url->link('product/category', 'path=' . $category['category_id'])
				);
				$count++;
			}
		}

		if (!isset($data['nf_manufacturers'])) {
			$data['nf_manufacturers'] = array();
			$this->load->model('catalog/manufacturer');
			$mans = $this->model_catalog_manufacturer->getManufacturers(array('sort' => 'name', 'order' => 'ASC'));
			$n = 0;
			foreach ($mans as $man) {
				if ($n >= 8) {
					break;
				}
				$data['nf_manufacturers'][] = array(
					'name' => $man['name'],
					'href' => $this->url->link('product/manufacturer/info', 'manufacturer_id=' . (int)$man['manufacturer_id'])
				);
				$n++;
			}
		}

		if (!isset($data['nf_usps'])) {
			$data['nf_usps'] = array(
				array('title' => $lang->get('text_usp_1_title'), 'text' => $lang->get('text_usp_1_text')),
				array('title' => $lang->get('text_usp_2_title'), 'text' => $lang->get('text_usp_2_text')),
				array('title' => $lang->get('text_usp_3_title'), 'text' => $lang->get('text_usp_3_text')),
				array('title' => $lang->get('text_usp_4_title'), 'text' => $lang->get('text_usp_4_text'))
			);
		}

		if (!isset($data['nf_home_links'])) {
			$data['nf_home_links'] = array(
				'categories'    => $this->url->link('product/category', 'path=20'),
				'special'       => $special,
				'manufacturers' => $this->url->link('product/manufacturer'),
				'home'          => $home,
				'contact'       => $contact
			);
		}
	}

	/** Category chips for Stage 6 filter bar (child / sibling categories). */
	protected function hydrateCategory($route, &$data) {
		if ($route !== 'product/category') {
			return;
		}

		if (!isset($data['nf_filter_chips'])) {
			$data['nf_filter_chips'] = array();
			if (!empty($data['categories']) && is_array($data['categories'])) {
				foreach ($data['categories'] as $cat) {
					$data['nf_filter_chips'][] = array(
						'name' => $cat['name'],
						'href' => $cat['href']
					);
				}
			}
		}
	}

	protected function hydrateProductCards($route, &$data) {
		$listing_routes = array(
			'product/category',
			'product/search',
			'product/special',
			'product/manufacturer_info',
			'extension/module/featured',
			'extension/module/latest',
			'extension/module/special',
			'extension/module/bestseller',
			'extension/module/nordic_viewed',
			'product/product', // related
			'account/wishlist'
		);

		if (!in_array($route, $listing_routes, true)) {
			return;
		}

		if (empty($data['products']) || !is_array($data['products'])) {
			return;
		}

		$this->load->language('product/product');
		$button_cart = $this->language->get('button_cart');
		$button_wishlist = $this->language->get('button_wishlist');
		$button_compare = $this->language->get('button_compare');
		$text_tax = $this->language->get('text_tax');

		foreach ($data['products'] as &$product) {
			if (!is_array($product) || empty($product['product_id'])) {
				continue;
			}
			$card_data = $product;
			$card_data['button_cart'] = $button_cart;
			$card_data['button_wishlist'] = $button_wishlist;
			$card_data['button_compare'] = $button_compare;
			$card_data['text_tax'] = $text_tax;
			$card_data['nf'] = isset($data['nf']) ? $data['nf'] : $this->pack();
			$product['nf_card'] = $this->load->view('product/nf_card', $card_data);
		}
		unset($product);
	}

	public function publishedConfig() {
		$raw = $this->config->get('theme_nordic_form_config');
		if (!$raw) {
			return array('schemaVersion' => 1, 'status' => 'published');
		}
		if (is_array($raw)) {
			return $raw;
		}
		$decoded = json_decode($raw, true);
		return is_array($decoded) ? $decoded : array('schemaVersion' => 1, 'status' => 'published');
	}

	public function pack() {
		$g = function ($key, $default = '') {
			$value = $this->config->get('theme_nordic_form_' . $key);
			return ($value === null || $value === '') ? $default : $value;
		};

		$jquery = 'catalog/view/javascript/jquery/jquery-3.7.0.min.js';
		foreach (array('jquery-3.7.1.min.js', 'jquery-3.7.0.min.js', 'jquery-3.5.1.min.js', 'jquery-2.1.1.min.js') as $file) {
			if (is_file(DIR_APPLICATION . 'view/javascript/jquery/' . $file)) {
				$jquery = 'catalog/view/javascript/jquery/' . $file;
				break;
			}
		}

		$config_doc = $this->activeConfig();
		$header = isset($config_doc['header']) && is_array($config_doc['header']) ? $config_doc['header'] : array();
		$global = isset($config_doc['global']) && is_array($config_doc['global']) ? $config_doc['global'] : array();
		$preview = $this->isPreviewMode();

		$bool = function ($arr, $key, $fallback) {
			if (array_key_exists($key, $arr)) {
				return !empty($arr[$key]) ? 1 : 0;
			}
			return (int)$fallback;
		};

		return array(
			'jquery'        => $jquery,
			'accent'        => isset($global['accent']) ? $global['accent'] : $g('accent', '#111111'),
			'radius'        => isset($global['radius']) ? $global['radius'] : $g('radius', '14'),
			'menu_gap'      => isset($header['menuGap']) ? $header['menuGap'] : $g('menu_gap', '16'),
			'shell'         => isset($header['shell']) ? $header['shell'] : $g('shell', 'full'),
			'scheme'        => isset($header['scheme']) ? $header['scheme'] : $g('scheme', 'classic'),
			'nav_bar'       => isset($header['navBar']) ? $header['navBar'] : $g('nav_bar', 'bottom'),
			'cart_style'    => isset($header['cartStyle']) ? $header['cartStyle'] : $g('cart_style', 'dropdown'),
			'top_style'     => isset($header['topStyle']) ? $header['topStyle'] : $g('top_style', 'light'),
			'search_style'  => isset($header['searchStyle']) ? $header['searchStyle'] : $g('search_style', 'pill'),
			'mega'          => isset($header['mega']) ? $header['mega'] : $g('mega', '06'),
			'brand'         => isset($global['brandName']) ? $global['brandName'] : $g('brand', 'NORDIC FORM'),
			'tagline'       => isset($global['tagline']) ? $global['tagline'] : $g('tagline', 'Architectural furniture'),
			'phone'         => isset($header['phone']) && $header['phone'] !== '' ? $header['phone'] : $g('phone', $this->config->get('config_telephone')),
			'hours'         => isset($header['hours']) && $header['hours'] !== '' ? $header['hours'] : $g('hours', 'Daily 10:00–21:00'),
			'promo'         => isset($header['promoText']) ? $header['promoText'] : $g('promo', 'Free delivery from 50 000'),
			'city'          => isset($header['city']) && $header['city'] !== '' ? $header['city'] : $g('city', 'Warsaw'),
			'sticky'        => $bool($header, 'sticky', $g('sticky', 1)),
			'tabbar'        => $bool($header, 'showMobileTabbar', $g('tabbar', 1)),
			'cookie'        => (int)$g('cookie', 1),
			'show_tagline'  => $bool($global, 'showTagline', $g('show_tagline', 0)),
			'show_catalog'  => $bool($header, 'showCatalogBtn', $g('show_catalog', 1)),
			'show_search'   => $bool($header, 'showSearch', $g('show_search', 1)),
			'show_account'  => $bool($header, 'showAccount', $g('show_account', 1)),
			'show_compare'  => $bool($header, 'showCompare', $g('show_compare', 0)),
			'show_wishlist' => $bool($header, 'showWishlist', $g('show_wishlist', 1)),
			'show_cart_sum' => $bool($header, 'showCartTotal', $g('show_cart_sum', 1)),
			'show_sale'     => $bool($header, 'showSaleBadge', $g('show_sale', 1)),
			'top_city'      => $bool($header, 'showTopCity', $g('top_city', 1)),
			'top_links'     => $bool($header, 'showTopLinks', $g('top_links', 1)),
			'top_promo'     => $bool($header, 'showTopPromo', $g('top_promo', 0)),
			'top_phone'     => $bool($header, 'showTopPhone', $g('top_phone', 1)),
			'top_hours'     => $bool($header, 'showTopHours', $g('top_hours', 1)),
			'top_locale'    => $bool($header, 'showTopLocale', $g('top_locale', 1)),
			'oneclick'      => (int)$g('oneclick', 1),
			'quickview'     => (int)$g('quickview', 1),
			'livesearch'    => (int)$g('livesearch', 1),
			'viewed'        => (int)$g('viewed', 1),
			'callback'      => (int)$g('callback', 1),
			'stickers'      => (int)$g('stickers', 1),
			'installment'   => (int)$g('installment', 1),
			'urgency'       => (int)$g('urgency', 1),
			'freeship'      => (int)$g('freeship', 1),
			'newsletter'    => (int)$g('newsletter', 1),
			'custom_css'    => $g('custom_css', ''),
			'preview_mode'  => $preview ? 1 : 0,
			'delivery'      => $this->url->link('information/information', 'information_id=' . (int)$this->config->get('config_account_id')),
			'home'          => $this->url->link('common/home'),
			'contact_url'   => $this->url->link('information/contact'),
			'special'       => $this->url->link('product/special'),
			'compare_href'  => $this->url->link('product/compare'),
		);
	}
}
