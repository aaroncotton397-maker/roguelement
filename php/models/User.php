<?php
namespace Models;

use Core\Model;

class User extends Model {
    protected $table = 'users';

    public function findByEmail($email) {
        return $this->where('email', $email);
    }

    public function getPublicProfile($id) {
        $user = $this->find($id);
        if ($user) {
            unset($user['password']);
        }
        return $user;
    }

    public function getAdmins() {
        return $this->whereAll('role', 'admin');
    }
}
?>
