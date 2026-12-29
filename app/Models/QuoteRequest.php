<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Carbon;

/**
 * @property int $id
 * @property int|null $product_id
 * @property string $product_title
 * @property string $product_code
 * @property string $contact_name
 * @property string $company
 * @property string $business_email
 * @property string $sample_quantity
 * @property string $shipping_address
 * @property Carbon|null $reviewed_at
 * @property Carbon|null $created_at
 * @property Carbon|null $updated_at
 */
#[Fillable([
    'product_id',
    'product_title',
    'product_code',
    'contact_name',
    'company',
    'business_email',
    'sample_quantity',
    'shipping_address',
    'reviewed_at',
])]
class QuoteRequest extends Model
{
    public const SAMPLE_QUANTITIES = [
        'Standard Swatch Card (5 pcs)',
        'Garment Proto Set (25 pcs)',
        'Salesman Sample Lot (100 pcs)',
    ];

    /**
     * Get the attributes that should be cast.
     *
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'reviewed_at' => 'datetime',
        ];
    }
}
