<?php
namespace Models;

use Core\Model;

class PublicSettings extends Model {
    protected $table = 'public_settings';

    public function getByAppId($appId) {
        return $this->where('app_id', $appId);
    }

    public function updateByAppId($appId, $data) {
        $settings = $this->getByAppId($appId);
        if ($settings) {
            return $this->update($settings['id'], $data);
        } else {
            $data['app_id'] = $appId;
            return $this->create($data) > 0;
        }
    }
}
?>
