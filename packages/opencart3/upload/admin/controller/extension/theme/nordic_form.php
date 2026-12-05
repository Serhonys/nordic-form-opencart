<?php
class ControllerExtensionThemeNordicForm extends Controller {
	private $error = array();

	private function keys() {
		return array(
			'directory' => 'nordic_form',
			'status' => '1',
			'product_limit' => '12',
			'product_description_length' => '140',
			'image_category_width' => '400', 'image_category_height' => '400',
			'image_thumb_width' => '900', 'image_thumb_height' => '900',
			'image_popup_width' => '1400', 'image_popup_height' => '1400',
			'image_product_width' => '600', 'image_product_height' => '600',
			'image_additional_width' => '140', 'image_additional_height' => '140',
			'image_related_width' => '400', 'image_related_height' => '400',
			'image_compare_width' => '200', 'image_compare_height' => '200',
			'image_wishlist_width' => '200', 'image_wishlist_height' => '200',
			'image_cart_width' => '120', 'image_cart_height' => '120',
			'image_location_width' => '480', 'image_location_height' => '240',
			'accent' => '#111111',
			'radius' => '14',
			'menu_gap' => '16',
			'shell' => 'full',
			'scheme' => 'classic',
			'nav_bar' => 'bottom',
			'cart_style' => 'dropdown',
			'top_style' => 'light',
			'search_style' => 'pill',
			'mega' => '06',
			'brand' => 'NORDIC FORM',
			'tagline' => 'Архитектурная мебель',
			'phone' => '',
			'hours' => 'Ежедневно 10:00–21:00',
			'promo' => 'Бесплатная доставка от 50 000',
			'city' => 'Москва',
			'sticky' => '1',
			'tabbar' => '1',
			'cookie' => '1',
			'show_tagline' => '0',
			'show_catalog' => '1',
			'show_search' => '1',
			'show_account' => '1',
			'show_compare' => '0',
			'show_wishlist' => '1',
			'show_cart_sum' => '1',
			'show_sale' => '1',
			'top_city' => '1',
			'top_links' => '1',
			'top_promo' => '0',
			'top_phone' => '1',
			'top_hours' => '1',
			'top_locale' => '1',
			'oneclick' => '1',
			'quickview' => '1',
			'livesearch' => '1',
			'viewed' => '1',
			'callback' => '1',
			'stickers' => '1',
			'installment' => '1',
			'urgency' => '1',
			'freeship' => '1',
			'newsletter' => '1',
			'custom_css' => '',
			'config' => '',
			'draft' => '',
			'preview_token' => ''
		);
	}

