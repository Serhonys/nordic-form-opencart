<?php
namespace Opencart\Catalog\Controller\Extension\NordicForm\Startup;
class NordicForm extends \Opencart\System\Engine\Controller {
	public function index(): void {
		if ($this->config->get('config_theme') == 'nordic_form' && $this->config->get('theme_nordic_form_status')) {
			$this->event->register('view/*/before', new \Opencart\System\Engine\Action('extension/nordic_form/startup/nordic_form.event'));
		}
	}

	public function event(string &$route, array &$args, mixed &$output): void {
		$args['nf'] = array(
			'accent'  => $this->config->get('theme_nordic_form_accent') ?: '#111111',
			'radius'  => $this->config->get('theme_nordic_form_radius') ?: '14',
			'shell'   => $this->config->get('theme_nordic_form_shell') ?: 'full',
			'brand'   => $this->config->get('theme_nordic_form_brand') ?: $this->config->get('config_name'),
			'tagline' => $this->config->get('theme_nordic_form_tagline') ?: '',
			'phone'   => $this->config->get('theme_nordic_form_phone') ?: $this->config->get('config_telephone'),
			'mega'    => $this->config->get('theme_nordic_form_mega') ?: '06',
			'promo'   => $this->config->get('theme_nordic_form_promo') ?: '',
		);

		$override = array('common/header', 'common/footer', 'common/home', 'common/menu', 'common/search');
		if (in_array($route, $override, true)) {
			$route = 'extension/nordic_form/' . $route;
		}
	}
}
