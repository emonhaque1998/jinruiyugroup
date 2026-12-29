<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\ProductCategory;
use App\Support\PublicSiteCache;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;
use Illuminate\Validation\Rule;
use Illuminate\Validation\ValidationException;
use Inertia\Inertia;
use Inertia\Response;

class ProductCategoryController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('admin/product-categories/index', [
            'categories' => ProductCategory::query()
                ->withCount('products')
                ->orderBy('name')
                ->get()
                ->map(fn (ProductCategory $category): array => [
                    'id' => $category->id,
                    'name' => $category->name,
                    'products_count' => $category->products_count,
                    'image_url' => $category->image_path
                        ? Storage::disk('public')->url($category->image_path)
                        : null,
                ]),
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $data = $request->validate([
            'name' => ['required', 'string', 'max:80', Rule::unique('product_categories', 'name')],
            'image' => ['nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:5120'],
        ]);

        $imagePath = $request->file('image')?->store('category-images', 'public');

        if ($request->hasFile('image') && $imagePath === false) {
            throw new \RuntimeException('The category image could not be saved.');
        }

        ProductCategory::create([
            'name' => $data['name'],
            'image_path' => $imagePath,
        ]);
        PublicSiteCache::invalidate();

        return to_route('admin.product-categories.index')
            ->with('success', 'Product category created.');
    }

    public function update(Request $request, ProductCategory $productCategory): RedirectResponse
    {
        $data = $request->validate([
            'name' => [
                'required',
                'string',
                'max:80',
                Rule::unique('product_categories', 'name')->ignore($productCategory->id),
            ],
            'image' => ['nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:5120'],
        ]);

        $oldImagePath = $productCategory->image_path;
        $newImagePath = $request->file('image')?->store('category-images', 'public');

        if ($request->hasFile('image') && $newImagePath === false) {
            throw new \RuntimeException('The category image could not be saved.');
        }

        DB::transaction(function () use ($productCategory, $data, $newImagePath, $oldImagePath): void {
            $productCategory->update([
                'name' => $data['name'],
                'image_path' => $newImagePath ?: $oldImagePath,
            ]);
            $productCategory->products()->update(['category' => $data['name']]);
        });
        PublicSiteCache::invalidate();

        if ($newImagePath && $oldImagePath) {
            Storage::disk('public')->delete($oldImagePath);
        }

        return to_route('admin.product-categories.index')
            ->with('success', 'Product category updated.');
    }

    public function destroy(ProductCategory $productCategory): RedirectResponse
    {
        if ($productCategory->products()->exists()) {
            throw ValidationException::withMessages([
                'category' => 'Move all products to another category before deleting this category.',
            ]);
        }

        $imagePath = $productCategory->image_path;
        $productCategory->delete();
        PublicSiteCache::invalidate();

        if ($imagePath) {
            Storage::disk('public')->delete($imagePath);
        }
        return to_route('admin.product-categories.index')
            ->with('success', 'Product category deleted.');
    }
}