	public function index() {
		$this->load->language('extension/theme/nordic_form');
		$this->document->setTitle($this->language->get('heading_title'));
		$this->load->model('setting/setting');

		if (($this->request->server['REQUEST_METHOD'] == 'POST') && $this->validate()) {
			$checkboxes = array('status','sticky','tabbar','cookie','show_tagline','show_catalog','show_search','show_account','show_compare','show_wishlist','show_cart_sum','show_sale','top_city','top_links','top_promo','top_phone','top_hours','top_locale','oneclick','quickview','livesearch','viewed','callback','stickers','installment','urgency','freeship','newsletter');
			foreach ($checkboxes as $key) {
				$full = 'theme_nordic_form_' . $key;
				if (!isset($this->request->post[$full])) {
					$this->request->post[$full] = '0';
				}
			}
			$store_id = isset($this->request->get['store_id']) ? (int)$this->request->get['store_id'] : 0;
			// Sync flat Architect fields into published JSON document (DB authority).
			$this->request->post['theme_nordic_form_config'] = $this->buildConfigDocument($this->request->post, $store_id, 'published');
			$this->request->post['theme_nordic_form_draft'] = $this->buildConfigDocument($this->request->post, $store_id, 'draft');
			$this->model_setting_setting->editSetting('theme_nordic_form', $this->request->post, $store_id);
			$this->session->data['success'] = $this->language->get('text_success');
			$this->response->redirect($this->url->link('marketplace/extension', 'user_token=' . $this->session->data['user_token'] . '&type=theme', true));
		}

		$data['error_warning'] = isset($this->error['warning']) ? $this->error['warning'] : '';
		foreach (array('product_limit','product_description_length','image_category','image_thumb','image_popup','image_product','image_additional','image_related','image_compare','image_wishlist','image_cart','image_location') as $err) {
			$data['error_' . $err] = isset($this->error[$err]) ? $this->error[$err] : '';
		}

		$store_id = isset($this->request->get['store_id']) ? (int)$this->request->get['store_id'] : 0;

		$data['breadcrumbs'] = array();
		$data['breadcrumbs'][] = array('text' => $this->language->get('text_home'), 'href' => $this->url->link('common/dashboard', 'user_token=' . $this->session->data['user_token'], true));
		$data['breadcrumbs'][] = array('text' => $this->language->get('text_extension'), 'href' => $this->url->link('marketplace/extension', 'user_token=' . $this->session->data['user_token'] . '&type=theme', true));
		$data['breadcrumbs'][] = array('text' => $this->language->get('heading_title'), 'href' => $this->url->link('extension/theme/nordic_form', 'user_token=' . $this->session->data['user_token'] . '&store_id=' . $store_id, true));

		$data['action'] = $this->url->link('extension/theme/nordic_form', 'user_token=' . $this->session->data['user_token'] . '&store_id=' . $store_id, true);
		$data['cancel'] = $this->url->link('marketplace/extension', 'user_token=' . $this->session->data['user_token'] . '&type=theme', true);
		$data['oneclick_admin'] = $this->url->link('extension/module/nordic_oneclick', 'user_token=' . $this->session->data['user_token'], true);
		$data['callback_admin'] = $this->url->link('extension/module/nordic_callback', 'user_token=' . $this->session->data['user_token'], true);
		$data['store_url'] = HTTP_CATALOG;
		$data['save_draft_url'] = $this->url->link('extension/theme/nordic_form/saveDraft', 'user_token=' . $this->session->data['user_token'] . '&store_id=' . $store_id, true);
		$data['publish_url'] = $this->url->link('extension/theme/nordic_form/publish', 'user_token=' . $this->session->data['user_token'] . '&store_id=' . $store_id, true);
		$data['user_token'] = $this->session->data['user_token'];
		$data['store_id'] = $store_id;
		$data['text_architects'] = $this->language->get('text_architects');
		$data['text_architects_help'] = $this->language->get('text_architects_help');
		$data['text_save_draft'] = $this->language->get('text_save_draft');
		$data['text_publish'] = $this->language->get('text_publish');
		$data['text_draft_status'] = $this->language->get('text_draft_status');
		$data['text_published_status'] = $this->language->get('text_published_status');
		$data['text_server_authority'] = $this->language->get('text_server_authority');
		$data['text_server_authority_short'] = $this->language->get('text_server_authority_short');
		$data['text_unsaved'] = $this->language->get('text_unsaved');
		$data['text_live_preview'] = $this->language->get('text_live_preview');
		$data['text_preview_page'] = $this->language->get('text_preview_page');
		$data['text_vp_desktop'] = $this->language->get('text_vp_desktop');
		$data['text_vp_tablet'] = $this->language->get('text_vp_tablet');
		$data['text_vp_mobile'] = $this->language->get('text_vp_mobile');
		$data['button_save'] = $this->language->get('button_save');
		$data['button_open_store'] = $this->language->get('button_open_store');

		$setting_info = array();
		if ($this->request->server['REQUEST_METHOD'] != 'POST') {
			$setting_info = $this->model_setting_setting->getSetting('theme_nordic_form', $store_id);
		}

		// Ensure preview token for iframe draft mode (catalog ?nf_preview=…)
		$preview_token = isset($setting_info['theme_nordic_form_preview_token']) ? $setting_info['theme_nordic_form_preview_token'] : '';
		if ($preview_token === '') {
			$preview_token = bin2hex(random_bytes(16));
			$setting_info['theme_nordic_form_preview_token'] = $preview_token;
			$this->model_setting_setting->editSetting('theme_nordic_form', array_merge(
				$this->model_setting_setting->getSetting('theme_nordic_form', $store_id),
				array('theme_nordic_form_preview_token' => $preview_token)
			), $store_id);
		}
		$data['theme_nordic_form_preview_token'] = $preview_token;

		$data['directories'] = array();
		foreach (glob(DIR_CATALOG . 'view/theme/*', GLOB_ONLYDIR) as $directory) {
			$data['directories'][] = basename($directory);
		}

		foreach ($this->keys() as $key => $default) {
			$full = 'theme_nordic_form_' . $key;
			if (isset($this->request->post[$full])) {
				$data[$full] = $this->request->post[$full];
			} elseif (isset($setting_info[$full])) {
				$data[$full] = $setting_info[$full];
			} else {
				$data[$full] = $default;
			}
		}

		$draft_raw = isset($setting_info['theme_nordic_form_draft']) ? $setting_info['theme_nordic_form_draft'] : '';
		$config_raw = isset($setting_info['theme_nordic_form_config']) ? $setting_info['theme_nordic_form_config'] : '';
		if (!$draft_raw) {
			$draft_raw = $this->buildConfigDocument($this->flattenForDoc($data), $store_id, 'draft');
		}
		if (!$config_raw) {
			$config_raw = $draft_raw;
		}
		$data['nf_draft_json'] = $draft_raw;
		$data['nf_config_json'] = $config_raw;

		$preview_pages = $this->buildPreviewPages();
		$data['preview_pages'] = $preview_pages;
		$pages_map = array();
		foreach ($preview_pages as $page) {
			$pages_map[$page['key']] = $page['url'];
		}
		$data['nf_arch_boot_json'] = json_encode(array(
			'storeUrl' => HTTP_CATALOG,
			'previewToken' => $preview_token,
			'saveDraftUrl' => html_entity_decode($data['save_draft_url'], ENT_QUOTES, 'UTF-8'),
			'publishUrl' => html_entity_decode($data['publish_url'], ENT_QUOTES, 'UTF-8'),
			'pages' => $pages_map,
			'i18n' => array(
				'draftStatus' => $data['text_draft_status'],
				'publishedStatus' => $data['text_published_status'],
				'unsaved' => $data['text_unsaved']
			)
		), JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);

		$data['header'] = $this->load->controller('common/header');
		$data['column_left'] = $this->load->controller('common/column_left');
		$data['footer'] = $this->load->controller('common/footer');
		$this->response->setOutput($this->load->view('extension/theme/nordic_form', $data));
	}

