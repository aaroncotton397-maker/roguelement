<?php
namespace Routes;

use Core\Router;
use Core\Response;
use Core\Auth;
use Models\Member;

class MemberRoutes {
    private $model;
    private $auth;

    public function __construct() {
        $this->model = new Member();
        $this->auth = new Auth();
    }

    public function index() {
        $page = Router::getQuery('page') ?? 1;
        $perPage = Router::getQuery('per_page') ?? 15;
        $query = Router::getQuery('query');
        $role = Router::getQuery('role');

        if ($query) {
            $data = $this->model->search($query);
            Response::success($data, 'Members search results');
        }

        if ($role) {
            $data = $this->model->getByRole($role);
            Response::success($data, "Members with role: $role");
        }

        $result = $this->model->paginate($page, $perPage);
        Response::paginated($result['data'], $result['total'], $result['page'], $result['perPage'], 'Members');
    }

    public function show($params = []) {
        $id = $params['id'] ?? null;
        if (!$id) {
            Response::error('ID parameter required', 400);
        }

        $member = $this->model->find($id);
        if (!$member) {
            Response::error('Member not found', 404);
        }

        Response::success($member, 'Member retrieved');
    }

    public function store() {
        $user = $this->auth->requireRole('admin');
        $input = Router::getInput();

        if (!isset($input['name'])) {
            Response::error('Missing required field: name', 422);
        }

        $id = $this->model->create([
            'name' => $input['name'],
            'email' => $input['email'] ?? null,
            'phone' => $input['phone'] ?? null,
            'role' => $input['role'] ?? null,
            'bio' => $input['bio'] ?? null,
            'image_url' => $input['image_url'] ?? null,
            'status' => $input['status'] ?? 'active',
        ]);

        Response::success($this->model->find($id), 'Member created', 201);
    }

    public function update($params = []) {
        $user = $this->auth->requireRole('admin');
        $id = $params['id'] ?? null;
        if (!$id) {
            Response::error('ID parameter required', 400);
        }

        if (!$this->model->find($id)) {
            Response::error('Member not found', 404);
        }

        $input = Router::getInput();
        $updateData = [];

        if (isset($input['name'])) $updateData['name'] = $input['name'];
        if (isset($input['email'])) $updateData['email'] = $input['email'];
        if (isset($input['phone'])) $updateData['phone'] = $input['phone'];
        if (isset($input['role'])) $updateData['role'] = $input['role'];
        if (isset($input['bio'])) $updateData['bio'] = $input['bio'];
        if (isset($input['image_url'])) $updateData['image_url'] = $input['image_url'];
        if (isset($input['status'])) $updateData['status'] = $input['status'];

        $this->model->update($id, $updateData);
        Response::success($this->model->find($id), 'Member updated');
    }

    public function delete($params = []) {
        $user = $this->auth->requireRole('admin');
        $id = $params['id'] ?? null;
        if (!$id) {
            Response::error('ID parameter required', 400);
        }

        if (!$this->model->find($id)) {
            Response::error('Member not found', 404);
        }

        $this->model->delete($id);
        Response::success(null, 'Member deleted', 204);
    }

    public function active() {
        $data = $this->model->getActive();
        Response::success($data, 'Active members');
    }
}

// Register routes
return function($router) {
    $routes = new MemberRoutes();

    $router->get('/members', function() use ($routes) {
        $routes->index();
    });

    $router->get('/members/active', function() use ($routes) {
        $routes->active();
    });

    $router->get('/members/{id}', function($id) use ($routes) {
        $routes->show(['id' => $id]);
    });

    $router->post('/members', function() use ($routes) {
        $routes->store();
    });

    $router->put('/members/{id}', function($id) use ($routes) {
        $routes->update(['id' => $id]);
    });

    $router->delete('/members/{id}', function($id) use ($routes) {
        $routes->delete(['id' => $id]);
    });
};
?>
