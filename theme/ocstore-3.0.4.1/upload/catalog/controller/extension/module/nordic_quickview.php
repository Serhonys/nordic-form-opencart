<?php
class ControllerExtensionModuleNordicQuickview extends Controller {
	public function index() {
		$this->response->addHeader('Content-Type: application/json');
		$json = array();
		if (!$this->config->get('theme_nordic_form_quickview')) {
			$json['error'] = 'Быстрый просмотр выключен';
			$this->response->setOutput(json_encode($json));
			return;
		}
		$product_id = isset($this->request->get['product_id']) ? (int)$this->request->get['product_id'] : 0;
		$this->load->model('catalog/product');
		$this->load->model('tool/image');
		$product = $this->model_catalog_product->getProduct($product_id);
		if (!$product) {
			$json['error'] = 'Товар не найден';
		} else {
			$width = (int)$this->config->get('theme_nordic_form_image_thumb_width') ?: 600;
			$height = (int)$this->config->get('theme_nordic_form_image_thumb_height') ?: 600;
			$price = $this->currency->format($this->tax->calculate($product['price'], $product['tax_class_id'], $this->config->get('config_tax')), $this->session->data['currency']);
			$special = false;
			if ((float)$product['special']) {
				$special = $this->currency->format($this->tax->calculate($product['special'], $product['tax_class_id'], $this->config->get('config_tax')), $this->session->data['currency']);
			}
			$options = $this->model_catalog_product->getProductOptions($product_id);
			$json = array(
				'product_id' => $product_id,
				'name' => $product['name'],
				'model' => $product['model'],
				'thumb' => $product['image'] ? $this->model_tool_image->resize($product['image'], $width, $height) : '',
				'price' => $price,
				'special' => $special,
				'href' => $this->url->link('product/product', 'product_id=' . $product_id),
				'minimum' => $product['minimum'] > 0 ? $product['minimum'] : 1,
				'has_options' => !empty($options)
			);
		}
		$this->response->setOutput(json_encode($json));
	}
}