	/**
	 * Real storefront routes for Architects iframe preview.
	 */
	protected function buildPreviewPages() {
		$catalog = rtrim(HTTP_CATALOG, '/') . '/';
		$pages = array(
			array('key' => 'home', 'label' => 'Home', 'url' => $catalog . 'index.php?route=common/home'),
			array('key' => 'category', 'label' => 'Catalog', 'url' => $catalog . 'index.php?route=product/category'),
			array('key' => 'product', 'label' => 'Product', 'url' => $catalog . 'index.php?route=product/product'),
			array('key' => 'cart', 'label' => 'Cart', 'url' => $catalog . 'index.php?route=checkout/cart'),
			array('key' => 'checkout', 'label' => 'Checkout', 'url' => $catalog . 'index.php?route=checkout/checkout'),
			array('key' => 'special', 'label' => 'Specials', 'url' => $catalog . 'index.php?route=product/special'),
			array('key' => 'account', 'label' => 'Account', 'url' => $catalog . 'index.php?route=account/account')
		);

		$this->load->model('catalog/category');
		$this->load->model('catalog/product');
		$cats = $this->model_catalog_category->getCategories(0);
		if ($cats) {
			$first = reset($cats);
			$pages[1]['url'] = $catalog . 'index.php?route=product/category&path=' . (int)$first['category_id'];
			$pages[1]['label'] = 'Catalog · ' . $first['name'];
		}

		$filter = array('start' => 0, 'limit' => 1, 'filter_status' => 1, 'sort' => 'p.product_id', 'order' => 'ASC');
		$products = $this->model_catalog_product->getProducts($filter);
		if ($products) {
			$p = reset($products);
			$pages[2]['url'] = $catalog . 'index.php?route=product/product&product_id=' . (int)$p['product_id'];
			$pages[2]['label'] = 'PDP · #' . (int)$p['product_id'];
		}

		return $pages;
	}

