<?php
namespace Opencart\Admin\Controller\Extension\NordicForm\Theme;
class NordicForm extends \Opencart\System\Engine\Controller {
	public function index(): void {
		$this->load->language('extension/nordic_form/theme/nordic_form');
		$this->document->setTitle($this->language->get('heading_title'));

		$store_id = isset($this->request->get['store_id']) ? (int)$this->request->get['store_id'] : 0;
		$data['breadcrumbs'] = array();
		$data['breadcrumbs'][] = array('text' => $this->language->get('text_home'), 'href' => $this->url->link('common/dashboard', 'user_token=' . $this->session->data['user_token']));
		$data['breadcrumbs'][] = array('text' => $this->language->get('text_extension'), 'href' => $this->url->link('marketplace/extension', 'user_token=' . $this->session->data['user_token'] . '&type=theme'));
		$data['breadcrumbs'][] = array('text' => $this->language->get('heading_title'), 'href' => $this->url->link('extension/nordic_form/theme/nordic_form', 'user_token=' . $this->session->data['user_token'] . '&store_id=' . $store_id));
		$data['save'] = $this->url->link('extension/nordic_form/theme/nordic_form.save', 'user_token=' . $this->session->data['user_token'] . '&store_id=' . $store_id);
		$data['back'] = $this->url->link('marketplace/extension', 'user_token=' . $this->session->data['user_token'] . '&type=theme');

		$keys = array(
			'theme_nordic_form_status' => 1,
			'theme_nordic_form_accent' => '#111111',
			'theme_nordic_form_radius' => '14',
			'theme_nordic_form_shell' => 'full',
			'theme_nordic_form_brand' => $this->config->get('config_name'),
			'theme_nordic_form_tagline' => 'Архитектурная мебель',
			'theme_nordic_form_phone' => $this->config->get('config_telephone'),
			'theme_nordic_form_mega' => '06',
			'theme_nordic_form_promo' => 'Бесплатная доставка от 50 000',
		);
		foreach ($keys as $key => $default) {
			$stored = $this->config->get($key);
			$data[$key] = ($stored === null || $stored === '') ? $default : $stored;
		}
		$data['heading_title'] = $this->language->get('heading_title');
		$data['text_edit'] = $this->language->get('text_edit');
		$data['entry_status'] = $this->language->get('entry_status');
		$data['entry_accent'] = $this->language->get('entry_accent');
		$data['entry_shell'] = $this->language->get('entry_shell');
		$data['entry_brand'] = $this->language->get('entry_brand');
		$data['entry_tagline'] = $this->language->get('entry_tagline');
		$data['entry_phone'] = $this->language->get('entry_phone');
		$data['entry_mega'] = $this->language->get('entry_mega');
		$data['header'] = $this->load->controller('common/header');
		$data['column_left'] = $this->load->controller('common/column_left');
		$data['footer'] = $this->load->controller('common/footer');
		$this->response->setOutput($this->load->view('extension/nordic_form/theme/nordic_form', $data));
	}

	public function save(): void {
		$this->load->language('extension/nordic_form/theme/nordic_form');
		$store_id = isset($this->request->get['store_id']) ? (int)$this->request->get['store_id'] : 0;
		$json = array();
		if (!$this->user->hasPermission('modify', 'extension/nordic_form/theme/nordic_form')) {
			$json['error'] = $this->language->get('error_permission');
		}
		if (!$json) {
			if (!isset($this->request->post['theme_nordic_form_status'])) {
				$this->request->post['theme_nordic_form_status'] = 0;
			}
			$this->load->model('setting/setting');
			$this->model_setting_setting->editSetting('theme_nordic_form', $this->request->post, $store_id);
			$json['success'] = $this->language->get('text_success');
		}
		$this->response->addHeader('Content-Type: application/json');
		$this->response->setOutput(json_encode($json));
	}

	public function install(): void {
		if ($this->user->hasPermission('modify', 'extension/theme')) {
			$this->load->model('setting/startup');
			$this->model_setting_startup->addStartup(array(
				'code' => 'nordic_form',
				'description' => 'NORDIC FORM theme',
				'action' => 'catalog/extension/nordic_form/startup/nordic_form',
				'status' => 1,
				'sort_order' => 1,
			));
		}
	}

	public function uninstall(): void {
		if ($this->user->hasPermission('modify', 'extension/theme')) {
			$this->load->model('setting/startup');
			$this->model_setting_startup->deleteStartupByCode('nordic_form');
		}
	}
}
