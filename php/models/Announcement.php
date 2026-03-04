<?php
namespace Models;

use Core\Model;

class Announcement extends Model {
    protected $table = 'announcements';

    public function getPublished($limit = 10, $offset = 0) {
        return $this->db->fetchAll(
            "SELECT * FROM {$this->table} WHERE status = 'published' ORDER BY published_date DESC LIMIT ? OFFSET ?",
            [$limit, $offset]
        );
    }

    public function getFeatured() {
        return $this->db->fetchAll(
            "SELECT * FROM {$this->table} WHERE status = 'published' AND featured = 1 ORDER BY published_date DESC"
        );
    }

    public function search($query) {
        return $this->db->fetchAll(
            "SELECT * FROM {$this->table} WHERE (title LIKE ? OR content LIKE ?) AND status = 'published'",
            ["%$query%", "%$query%"]
        );
    }

    public function getWithAuthor($id) {
        return $this->db->fetch(
            "SELECT a.*, u.name as author_name FROM {$this->table} a LEFT JOIN users u ON a.author_id = u.id WHERE a.id = ?",
            [$id]
        );
    }
}
?>
