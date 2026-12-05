<?php
class ControllerExtensionModuleNordicCallback extends Controller {
	public function submit() {
		$this->response->addHeader('Content-Type: application/json');
		$json = array();
		if (!$this->config->get('theme_nordic_form_callback')) {
			$json['error'] = 'Модуль выключен в настройках темы';
		}
		$phone = isset($this->request->post['phone']) ? trim($this->request->post['phone']) : '';
		$name = isset($this->request->post['name']) ? trim($this->request->post['name']) : '';
		$comment = isset($this->request->post['comment']) ? trim($this->request->post['comment']) : '';
		if (!$json && utf8_strlen($phone) < 5) {
			$json['error'] = 'Укажите телефон';
		}
		if (!$json) {
			$this->db->query("INSERT INTO `" . DB_PREFIX . "nordic_callback` SET name = '" . $this->db->escape($name) . "', telephone = '" . $this->db->escape($phone) . "', comment = '" . $this->db->escape($comment) . "', status = 'new', date_added = NOW()");
			$json['success'] = 'Заявка на звонок отправлена';
		}
		$this->response->setOutput(json_encode($json));
	}
}
