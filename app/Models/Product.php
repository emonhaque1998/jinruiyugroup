<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

/**
 * @property int $id
 * @property string $title
 * @property string $code
 * @property string $category
 * @property int|null $category_id
 * @property string|null $description
 * @property string $pdf_path
 * @property string|null $image_path
 * @property-read ProductCategory|null $productCategory
 */
#[Fillable(['title', 'code', 'category', 'category_id', 'description', 'pdf_path', 'image_path'])]
class Product extends Model
{
    /** @return BelongsTo<ProductCategory, $this> */
    public function productCategory(): BelongsTo
    {
        return $this->belongsTo(ProductCategory::class, 'category_id');
    }
}
