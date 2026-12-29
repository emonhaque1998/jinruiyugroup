<?php

namespace App\Http\Controllers;

use App\Models\Product;
use App\Models\QuoteRequest;
use App\Support\PublicSiteCache;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;

class QuoteRequestController extends Controller
{
    public function create(Request $request): Response
    {
        $requestedProductId = $request->integer('product_id')
            ?: $request->integer('catalog_id');
        $products = PublicSiteCache::remember('quote-products', fn (): array => Product::query()
            ->orderBy('title')
            ->get(['id', 'title', 'code', 'category'])
            ->map(fn (Product $product): array => [
                'id' => $product->id,
                'title' => $product->title,
                'code' => $product->code,
                'category' => $product->category,
            ])
            ->all());

        return Inertia::render('products/quote', [
            'products' => $products,
            'selectedProductId' => collect($products)->contains('id', $requestedProductId)
                ? $requestedProductId
                : null,
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $data = $request->validate([
            'product_id' => ['required', 'integer', 'exists:products,id'],
            'contact_name' => ['required', 'string', 'max:160'],
            'company' => ['required', 'string', 'max:160'],
            'business_email' => ['required', 'email', 'max:255'],
            'sample_quantity' => ['required', Rule::in(QuoteRequest::SAMPLE_QUANTITIES)],
            'shipping_address' => ['required', 'string', 'max:4000'],
        ]);

        $product = Product::query()
            ->whereKey($data['product_id'])
            ->firstOrFail();

        QuoteRequest::create([
            ...$data,
            'product_title' => $product->title,
            'product_code' => $product->code,
        ]);

        return to_route('product.quote', ['product_id' => $product->id])
            ->with('success', 'Your sample request has been submitted. Our team will review it.');
    }
}
