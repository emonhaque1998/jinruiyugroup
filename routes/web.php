<?php

use App\Http\Controllers\Admin\ProductAdminController;
use App\Http\Controllers\Admin\CatalogAdminController;
use App\Http\Controllers\Admin\ProductCategoryController;
use App\Http\Controllers\Admin\QuoteRequestAdminController;
use App\Http\Controllers\Admin\SiteContentController;
use App\Http\Controllers\Admin\SiteAvailabilityController;
use App\Http\Controllers\Admin\UserRoleController;
use App\Http\Controllers\CompanyProfileController;
use App\Http\Controllers\HomeController;
use App\Http\Controllers\ProductController;
use App\Http\Controllers\QuoteRequestController;
use App\Http\Middleware\EnsureSiteIsAvailable;
use App\Models\Product;
use Illuminate\Support\Facades\Route;

Route::middleware(EnsureSiteIsAvailable::class)->group(function () {
    Route::get('/', HomeController::class)->name('home');
    Route::inertia('/services', 'services')->name('services');
    Route::get('/about-us', [CompanyProfileController::class, 'about'])->name('about');
    Route::get('/company-profile', [CompanyProfileController::class, 'download'])->name('company-profile.download');
    Route::inertia('/sustainability', 'sustainability')->name('sustainability');
    Route::get('/catalogs', [ProductController::class, 'catalogs'])->name('catalogs.index');
    Route::get('/catalogs/{catalog}/pdf', [ProductController::class, 'downloadCatalog'])->name('catalogs.pdf');
    Route::get('/request-a-quote', [QuoteRequestController::class, 'create'])->name('product.quote');
    Route::post('/request-a-quote', [QuoteRequestController::class, 'store'])
        ->middleware('throttle:10,1')
        ->name('product.quote.store');
    Route::get('/products', ProductController::class)->name('products.index');
    Route::get('/products/categories/{productCategory}', [ProductController::class, 'category'])
        ->name('products.categories.show');
    Route::get('/products/{product}', [ProductController::class, 'show'])->name('products.show');
    Route::get('/products/{product}/pdf', [ProductController::class, 'download'])->name('products.pdf');

    Route::redirect('/catalog', '/products', 301)->name('legacy.catalog.index');
    Route::get('/catalog/{product}', fn (Product $product) => to_route('products.show', $product))
        ->name('legacy.catalog.show');
});

Route::patch('/admin/site-maintenance', [SiteAvailabilityController::class, 'update'])
    ->middleware(['auth', 'verified', 'can:manage-site-settings'])
    ->name('admin.site-maintenance.update');

Route::middleware(['auth', 'verified', 'can:manage-products'])->group(function () {
    Route::get('/admin/site-content', [SiteContentController::class, 'edit'])
        ->name('admin.site-content.edit');
    Route::patch('/admin/site-content', [SiteContentController::class, 'update'])
        ->name('admin.site-content.update');
    Route::post('/admin/site-content/{key}/image', [SiteContentController::class, 'uploadImage'])
        ->where('key', '[a-z0-9_]+')
        ->name('admin.site-content.image.upload');
    Route::delete('/admin/site-content/{key}/image', [SiteContentController::class, 'resetImage'])
        ->where('key', '[a-z0-9_]+')
        ->name('admin.site-content.image.reset');

    Route::redirect('/admin/catalog-categories', '/admin/product-categories', 301);
});

Route::middleware(['auth', 'verified', 'can:manage-products'])
    ->prefix('admin/product-categories')
    ->name('admin.product-categories.')
    ->group(function () {
        Route::get('/', [ProductCategoryController::class, 'index'])->name('index');
        Route::post('/', [ProductCategoryController::class, 'store'])->name('store');
        Route::put('/{productCategory}', [ProductCategoryController::class, 'update'])->name('update');
        Route::delete('/{productCategory}', [ProductCategoryController::class, 'destroy'])->name('destroy');
    });

Route::middleware(['auth', 'verified', 'can:manage-products'])
    ->prefix('admin/catalogs')
    ->name('admin.catalogs.')
    ->group(function () {
        Route::get('/', [CatalogAdminController::class, 'index'])->name('index');
        Route::post('/', [CatalogAdminController::class, 'store'])->name('store');
        Route::put('/{catalog}', [CatalogAdminController::class, 'update'])->name('update');
        Route::delete('/{catalog}', [CatalogAdminController::class, 'destroy'])->name('destroy');
    });

Route::middleware(['auth', 'verified', 'can:manage-products'])
    ->prefix('admin/products')
    ->name('admin.products.')
    ->group(function () {
        Route::get('/', [ProductAdminController::class, 'index'])->name('index');
        Route::get('/create', [ProductAdminController::class, 'create'])->name('create');
        Route::post('/', [ProductAdminController::class, 'store'])->name('store');
        Route::get('/{product}/edit', [ProductAdminController::class, 'edit'])->name('edit');
        Route::put('/{product}', [ProductAdminController::class, 'update'])->name('update');
        Route::delete('/{product}', [ProductAdminController::class, 'destroy'])->name('destroy');
    });

Route::middleware(['auth', 'verified', 'can:manage-products'])
    ->prefix('admin/quote-requests')
    ->name('admin.quote-requests.')
    ->group(function () {
        Route::get('/', [QuoteRequestAdminController::class, 'index'])->name('index');
        Route::patch('/{quoteRequest}/review', [QuoteRequestAdminController::class, 'updateReviewStatus'])
            ->name('review');
    });

Route::post('/admin/company-profile', [CompanyProfileController::class, 'upload'])
    ->middleware(['auth', 'verified', 'can:manage-products'])
    ->name('admin.company-profile.upload');

Route::middleware(['auth', 'verified', 'can:manage-users'])
    ->prefix('admin/users')
    ->name('admin.users.')
    ->group(function () {
        Route::get('/', [UserRoleController::class, 'index'])->name('index');
        Route::get('/create', [UserRoleController::class, 'create'])->name('create');
        Route::post('/', [UserRoleController::class, 'store'])->name('store');
        Route::patch('/{user}/role', [UserRoleController::class, 'updateRole'])->name('role.update');
    });

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('dashboard', [CompanyProfileController::class, 'dashboard'])->name('dashboard');
});

require __DIR__.'/settings.php';
