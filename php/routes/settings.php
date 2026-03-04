<?php
namespace Routes;

use Core\Router;
use Core\Response;
use Core\Auth;
use Models\PublicSettings;

class SettingsRoutes {
    private $model;
    private $auth;

    public function __construct() {
        $this->model = new PublicSettings();
        $this->auth = new Auth();
    }

    public function getPublicSettings($params = []) {
        $appId = $params['id'] ?? Router::getQuery('app_id');
        
        if (!$appId) {
            Response::error('Missing app_id parameter', 400);
        }

        $settings = $this->model->getByAppId($appId);
        if (!$settings) {
            // Return default settings if not found
            $settings = [
                'app_id' => $appId,
                'site_title' => 'Rogue Element',
                'site_description' => 'Official website',
                'contact_email' => null,
                'contact_phone' => null,
                'social_links' => null,
            ];
        } else if ($settings['social_links']) {
            $settings['social_links'] = json_decode($settings['social_links'], true);
        }

        Response::success($settings, 'Public settings');
    }

    public function updateSettings($params = []) {
        // Require admin access
        $this->auth->requireRole('admin');

        $appId = $params['id'] ?? Router::getQuery('app_id');
        
        if (!$appId) {
            Response::error('Missing app_id parameter', 400);
        }

        $input = Router::getInput();
        $updateData = [];

        if (isset($input['site_title'])) $updateData['site_title'] = $input['site_title'];
        if (isset($input['site_description'])) $updateData['site_description'] = $input['site_description'];
        if (isset($input['site_logo'])) $updateData['site_logo'] = $input['site_logo'];
        if (isset($input['contact_email'])) $updateData['contact_email'] = $input['contact_email'];
        if (isset($input['contact_phone'])) $updateData['contact_phone'] = $input['contact_phone'];
        if (isset($input['address'])) $updateData['address'] = $input['address'];
        if (isset($input['social_links'])) $updateData['social_links'] = json_encode($input['social_links']);

        $this->model->updateByAppId($appId, $updateData);

        // Return updated settings
        $settings = $this->model->getByAppId($appId);
        if ($settings['social_links']) {
            $settings['social_links'] = json_decode($settings['social_links'], true);
        }

        Response::success($settings, 'Settings updated');
    }
}

// Register routes
return function($router) {
    $routes = new SettingsRoutes();

    // Public endpoint for getting app settings
    $router->get('/public-settings/{id}', function($id) use ($routes) {
        $routes->getPublicSettings(['id' => $id]);
    });

    $router->get('/apps/public/prod/public-settings/by-id/{id}', function($id) use ($routes) {
        // This endpoint matches the Base44 API format
        $routes->getPublicSettings(['id' => $id]);
    });

    // Admin endpoint for updating settings
    $router->put('/settings/{id}', function($id) use ($routes) {
        $routes->updateSettings(['id' => $id]);
    });
};
?>
