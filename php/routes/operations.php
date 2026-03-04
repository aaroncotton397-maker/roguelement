<?php
namespace Routes;

use Core\Router;
use Core\Response;
use Core\Auth;
use Models\Operation;

class OperationRoutes {
    private $model;
    private $auth;

    public function __construct() {
        $this->model = new Operation();
        $this->auth = new Auth();
    }

    public function index() {
        $page = Router::getQuery('page') ?? 1;
        $perPage = Router::getQuery('per_page') ?? 10;
        $query = Router::getQuery('query');

        if ($query) {
            $data = $this->model->search($query);
            Response::success($data, 'Operations search results');
        }

        $result = $this->model->paginate($page, $perPage);
        Response::paginated($result['data'], $result['total'], $result['page'], $result['perPage'], 'Operations');
    }

    public function show($params = []) {
        $id = $params['id'] ?? null;
        if (!$id) {
            Response::error('ID parameter required', 400);
        }

        $operation = $this->model->find($id);
        if (!$operation) {
            Response::error('Operation not found', 404);
        }

        Response::success($operation, 'Operation retrieved');
    }

    public function store() {
        $user = $this->auth->requireRole('admin');
        $input = Router::getInput();

        if (!isset($input['title'])) {
            Response::error('Missing required field: title', 422);
        }

        $id = $this->model->create([
            'title' => $input['title'],
            'description' => $input['description'] ?? null,
            'status' => $input['status'] ?? 'active',
            'date_start' => $input['date_start'] ?? null,
            'date_end' => $input['date_end'] ?? null,
            'location' => $input['location'] ?? null,
            'featured' => $input['featured'] ?? false,
        ]);

        Response::success($this->model->find($id), 'Operation created', 201);
    }

    public function update($params = []) {
        $user = $this->auth->requireRole('admin');
        $id = $params['id'] ?? null;
        if (!$id) {
            Response::error('ID parameter required', 400);
        }

        if (!$this->model->find($id)) {
            Response::error('Operation not found', 404);
        }

        $input = Router::getInput();
        $updateData = [];

        if (isset($input['title'])) $updateData['title'] = $input['title'];
        if (isset($input['description'])) $updateData['description'] = $input['description'];
        if (isset($input['status'])) $updateData['status'] = $input['status'];
        if (isset($input['date_start'])) $updateData['date_start'] = $input['date_start'];
        if (isset($input['date_end'])) $updateData['date_end'] = $input['date_end'];
        if (isset($input['location'])) $updateData['location'] = $input['location'];
        if (isset($input['featured'])) $updateData['featured'] = $input['featured'];

        $this->model->update($id, $updateData);
        Response::success($this->model->find($id), 'Operation updated');
    }

    public function delete($params = []) {
        $user = $this->auth->requireRole('admin');
        $id = $params['id'] ?? null;
        if (!$id) {
            Response::error('ID parameter required', 400);
        }

        if (!$this->model->find($id)) {
            Response::error('Operation not found', 404);
        }

        $this->model->delete($id);
        Response::success(null, 'Operation deleted', 204);
    }

    public function featured() {
        $data = $this->model->getFeatured();
        Response::success($data, 'Featured operations');
    }

    public function active() {
        $data = $this->model->getActive();
        Response::success($data, 'Active operations');
    }
}

// Register routes
return function($router) {
    $routes = new OperationRoutes();

    $router->get('/operations', function() use ($routes) {
        $routes->index();
    });

    $router->get('/operations/featured', function() use ($routes) {
        $routes->featured();
    });

    $router->get('/operations/active', function() use ($routes) {
        $routes->active();
    });

    $router->get('/operations/{id}', function($id) use ($routes) {
        $routes->show(['id' => $id]);
    });

    $router->post('/operations', function() use ($routes) {
        $routes->store();
    });

    $router->put('/operations/{id}', function($id) use ($routes) {
        $routes->update(['id' => $id]);
    });

    $router->delete('/operations/{id}', function($id) use ($routes) {
        $routes->delete(['id' => $id]);
    });
};
?>