	protected function validate() {
		if (!$this->user->hasPermission('modify', 'extension/theme/nordic_form')) {
			$this->error['warning'] = $this->language->get('error_permission');
		}
		if (empty($this->request->post['theme_nordic_form_product_limit'])) {
			$this->error['product_limit'] = $this->language->get('error_limit');
		}
		if (empty($this->request->post['theme_nordic_form_product_description_length'])) {
			$this->error['product_description_length'] = $this->language->get('error_limit');
		}
		$images = array('image_category','image_thumb','image_popup','image_product','image_additional','image_related','image_compare','image_wishlist','image_cart','image_location');
		foreach ($images as $image) {
			if (empty($this->request->post['theme_nordic_form_' . $image . '_width']) || empty($this->request->post['theme_nordic_form_' . $image . '_height'])) {
				$this->error[$image] = $this->language->get('error_' . $image);
			}
		}
		return !$this->error;
	}

	public function install() {
		$this->load->model('setting/event');
		$this->model_setting_event->deleteEventByCode('nordic_form');
		$this->model_setting_event->addEvent('nordic_form', 'catalog/view/*/before', 'extension/theme/nordic_form/event');

		$this->db->query("CREATE TABLE IF NOT EXISTS `" . DB_PREFIX . "nordic_oneclick` (
			`oneclick_id` INT(11) NOT NULL AUTO_INCREMENT,
			`product_id` INT(11) NOT NULL,
			`name` VARCHAR(64) NOT NULL DEFAULT '',
			`telephone` VARCHAR(32) NOT NULL,
			`total` DECIMAL(15,4) NOT NULL DEFAULT 0,
			`status` VARCHAR(32) NOT NULL DEFAULT 'new',
			`date_added` DATETIME NOT NULL,
			PRIMARY KEY (`oneclick_id`)
		) ENGINE=InnoDB DEFAULT CHARSET=utf8");

		$this->db->query("CREATE TABLE IF NOT EXISTS `" . DB_PREFIX . "nordic_callback` (
			`callback_id` INT(11) NOT NULL AUTO_INCREMENT,
			`name` VARCHAR(64) NOT NULL DEFAULT '',
			`telephone` VARCHAR(32) NOT NULL,
			`comment` TEXT NOT NULL,
			`status` VARCHAR(32) NOT NULL DEFAULT 'new',
			`date_added` DATETIME NOT NULL,
			PRIMARY KEY (`callback_id`)
		) ENGINE=InnoDB DEFAULT CHARSET=utf8");
	}

	public function uninstall() {
		$this->load->model('setting/event');
		$this->model_setting_event->deleteEventByCode('nordic_form');
	}

	protected function flattenForDoc($data) {
		$post = array();
		foreach ($this->keys() as $key => $default) {
			$full = 'theme_nordic_form_' . $key;
			$post[$full] = isset($data[$full]) ? $data[$full] : $default;
		}
		return $post;
	}

