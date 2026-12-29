<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Product;
use App\Models\ProductCategory;
use App\Support\PublicSiteCache;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;

class ProductAdminController extends Controller
{
    public function index(): Response
    {
        $products = Product::query()->with('productCategory')->latest()->get()->map(
            fn (Product $product): array => $this->productData($product),
        );

        return Inertia::render('admin/products/index', [
            'products' => $products,
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('admin/products/form', [
            'product' => null,
            'categories' => $this->categories(),
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $data = $request->validate($this->rules());
        $pdfPath = $request->file('pdf')->store('products', 'public');

        if ($pdfPath === false) {
            throw new \RuntimeException('The product PDF could not be saved.');
        }

        $category = ProductCategory::query()->whereKey($data['category_id'])->firstOrFail();
        $imagePath = $request->file('image')?->store('product-images', 'public');

        if ($request->hasFile('image') && $imagePath === false) {
            throw new \RuntimeException('The product image could not be saved.');
        }

        Product::create([
            ...$data,
            'category' => $category->name,
            'pdf_path' => $pdfPath,
            'image_path' => $imagePath,
        ]);
        PublicSiteCache::invalidate();

        return to_route('admin.products.index')->with('success', 'Product created successfully.');
    }

    public function edit(Product $product): Response
    {
        return Inertia::render('admin/products/form', [
            'product' => $this->productData($product->load('productCategory')),
            'categories' => $this->categories(),
        ]);
    }

    public function update(Request $request, Product $product): RedirectResponse
    {
        $data = $request->validate($this->rules($product));
        $oldPdfPath = $product->pdf_path;
        $oldImagePath = $product->image_path;
        $newPdfPath = $request->file('pdf')?->store('products', 'public');
        $newImagePath = $request->file('image')?->store('product-images', 'public');

        if ($request->hasFile('pdf') && $newPdfPath === false) {
            throw new \RuntimeException('The product PDF could not be saved.');
        }

        if ($request->hasFile('image') && $newImagePath === false) {
            throw new \RuntimeException('The product image could not be saved.');
        }

        $category = ProductCategory::query()->whereKey($data['category_id'])->firstOrFail();
        $product->update([
            ...$data,
            'category' => $category->name,
            'pdf_path' => $newPdfPath ?: $oldPdfPath,
            'image_path' => $newImagePath ?: $oldImagePath,
        ]);
        PublicSiteCache::invalidate();

        if ($newPdfPath && $newPdfPath !== $oldPdfPath) {
            Storage::disk('public')->delete($oldPdfPath);
        }

        if ($newImagePath && $newImagePath !== $oldImagePath) {
            Storage::disk('public')->delete($oldImagePath);
        }
        return to_route('admin.products.index')->with('success', 'Product updated successfully.');
    }

    public function destroy(Product $product): RedirectResponse
    {
        $pdfPath = $product->pdf_path;
        $imagePath = $product->image_path;
        $product->delete();
        PublicSiteCache::invalidate();
        Storage::disk('public')->delete($pdfPath);

        if ($imagePath) {
            Storage::disk('public')->delete($imagePath);
        }
        return to_route('admin.products.index')->with('success', 'Product deleted successfully.');
    }

    /**
     * @return array<string, mixed>
     */
    private function productData(Product $product): array
    {
        return [
            'id' => $product->id,
            'title' => $product->title,
            'code' => $product->code,
            'category' => $this->categoryName($product),
            'category_id' => $product->category_id,
            'description' => $product->description,
            'pdf_url' => route('products.pdf', $product),
            'image_url' => $product->image_path
                ? Storage::disk('public')->url($product->image_path)
                : null,
            'created_at' => $product->created_at?->toDateString(),
        ];
    }

    /**
     * @return array<string, array<int, mixed>>
     */
    private function rules(?Product $product = null): array
    {
        return [
            'title' => ['required', 'string', 'max:160'],
            'code' => [
                'required',
                'string',
                'max:64',
                Rule::unique('products', 'code')->ignore($product?->id),
            ],
            'category_id' => ['required', 'integer', 'exists:product_categories,id'],
            'description' => ['nullable', 'string', 'max:2000'],
            'pdf' => [$product ? 'nullable' : 'required', 'file', 'mimes:pdf', 'max:10240'],
            'image' => ['nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:5120'],
        ];
    }

    /**
     * @return array<int, array{id: int, name: string}>
     */
    private function categories(): array
    {
        return ProductCategory::query()
            ->orderBy('name')
            ->get(['id', 'name'])
            ->map(fn (ProductCategory $category): array => [
                'id' => $category->id,
                'name' => $category->name,
            ])
            ->all();
    }

    private function categoryName(Product $product): string
    {
        return $product->category_id === null
            ? $product->category
            : $product->productCategory->name;
    }
}
