<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Model;

#[Fillable(['maintenance_mode'])]
class SiteSetting extends Model
{
    protected function casts(): array
    {
        return [
            'maintenance_mode' => 'boolean',
        ];
    }
}
