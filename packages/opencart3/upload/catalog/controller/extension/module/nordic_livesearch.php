<?php
class ControllerExtensionModuleNordicLivesearch extends Controller {
	public function index() {
		$this->response->addHeader('Content-Type: application/json');
		$products = array();
		if ($this->config->get('theme_nordic_form_livesearch')) {
			$q = isset($this->request->get['q']) ? $this->request->get['q'] : '';
			if (utf8_strlen($q) >= 2) {
				$this->load->model('catalog/product');
				$this->load->model('tool/image');
				$results = $this->model_catalog_product->getProducts(array(
					'filter_name' => $q,
					'start' => 0,
					'limit' => 6
				));
				foreach ($results as $result) {
					$price = $this->currency->format($this->tax->calculate($result['price'], $result['tax_class_id'], $this->config->get('config_tax')), $this->session->data['currency']);
					if ((float)$result['special']) {
						$price = $this->currency->format($this->tax->calculate($result['special'], $result['tax_class_id'], $this->config->get('config_tax')), $this->session->data['currency']);
					}
					$products[] = array(
						'name' => strip_tags(html_entity_decode($result['name'], ENT_QUOTES, 'UTF-8')),
						'thumb' => $result['image'] ? $this->model_tool_image->resize($result['image'], 80, 80) : '',
						'price' => $price,
						'href' => $this->url->link('product/product', 'product_id=' . $result['product_id'])
					);
				}
			}
		}
		$this->response->setOutput(json_encode(array('products' => $products)));
	}
}
