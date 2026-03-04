<?php
namespace Models;

use Core\Model;

class MediaPost extends Model {
    protected $table = 'media_posts';

    public function getActive() {
        return $this->db->fetchAll(
            "SELECT * FROM {$this->table} WHERE status = 'active' ORDER BY created_at DESC"
        );
    }

    public function getByType($type) {
        return $this->db->fetchAll(
            "SELECT * FROM {$this->table} WHERE media_type = ? AND status = 'active' ORDER BY created_at DESC",
            [$type]
        );
    }

    public function getWithAuthor($id) {
        return $this->db->fetch(
            "SELECT m.*, u.name as author_name FROM {$this->table} m LEFT JOIN users u ON m.author_id = u.id WHERE m.id = ?",
            [$id]
        );
    }

    public function search($query) {
        return $this->db->fetchAll(
            "SELECT * FROM {$this->table} WHERE (title LIKE ? OR description LIKE ?) AND status = 'active'",
            ["%$query%", "%$query%"]
        );
    }
}
?>
