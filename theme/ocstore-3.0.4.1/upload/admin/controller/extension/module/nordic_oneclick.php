<?php
class ControllerExtensionModuleNordicOneclick extends Controller {
	public function index() {
		$this->document->setTitle('NORDIC FORM — заявки в 1 клик');
		$data['rows'] = $this->db->query("SELECT * FROM `" . DB_PREFIX . "nordic_oneclick` ORDER BY oneclick_id DESC LIMIT 100")->rows;
		$data['header'] = $this->load->controller('common/header');
		$data['column_left'] = $this->load->controller('common/column_left');
		$data['footer'] = $this->load->controller('common/footer');
		$data['heading'] = 'Заявки «Купить в 1 клик»';
		$this->response->setOutput($this->load->view('extension/module/nordic_requests', $data));
	}
	public function install() {}
	public function uninstall() {}
}
