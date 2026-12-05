<?php
class ControllerExtensionModuleNordicCallback extends Controller {
	public function index() {
		$this->document->setTitle('NORDIC FORM — обратные звонки');
		$data['rows'] = $this->db->query("SELECT callback_id AS oneclick_id, name, telephone, comment AS total, status, date_added FROM `" . DB_PREFIX . "nordic_callback` ORDER BY callback_id DESC LIMIT 100")->rows;
		$data['header'] = $this->load->controller('common/header');
		$data['column_left'] = $this->load->controller('common/column_left');
		$data['footer'] = $this->load->controller('common/footer');
		$data['heading'] = 'Заявки на обратный звонок';
		$this->response->setOutput($this->load->view('extension/module/nordic_requests', $data));
	}
	public function install() {}
	public function uninstall() {}
}
