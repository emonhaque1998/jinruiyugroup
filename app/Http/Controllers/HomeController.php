<?php

namespace App\Http\Controllers;

use App\Models\ProductCategory;
use App\Support\PublicSiteCache;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Inertia\Response;

class HomeController extends Controller
{
    public function __invoke(): Response
    {
        $categories = PublicSiteCache::remember('home-categories', function (): array {
            return ProductCategory::query()
                ->withCount('products')
                ->with(['products' => fn ($query) => $query
                    ->whereNotNull('image_path')
                    ->orderBy('title')
                    ->limit(1)])
                ->orderByDesc('products_count')
                ->orderBy('name')
                ->limit(7)
                ->get()
                ->map(fn (ProductCategory $category): array => [
                    'id' => $category->id,
                    'name' => $category->name,
                    'products_count' => $category->products_count,
                    'image_url' => $category->image_path
                        ? Storage::disk('public')->url($category->image_path)
                        : ($category->products->first()?->image_path
                            ? Storage::disk('public')->url($category->products->first()->image_path)
                            : null),
                    'url' => route('products.categories.show', $category),
                ])
                ->all();
        });

        return Inertia::render('welcome', [
            'categories' => $categories,
        ]);
    }
}
