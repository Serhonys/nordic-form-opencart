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
			'custom_css' => ''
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

		$setting_info = array();
		if ($this->request->server['REQUEST_METHOD'] != 'POST') {
			$setting_info = $this->model_setting_setting->getSetting('theme_nordic_form', $store_id);
		}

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

		$data['header'] = $this->load->controller('common/header');
		$data['column_left'] = $this->load->controller('common/column_left');
		$data['footer'] = $this->load->controller('common/footer');
		$this->response->setOutput($this->load->view('extension/theme/nordic_form', $data));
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
}
