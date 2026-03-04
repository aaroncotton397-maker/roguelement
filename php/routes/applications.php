<?php
namespace Routes;

use Core\Router;
use Core\Response;
use Core\Auth;
use Models\Application;

class ApplicationRoutes {
    private $model;
    private $auth;

    public function __construct() {
        $this->model = new Application();
        $this->auth = new Auth();
    }

    public function index() {
        $page = Router::getQuery('page') ?? 1;
        $perPage = Router::getQuery('per_page') ?? 20;
        $query = Router::getQuery('query');
        $status = Router::getQuery('status');

        // Require authentication
        $this->auth->requireAuth();

        if ($query) {
            $data = $this->model->search($query);
            Response::success($data, 'Applications search results');
        }

        if ($status) {
            $data = $this->model->getByStatus($status);
            Response::success($data, "Applications with status: $status");
        }

        $result = $this->model->paginate($page, $perPage);
        Response::paginated($result['data'], $result['total'], $result['page'], $result['perPage'], 'Applications');
    }

    public function show($params = []) {
        // Require authentication
        $this->auth->requireAuth();

        $id = $params['id'] ?? null;
        if (!$id) {
            Response::error('ID parameter required', 400);
        }

        $application = $this->model->find($id);
        if (!$application) {
            Response::error('Application not found', 404);
        }

        Response::success($application, 'Application retrieved');
    }

    public function store() {
        $input = Router::getInput();

        // Validation
        $required = ['first_name', 'last_name', 'email'];
        foreach ($required as $field) {
            if (!isset($input[$field])) {
                Response::error("Missing required field: $field", 422);
            }
        }

        $id = $this->model->create([
            'first_name' => $input['first_name'],
            'last_name' => $input['last_name'],
            'email' => $input['email'],
            'phone' => $input['phone'] ?? null,
            'message' => $input['message'] ?? null,
            'status' => 'pending',
        ]);

        Response::success($this->model->find($id), 'Application submitted', 201);
    }

    public function update($params = []) {
        // Require admin access
        $this->auth->requireRole('admin');

        $id = $params['id'] ?? null;
        if (!$id) {
            Response::error('ID parameter required', 400);
        }

        if (!$this->model->find($id)) {
            Response::error('Application not found', 404);
        }

        $input = Router::getInput();
        $updateData = [];

        if (isset($input['status'])) $updateData['status'] = $input['status'];
        if (isset($input['first_name'])) $updateData['first_name'] = $input['first_name'];
        if (isset($input['last_name'])) $updateData['last_name'] = $input['last_name'];
        if (isset($input['email'])) $updateData['email'] = $input['email'];
        if (isset($input['phone'])) $updateData['phone'] = $input['phone'];
        if (isset($input['message'])) $updateData['message'] = $input['message'];

        $this->model->update($id, $updateData);
        Response::success($this->model->find($id), 'Application updated');
    }

    public function delete($params = []) {
        // Require admin access
        $this->auth->requireRole('admin');

        $id = $params['id'] ?? null;
        if (!$id) {
            Response::error('ID parameter required', 400);
        }

        if (!$this->model->find($id)) {
            Response::error('Application not found', 404);
        }

        $this->model->delete($id);
        Response::success(null, 'Application deleted', 204);
    }

    public function pending() {
        // Require admin access
        $this->auth->requireRole('admin');

        $data = $this->model->getPending();
        Response::success($data, 'Pending applications');
    }
}

// Register routes
return function($router) {
    $routes = new ApplicationRoutes();

    $router->get('/applications', function() use ($routes) {
        $routes->index();
    });

    $router->get('/applications/pending', function() use ($routes) {
        $routes->pending();
    });

    $router->get('/applications/{id}', function($id) use ($routes) {
        $routes->show(['id' => $id]);
    });

    $router->post('/applications', function() use ($routes) {
        $routes->store();
    });

    $router->put('/applications/{id}', function($id) use ($routes) {
        $routes->update(['id' => $id]);
    });

    $router->delete('/applications/{id}', function($id) use ($routes) {
        $routes->delete(['id' => $id]);
    });
};
?>
