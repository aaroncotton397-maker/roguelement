<?php
namespace Models;

use Core\Model;

class Application extends Model {
    protected $table = 'applications';

    public function getPending() {
        return $this->db->fetchAll(
            "SELECT * FROM {$this->table} WHERE status = 'pending' ORDER BY created_at DESC"
        );
    }

    public function getByStatus($status) {
        return $this->db->fetchAll(
            "SELECT * FROM {$this->table} WHERE status = ? ORDER BY created_at DESC",
            [$status]
        );
    }

    public function search($query) {
        return $this->db->fetchAll(
            "SELECT * FROM {$this->table} WHERE first_name LIKE ? OR last_name LIKE ? OR email LIKE ?",
            ["%$query%", "%$query%", "%$query%"]
        );
    }
}
?>
