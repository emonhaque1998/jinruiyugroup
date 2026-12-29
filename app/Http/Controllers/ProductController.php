<?php

namespace App\Http\Controllers;

use App\Models\Product;
use App\Models\Catalog;
use App\Models\ProductCategory;
use App\Support\PublicSiteCache;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Response;
use Symfony\Component\HttpFoundation\StreamedResponse;

class ProductController extends Controller
{
    public function __invoke(Request $request): Response
    {
        return $this->index($request);
    }

    public function catalogs(): Response
    {
        return Inertia::render('catalogs', [
            'companyProfileAvailable' => Storage::disk('public')->exists('company-profile/company-profile.pdf'),
            'catalogs' => PublicSiteCache::remember('catalog-list', function (): array {
                return Catalog::query()
                    ->orderBy('name')
                    ->get(['id', 'name'])
                    ->map(fn (Catalog $catalog): array => [
                        'id' => $catalog->id,
                        'name' => $catalog->name,
                        'pdf_url' => route('catalogs.pdf', $catalog),
                    ])
                    ->all();
            }),
        ]);
    }

    public function downloadCatalog(Catalog $catalog): StreamedResponse
    {
        return Storage::disk('public')->download(
            $catalog->pdf_path,
            Str::slug($catalog->name).'.pdf',
            ['Content-Type' => 'application/pdf'],
        );
    }

    public function category(Request $request, ProductCategory $productCategory): Response
    {
        return $this->index($request, $productCategory);
    }

    private function index(Request $request, ?ProductCategory $selectedCategory = null): Response
    {
        $search = $request->query('search');
        $search = is_string($search) ? trim($search) : '';

        $listingCacheKey = 'product-index:'.hash(
            'sha256',
            serialize([$selectedCategory?->id, $request->query()]),
        );
        $listing = PublicSiteCache::remember($listingCacheKey, function () use ($search, $selectedCategory): array {
            $query = Product::query()
                ->with('productCategory')
                ->orderBy('title');

            if ($selectedCategory !== null) {
                $query->where('category_id', $selectedCategory->id);
            }

            if ($search !== '') {
                $query->where(function (Builder $query) use ($search): void {
                    $like = '%'.$search.'%';
                    $query->where('title', 'like', $like)
                        ->orWhere('code', 'like', $like)
                        ->orWhere('category', 'like', $like)
                        ->orWhere('description', 'like', $like)
                        ->orWhereHas('productCategory', fn (Builder $categoryQuery) => $categoryQuery
                            ->where('name', 'like', $like));
                });
            }

            $paginator = $query->paginate(12);
            $products = $paginator->getCollection()
                ->map(fn (Product $product): array => [
                    'id' => $product->id,
                    'title' => $product->title,
                    'code' => $product->code,
                    'category' => $this->categoryName($product),
                    'description' => $product->description,
                    'pdf_url' => route('products.pdf', $product),
                    'image_url' => $this->imageUrl($product),
                ])
                ->all();

            return [
                'products' => $products,
                'total' => $paginator->total(),
                'last_page' => $paginator->lastPage(),
                'from' => $paginator->firstItem(),
                'to' => $paginator->lastItem(),
            ];
        });

        $categories = PublicSiteCache::remember('product-categories', fn (): array => ProductCategory::query()
            ->orderBy('name')
            ->get(['id', 'name'])
            ->map(fn (ProductCategory $category): array => [
                'id' => $category->id,
                'name' => $category->name,
            ])
            ->all());
        $currentPage = max(1, $request->integer('page', 1));
        $firstPage = max(1, $currentPage - 2);
        $lastPage = min($listing['last_page'], $currentPage + 2);
        $pageUrl = fn (int $page): string => $request->fullUrlWithQuery(['page' => $page]);
        $pages = [];

        for ($page = $firstPage; $page <= $lastPage; $page++) {
            $pages[] = [
                'number' => $page,
                'url' => $pageUrl($page),
                'active' => $page === $currentPage,
            ];
        }

        return Inertia::render('products/index', [
            'products' => $listing['products'],
            'categories' => $categories,
            'selectedCategory' => $selectedCategory
                ? ['id' => $selectedCategory->id, 'name' => $selectedCategory->name]
                : null,
            'search' => $search,
            'pagination' => [
                'current_page' => $currentPage,
                'last_page' => $listing['last_page'],
                'from' => $listing['from'],
                'to' => $listing['to'],
                'total' => $listing['total'],
                'previous_url' => $currentPage > 1 ? $pageUrl($currentPage - 1) : null,
                'next_url' => $currentPage < $listing['last_page'] ? $pageUrl($currentPage + 1) : null,
                'pages' => $pages,
            ],
        ]);
    }

    public function show(Product $product): Response
    {
        $productData = [
            'id' => $product->id,
            'title' => $product->title,
            'code' => $product->code,
            'category' => $this->categoryName($product),
            'description' => $product->description,
            'pdf_url' => route('products.pdf', $product),
            'image_url' => $this->imageUrl($product),
        ];

        $relatedProducts = PublicSiteCache::remember(
            "related-products:{$product->category_id}:{$product->id}",
            fn (): array => Product::query()
                ->with('productCategory')
                ->where('category_id', $product->category_id)
                ->whereKeyNot($product->id)
                ->orderBy('title')
                ->limit(3)
                ->get()
                ->map(fn (Product $item): array => [
                    'id' => $item->id,
                    'title' => $item->title,
                    'code' => $item->code,
                    'category' => $this->categoryName($item),
                    'image_url' => $this->imageUrl($item),
                ])
                ->all(),
        );

        return Inertia::render('products/show', [
            'product' => $productData,
            'relatedProducts' => $relatedProducts,
        ]);
    }

    public function download(Product $product): StreamedResponse
    {
        return Storage::disk('public')->download(
            $product->pdf_path,
            Str::slug($product->code).'.pdf',
        );
    }

    private function imageUrl(Product $product): ?string
    {
        return $product->image_path
            ? Storage::disk('public')->url($product->image_path)
            : null;
    }

    private function categoryName(Product $product): string
    {
        return $product->category_id === null
            ? $product->category
            : $product->productCategory->name;
    }
}
