<?php
namespace Routes;

use Core\Router;
use Core\Response;
use Core\Auth;
use Models\Announcement;

class AnnouncementRoutes {
    private $model;
    private $auth;

    public function __construct() {
        $this->model = new Announcement();
        $this->auth = new Auth();
    }

    public function index($params = []) {
        $page = Router::getQuery('page') ?? 1;
        $perPage = Router::getQuery('per_page') ?? 10;
        $query = Router::getQuery('query');

        if ($query) {
            $data = $this->model->search($query);
            Response::success($data, 'Announcements search results');
        }

        $result = $this->model->paginate($page, $perPage);
        Response::paginated($result['data'], $result['total'], $result['page'], $result['perPage'], 'Announcements');
    }

    public function show($params = []) {
        $id = $params['id'] ?? null;
        if (!$id) {
            Response::error('ID parameter required', 400);
        }

        $announcement = $this->model->getWithAuthor($id);
        if (!$announcement) {
            Response::error('Announcement not found', 404);
        }

        Response::success($announcement, 'Announcement retrieved');
    }

    public function store() {
        $user = $this->auth->requireRole('admin');
        $input = Router::getInput();

        if (!isset($input['title']) || !isset($input['content'])) {
            Response::error('Missing required fields: title, content', 422);
        }

        $id = $this->model->create([
            'title' => $input['title'],
            'content' => $input['content'],
            'status' => $input['status'] ?? 'draft',
            'featured' => $input['featured'] ?? false,
            'author_id' => $user['id'],
            'published_date' => ($input['status'] === 'published') ? date('Y-m-d H:i:s') : null,
        ]);

        Response::success($this->model->find($id), 'Announcement created', 201);
    }

    public function update($params = []) {
        $user = $this->auth->requireRole('admin');
        $id = $params['id'] ?? null;
        if (!$id) {
            Response::error('ID parameter required', 400);
        }

        $announcement = $this->model->find($id);
        if (!$announcement) {
            Response::error('Announcement not found', 404);
        }

        $input = Router::getInput();
        $updateData = [];

        if (isset($input['title'])) $updateData['title'] = $input['title'];
        if (isset($input['content'])) $updateData['content'] = $input['content'];
        if (isset($input['status'])) $updateData['status'] = $input['status'];
        if (isset($input['featured'])) $updateData['featured'] = $input['featured'];
        if (isset($input['status']) && $input['status'] === 'published' && !$announcement['published_date']) {
            $updateData['published_date'] = date('Y-m-d H:i:s');
        }

        $this->model->update($id, $updateData);
        Response::success($this->model->find($id), 'Announcement updated');
    }

    public function delete($params = []) {
        $user = $this->auth->requireRole('admin');
        $id = $params['id'] ?? null;
        if (!$id) {
            Response::error('ID parameter required', 400);
        }

        if (!$this->model->find($id)) {
            Response::error('Announcement not found', 404);
        }

        $this->model->delete($id);
        Response::success(null, 'Announcement deleted', 204);
    }

    public function featured() {
        $data = $this->model->getFeatured();
        Response::success($data, 'Featured announcements');
    }
}

// Register routes
return function($router) {
    $routes = new AnnouncementRoutes();

    $router->get('/announcements', function() use ($routes) {
        $routes->index();
    });

    $router->get('/announcements/featured', function() use ($routes) {
        $routes->featured();
    });

    $router->get('/announcements/{id}', function($id) use ($routes) {
        $routes->show(['id' => $id]);
    });

    $router->post('/announcements', function() use ($routes) {
        $routes->store();
    });

    $router->put('/announcements/{id}', function($id) use ($routes) {
        $routes->update(['id' => $id]);
    });

    $router->delete('/announcements/{id}', function($id) use ($routes) {
        $routes->delete(['id' => $id]);
    });
};
?>
