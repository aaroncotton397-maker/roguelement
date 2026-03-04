<?php
namespace Core;

abstract class Model {
    protected $db;
    protected $table;

    public function __construct() {
        $this->db = Database::getInstance();
    }

    public function all($limit = null, $offset = 0) {
        $sql = "SELECT * FROM {$this->table}";
        if ($limit) {
            $sql .= " LIMIT $limit OFFSET $offset";
        }
        return $this->db->fetchAll($sql);
    }

    public function find($id) {
        return $this->db->fetch(
            "SELECT * FROM {$this->table} WHERE id = ?",
            [$id]
        );
    }

    public function where($column, $operator, $value = null) {
        if ($value === null) {
            $value = $operator;
            $operator = '=';
        }
        return $this->db->fetch(
            "SELECT * FROM {$this->table} WHERE $column $operator ?",
            [$value]
        );
    }

    public function whereAll($column, $operator, $value = null) {
        if ($value === null) {
            $value = $operator;
            $operator = '=';
        }
        return $this->db->fetchAll(
            "SELECT * FROM {$this->table} WHERE $column $operator ?",
            [$value]
        );
    }

    public function create($data) {
        $columns = implode(', ', array_keys($data));
        $placeholders = implode(', ', array_fill(0, count($data), '?'));
        $sql = "INSERT INTO {$this->table} ($columns) VALUES ($placeholders)";
        $this->db->execute($sql, array_values($data));
        return $this->db->lastInsertId();
    }

    public function update($id, $data) {
        $columns = implode(', ', array_map(fn($col) => "$col = ?", array_keys($data)));
        $sql = "UPDATE {$this->table} SET $columns WHERE id = ?";
        return $this->db->execute($sql, [...array_values($data), $id]) > 0;
    }

    public function delete($id) {
        return $this->db->execute(
            "DELETE FROM {$this->table} WHERE id = ?",
            [$id]
        ) > 0;
    }

    public function count($where = null, $value = null) {
        if ($where && $value) {
            $result = $this->db->fetch(
                "SELECT COUNT(*) as count FROM {$this->table} WHERE $where = ?",
                [$value]
            );
        } else {
            $result = $this->db->fetch(
                "SELECT COUNT(*) as count FROM {$this->table}"
            );
        }
        return $result['count'];
    }

    public function paginate($page = 1, $perPage = 15, $where = null, $value = null) {
        $offset = ($page - 1) * $perPage;
        $total = $this->count($where, $value);

        if ($where && $value) {
            $sql = "SELECT * FROM {$this->table} WHERE $where = ? LIMIT $perPage OFFSET $offset";
            $data = $this->db->fetchAll($sql, [$value]);
        } else {
            $data = $this->all($perPage, $offset);
        }

        return [
            'data' => $data,
            'total' => $total,
            'page' => $page,
            'perPage' => $perPage,
        ];
    }
}
?>
