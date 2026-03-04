<?php
namespace Models;

use Core\Model;

class Member extends Model {
    protected $table = 'members';

    public function getActive() {
        return $this->whereAll('status', 'active');
    }

    public function getByRole($role) {
        return $this->whereAll('role', $role);
    }

    public function search($query) {
        $results = $this->db->fetchAll(
            "SELECT * FROM {$this->table} WHERE name LIKE ? OR email LIKE ? OR phone LIKE ?",
            ["%$query%", "%$query%", "%$query%"]
        );
        return $results;
    }
}
?>
