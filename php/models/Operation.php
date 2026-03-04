<?php
namespace Models;

use Core\Model;

class Operation extends Model {
    protected $table = 'operations';

    public function getFeatured() {
        return $this->whereAll('featured', 1);
    }

    public function getActive() {
        return $this->whereAll('status', 'active');
    }

    public function search($query) {
        $results = $this->db->fetchAll(
            "SELECT * FROM {$this->table} WHERE title LIKE ? OR description LIKE ?",
            ["%$query%", "%$query%"]
        );
        return $results;
    }
}
?>
