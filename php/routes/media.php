<?php
namespace Routes;

use Core\Router;
use Core\Response;
use Core\Auth;
use Models\MediaPost;

class MediaRoutes {
    private $model;
    private $auth;

    public function __construct() {
        $this->model = new MediaPost();
        $this->auth = new Auth();
    }

    public function index() {
        $page = Router::getQuery('page') ?? 1;
        $perPage = Router::getQuery('per_page') ?? 20;
        $query = Router::getQuery('query');
        $type = Router::getQuery('type');

        if ($query) {
            $data = $this->model->search($query);
            Response::success($data, 'Media search results');
        }

        if ($type) {
            $data = $this->model->getByType($type);
            Response::success($data, "Media of type: $type");
        }

        $result = $this->model->paginate($page, $perPage);
        Response::paginated($result['data'], $result['total'], $result['page'], $result['perPage'], 'Media');
    }

    public function show($params = []) {
        $id = $params['id'] ?? null;
        if (!$id) {
            Response::error('ID parameter required', 400);
        }

        $media = $this->model->getWithAuthor($id);
        if (!$media) {
            Response::error('Media not found', 404);
        }

        Response::success($media, 'Media retrieved');
    }

    public function store() {
        $user = $this->auth->getCurrentUser();
        if (!$user) {
            Response::error('Unauthorized', 401);
        }

        $input = Router::getInput();

        if (!isset($input['media_url'])) {
            Response::error('Missing required field: media_url', 422);
        }

        $id = $this->model->create([
            'title' => $input['title'] ?? null,
            'description' => $input['description'] ?? null,
            'media_url' => $input['media_url'],
            'media_type' => $input['media_type'] ?? 'image',
            'post_type' => $input['post_type'] ?? null,
            'author_id' => $user['id'],
            'status' => 'active',
        ]);

        Response::success($this->model->find($id), 'Media created', 201);
    }

    public function update($params = []) {
        $user = $this->auth->getCurrentUser();
        if (!$user) {
            Response::error('Unauthorized', 401);
        }

        $id = $params['id'] ?? null;
        if (!$id) {
            Response::error('ID parameter required', 400);
        }

        $media = $this->model->find($id);
        if (!$media) {
            Response::error('Media not found', 404);
        }

        // Check ownership
        if ($media['author_id'] !== $user['id'] && $user['role'] !== 'admin') {
            Response::error('Forbidden', 403);
        }

        $input = Router::getInput();
        $updateData = [];

        if (isset($input['title'])) $updateData['title'] = $input['title'];
        if (isset($input['description'])) $updateData['description'] = $input['description'];
        if (isset($input['media_url'])) $updateData['media_url'] = $input['media_url'];
        if (isset($input['media_type'])) $updateData['media_type'] = $input['media_type'];
        if (isset($input['post_type'])) $updateData['post_type'] = $input['post_type'];
        if (isset($input['status'])) $updateData['status'] = $input['status'];

        $this->model->update($id, $updateData);
        Response::success($this->model->find($id), 'Media updated');
    }

    public function delete($params = []) {
        $user = $this->auth->getCurrentUser();
        if (!$user) {
            Response::error('Unauthorized', 401);
        }

        $id = $params['id'] ?? null;
        if (!$id) {
            Response::error('ID parameter required', 400);
        }

        $media = $this->model->find($id);
        if (!$media) {
            Response::error('Media not found', 404);
        }

        // Check ownership
        if ($media['author_id'] !== $user['id'] && $user['role'] !== 'admin') {
            Response::error('Forbidden', 403);
        }

        $this->model->delete($id);
        Response::success(null, 'Media deleted', 204);
    }

    public function active() {
        $data = $this->model->getActive();
        Response::success($data, 'Active media');
    }
}

// Register routes
return function($router) {
    $routes = new MediaRoutes();

    $router->get('/media', function() use ($routes) {
        $routes->index();
    });

    $router->get('/media/active', function() use ($routes) {
        $routes->active();
    });

    $router->get('/media/{id}', function($id) use ($routes) {
        $routes->show(['id' => $id]);
    });

    $router->post('/media', function() use ($routes) {
        $routes->store();
    });

    $router->put('/media/{id}', function($id) use ($routes) {
        $routes->update(['id' => $id]);
    });

    $router->delete('/media/{id}', function($id) use ($routes) {
        $routes->delete(['id' => $id]);
    });
};
?>
