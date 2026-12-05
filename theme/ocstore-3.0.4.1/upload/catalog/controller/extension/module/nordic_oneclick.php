<?php
class ControllerExtensionModuleNordicOneclick extends Controller {
	public function submit() {
		$this->response->addHeader('Content-Type: application/json');
		$json = array();
		if (!$this->config->get('theme_nordic_form_oneclick')) {
			$json['error'] = 'Модуль выключен в настройках темы';
		}
		$phone = isset($this->request->post['phone']) ? trim($this->request->post['phone']) : '';
		$name = isset($this->request->post['name']) ? trim($this->request->post['name']) : '';
		$product_id = isset($this->request->post['product_id']) ? (int)$this->request->post['product_id'] : 0;
		if (!$json && utf8_strlen($phone) < 5) {
			$json['error'] = 'Укажите телефон';
		}
		if (!$json) {
			$this->load->model('catalog/product');
			$product = $this->model_catalog_product->getProduct($product_id);
			$total = $product ? ($product['special'] ? $product['special'] : $product['price']) : 0;
			$this->db->query("INSERT INTO `" . DB_PREFIX . "nordic_oneclick` SET product_id = '" . (int)$product_id . "', name = '" . $this->db->escape($name) . "', telephone = '" . $this->db->escape($phone) . "', total = '" . (float)$total . "', status = 'new', date_added = NOW()");
			$json['success'] = 'Заявка принята. Мы перезвоним.';
		}
		$this->response->setOutput(json_encode($json));
	}
}
