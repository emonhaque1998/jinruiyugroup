<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Model;

/**
 * @property int $id
 * @property string $name
 * @property string $pdf_path
 */
#[Fillable(['name', 'pdf_path'])]
class Catalog extends Model
{
}
