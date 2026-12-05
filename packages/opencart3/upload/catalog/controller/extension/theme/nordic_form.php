<?php
class ControllerExtensionThemeNordicForm extends Controller {
	public function event(&$route, &$data, &$output = null) {
		if ($this->config->get('config_theme') !== 'nordic_form') {
			return;
		}

		if (!isset($data['nf'])) {
			$data['nf'] = $this->pack();
		}

		if ($route === 'common/footer' && !empty($data['nf']['viewed'])) {
			$data['nf_viewed'] = $this->load->controller('extension/module/nordic_viewed');
		}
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

		return array(
			'jquery'        => $jquery,
			'accent'        => $g('accent', '#111111'),
			'radius'        => $g('radius', '14'),
			'menu_gap'      => $g('menu_gap', '16'),
			'shell'         => $g('shell', 'full'),
			'scheme'        => $g('scheme', 'classic'),
			'nav_bar'       => $g('nav_bar', 'bottom'),
			'cart_style'    => $g('cart_style', 'dropdown'),
			'top_style'     => $g('top_style', 'light'),
			'search_style'  => $g('search_style', 'pill'),
			'mega'          => $g('mega', '06'),
			'brand'         => $g('brand', $this->config->get('config_name')),
			'tagline'       => $g('tagline', 'Архитектурная мебель'),
			'phone'         => $g('phone', $this->config->get('config_telephone')),
			'hours'         => $g('hours', 'Ежедневно 10:00–21:00'),
			'promo'         => $g('promo', 'Бесплатная доставка от 50 000'),
			'city'          => $g('city', 'Москва'),
			'sticky'        => (int)$g('sticky', 1),
			'tabbar'        => (int)$g('tabbar', 1),
			'cookie'        => (int)$g('cookie', 1),
			'show_tagline'  => (int)$g('show_tagline', 0),
			'show_catalog'  => (int)$g('show_catalog', 1),
			'show_search'   => (int)$g('show_search', 1),
			'show_account'  => (int)$g('show_account', 1),
			'show_compare'  => (int)$g('show_compare', 0),
			'show_wishlist' => (int)$g('show_wishlist', 1),
			'show_cart_sum' => (int)$g('show_cart_sum', 1),
			'show_sale'     => (int)$g('show_sale', 1),
			'top_city'      => (int)$g('top_city', 1),
			'top_links'     => (int)$g('top_links', 1),
			'top_promo'     => (int)$g('top_promo', 0),
			'top_phone'     => (int)$g('top_phone', 1),
			'top_hours'     => (int)$g('top_hours', 1),
			'top_locale'    => (int)$g('top_locale', 1),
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
			'delivery'      => $this->url->link('information/information', 'information_id=' . (int)$this->config->get('config_account_id')),
			'home'          => $this->url->link('common/home'),
			'contact_url'   => $this->url->link('information/contact'),
			'special'       => $this->url->link('product/special'),
			'compare_href'  => $this->url->link('product/compare'),
		);
	}
}