	/**
	 * Build Architects JSON document for oc_setting (replaces prototype localStorage).
	 * Contract: contracts/theme-settings-persistence.md
	 */
	protected function buildConfigDocument($post, $store_id, $status = 'published') {
		$g = function ($key, $default = '') use ($post) {
			$full = 'theme_nordic_form_' . $key;
			return isset($post[$full]) ? $post[$full] : $default;
		};

		$doc = array(
			'schemaVersion' => 1,
			'storeId' => (int)$store_id,
			'languageId' => (int)$this->config->get('config_language_id'),
			'status' => $status,
			'updatedAt' => gmdate('c'),
			'global' => array(
				'brandName' => $g('brand', 'NORDIC FORM'),
				'tagline' => $g('tagline', ''),
				'showTagline' => (bool)(int)$g('show_tagline', 0),
				'accent' => $g('accent', '#111111'),
				'radius' => (string)$g('radius', '14'),
				'borderStyle' => 'hairline',
				'density' => 'expanded',
				'canvasColor' => '#FAFAFA',
				'inkColor' => '#111111'
			),
			'header' => array(
				'scheme' => $g('scheme', 'classic'),
				'shell' => $g('shell', 'full'),
				'navBar' => $g('nav_bar', 'bottom'),
				'cartStyle' => $g('cart_style', 'drawer'),
				'accountStyle' => 'modal',
				'searchStyle' => $g('search_style', 'pill'),
				'topStyle' => $g('top_style', 'light'),
				'mega' => $g('mega', '06'),
				'menuGap' => (string)$g('menu_gap', '16'),
				'menuShowCounters' => true,
				'mobileHeaderStyle' => 'compact-56',
				'showMobileTabbar' => (bool)(int)$g('tabbar', 1),
				'showCatalogBtn' => (bool)(int)$g('show_catalog', 1),
				'showSearch' => (bool)(int)$g('show_search', 1),
				'showAccount' => (bool)(int)$g('show_account', 1),
				'showCompare' => (bool)(int)$g('show_compare', 0),
				'showWishlist' => (bool)(int)$g('show_wishlist', 1),
				'showCartTotal' => (bool)(int)$g('show_cart_sum', 1),
				'showSaleBadge' => (bool)(int)$g('show_sale', 1),
				'showTopCity' => (bool)(int)$g('top_city', 1),
				'showTopLinks' => (bool)(int)$g('top_links', 1),
				'showTopPromo' => (bool)(int)$g('top_promo', 0),
				'showTopPhone' => (bool)(int)$g('top_phone', 1),
				'showTopHours' => (bool)(int)$g('top_hours', 1),
				'showTopSocials' => true,
				'showTopLocale' => (bool)(int)$g('top_locale', 1),
				'sticky' => (bool)(int)$g('sticky', 1),
				'promoText' => $g('promo', ''),
				'phone' => $g('phone', ''),
				'hours' => $g('hours', ''),
				'city' => $g('city', ''),
				'citiesCsv' => '',
				'socials' => array()
			),
			'product' => array(
				'galleryMode' => 'grid',
				'density' => 'expanded',
				'showDiscount' => (bool)(int)$g('show_sale', 1),
				'showUrgency' => (bool)(int)$g('urgency', 1),
				'showShippingBar' => (bool)(int)$g('freeship', 1),
				'oneclick' => (bool)(int)$g('oneclick', 1),
				'showInstallment' => (bool)(int)$g('installment', 1),
				'showBlueprint' => true,
				'installmentParts' => 4,
				'freeShippingThreshold' => 50000,
				'quickview' => (bool)(int)$g('quickview', 1)
			),
			'catalog' => array(
				'productLimit' => (int)$g('product_limit', 12),
				'showCompareOnCard' => (bool)(int)$g('show_compare', 0),
				'showQuickAdd' => true,
				'emptyTitle' => '',
				'emptyBody' => ''
			),
			'footer' => array(
				'newsletter' => (bool)(int)$g('newsletter', 1),
				'subscribeLabel' => '',
				'columns' => array()
			),
			'checkout' => array(
				'layout' => 'steps',
				'showSummaryAside' => true,
				'labelGuest' => '',
				'labelLogin' => '',
				'labelBilling' => '',
				'labelShipping' => '',
				'labelShippingMethod' => '',
				'labelPayment' => '',
				'labelConfirm' => '',
				'confirmHelp' => ''
			)
		);

		return json_encode($doc, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
	}

	/** AJAX: save draft JSON body → theme_nordic_form_draft */
	public function saveDraft() {
		$this->load->language('extension/theme/nordic_form');
		$json = array();
		if (!$this->user->hasPermission('modify', 'extension/theme/nordic_form')) {
			$json['error'] = $this->language->get('error_permission');
		} else {
			$store_id = isset($this->request->get['store_id']) ? (int)$this->request->get['store_id'] : 0;
			$raw = file_get_contents('php://input');
			$doc = json_decode($raw, true);
			if (!is_array($doc)) {
				$json['error'] = 'Invalid JSON';
			} else {
				$doc['status'] = 'draft';
				$doc['updatedAt'] = gmdate('c');
				$doc['storeId'] = $store_id;
				$this->load->model('setting/setting');
				$settings = $this->model_setting_setting->getSetting('theme_nordic_form', $store_id);
				$settings['theme_nordic_form_draft'] = json_encode($doc, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
				$this->model_setting_setting->editSetting('theme_nordic_form', $settings, $store_id);
				$json['success'] = true;
				$json['updatedAt'] = $doc['updatedAt'];
			}
		}
		$this->response->addHeader('Content-Type: application/json');
		$this->response->setOutput(json_encode($json));
	}

	/** AJAX: publish draft → theme_nordic_form_config (live storefront) */
	public function publish() {
		$this->load->language('extension/theme/nordic_form');
		$json = array();
		if (!$this->user->hasPermission('modify', 'extension/theme/nordic_form')) {
			$json['error'] = $this->language->get('error_permission');
		} else {
			$store_id = isset($this->request->get['store_id']) ? (int)$this->request->get['store_id'] : 0;
			$this->load->model('setting/setting');
			$settings = $this->model_setting_setting->getSetting('theme_nordic_form', $store_id);
			$raw = isset($settings['theme_nordic_form_draft']) ? $settings['theme_nordic_form_draft'] : '';
			$body = file_get_contents('php://input');
			if ($body) {
				$from_body = json_decode($body, true);
				if (is_array($from_body)) {
					$raw = json_encode($from_body, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
				}
			}
			$doc = json_decode($raw, true);
			if (!is_array($doc)) {
				$json['error'] = 'No draft to publish';
			} else {
				$doc['status'] = 'published';
				$doc['updatedAt'] = gmdate('c');
				$encoded = json_encode($doc, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
				$settings['theme_nordic_form_config'] = $encoded;
				$settings['theme_nordic_form_draft'] = $encoded;
				// Mirror flat keys used by catalog pack()
				if (!empty($doc['global']['brandName'])) {
					$settings['theme_nordic_form_brand'] = $doc['global']['brandName'];
				}
				if (!empty($doc['global']['tagline'])) {
					$settings['theme_nordic_form_tagline'] = $doc['global']['tagline'];
				}
				if (!empty($doc['global']['accent'])) {
					$settings['theme_nordic_form_accent'] = $doc['global']['accent'];
				}
				if (!empty($doc['header']['scheme'])) {
					$settings['theme_nordic_form_scheme'] = $doc['header']['scheme'];
				}
				if (!empty($doc['header']['shell'])) {
					$settings['theme_nordic_form_shell'] = $doc['header']['shell'];
				}
				if (!empty($doc['header']['cartStyle'])) {
					$settings['theme_nordic_form_cart_style'] = $doc['header']['cartStyle'];
				}
				$this->model_setting_setting->editSetting('theme_nordic_form', $settings, $store_id);
				$json['success'] = true;
				$json['updatedAt'] = $doc['updatedAt'];
			}
		}
		$this->response->addHeader('Content-Type: application/json');
		$this->response->setOutput(json_encode($json));
	}
}
