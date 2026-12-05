<?php
class ControllerExtensionModuleNordicViewed extends Controller {
	public function index() {
		if (!$this->config->get('theme_nordic_form_viewed')) {
			return '';
		}
		$ids = array();
		if (isset($this->request->cookie['nf_viewed'])) {
			$ids = array_filter(array_map('intval', explode(',', $this->request->cookie['nf_viewed'])));
		}
		if (isset($this->request->get['product_id'])) {
			$current = (int)$this->request->get['product_id'];
			$ids = array_values(array_diff($ids, array($current)));
			array_unshift($ids, $current);
			$ids = array_slice($ids, 0, 12);
			setcookie('nf_viewed', implode(',', $ids), time() + 60 * 60 * 24 * 30, '/');
			$ids = array_slice($ids, 1, 8);
		} else {
			$ids = array_slice($ids, 0, 8);
		}
		if (!$ids) {
			return '';
		}
		$this->load->model('catalog/product');
		$this->load->model('tool/image');
		$this->load->language('product/product');
		$products = array();
		$width = (int)$this->config->get('theme_nordic_form_image_related_width') ?: 400;
		$height = (int)$this->config->get('theme_nordic_form_image_related_height') ?: 400;
		foreach ($ids as $product_id) {
			$result = $this->model_catalog_product->getProduct($product_id);
			if (!$result) continue;
			$price = $this->currency->format($this->tax->calculate($result['price'], $result['tax_class_id'], $this->config->get('config_tax')), $this->session->data['currency']);
			$special = false;
			if ((float)$result['special']) {
				$special = $this->currency->format($this->tax->calculate($result['special'], $result['tax_class_id'], $this->config->get('config_tax')), $this->session->data['currency']);
			}
			$products[] = array(
				'product_id' => $result['product_id'],
				'thumb' => $result['image'] ? $this->model_tool_image->resize($result['image'], $width, $height) : '',
				'name' => $result['name'],
				'price' => $price,
				'special' => $special,
				'minimum' => $result['minimum'] > 0 ? $result['minimum'] : 1,
				'href' => $this->url->link('product/product', 'product_id=' . $result['product_id'])
			);
		}
		if (!$products) return '';
		$data['products'] = $products;
		$data['button_cart'] = $this->language->get('button_cart');
		$data['button_wishlist'] = $this->language->get('button_wishlist');
		$data['button_compare'] = $this->language->get('button_compare');
		return $this->load->view('extension/module/nordic_viewed', $data);
	}
}
