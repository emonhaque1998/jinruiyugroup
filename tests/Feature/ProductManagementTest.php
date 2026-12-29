<?php

namespace Tests\Feature;

use App\Models\Product;
use App\Models\ProductCategory;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class ProductManagementTest extends TestCase
{
    use RefreshDatabase;

    private function fakePng(string $name): UploadedFile
    {
        return UploadedFile::fake()->createWithContent(
            $name,
            base64_decode('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+/r7sAAAAASUVORK5CYII='),
        );
    }

    public function test_storefront_lists_saved_products_and_serves_their_pdf(): void
    {
        Storage::fake('public');
        Storage::disk('public')->put('products/denim.pdf', '%PDF-1.4');
        Storage::disk('public')->put('product-images/denim.png', 'image content');
        $category = ProductCategory::where('name', 'Jeans')->firstOrFail();
        $product = Product::create([
            'title' => 'Denim Hardware',
            'code' => 'CAT-DNM-01',
            'category' => 'Jeans',
            'category_id' => $category->id,
            'description' => 'Buttons and rivets',
            'pdf_path' => 'products/denim.pdf',
            'image_path' => 'product-images/denim.png',
        ]);

        $this->get(route('products.index'))
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('products/index')
                ->where('products.0.title', 'Denim Hardware')
                ->where('products.0.pdf_url', route('products.pdf', $product))
                ->where('products.0.image_url', Storage::disk('public')->url('product-images/denim.png'))
                ->where('categories.3.name', 'Jeans'));

        $this->get(route('products.pdf', $product))
            ->assertOk()
            ->assertHeader('content-type', 'application/pdf');

        $this->get(route('products.show', $product))
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('products/show')
                ->where('product.title', 'Denim Hardware')
                ->where('product.pdf_url', route('products.pdf', $product))
                ->where('product.image_url', Storage::disk('public')->url('product-images/denim.png'))
                ->has('relatedProducts', 0));
    }

    public function test_legacy_product_urls_redirect_to_the_new_urls(): void
    {
        $product = Product::create([
            'title' => 'Denim Hardware',
            'code' => 'CAT-DNM-01',
            'category' => 'Jeans',
            'pdf_path' => 'products/denim.pdf',
        ]);

        $this->get('/catalog')->assertRedirect('/products');
        $this->get("/catalog/{$product->id}")
            ->assertRedirect(route('products.show', $product));
    }

    public function test_product_details_page_returns_not_found_for_an_unknown_product(): void
    {
        $this->get(route('products.show', 999))->assertNotFound();
    }

    public function test_category_page_only_lists_products_assigned_to_that_category(): void
    {
        $jeans = ProductCategory::where('name', 'Jeans')->firstOrFail();
        $casual = ProductCategory::where('name', 'Casual')->firstOrFail();

        Product::create([
            'title' => 'Denim Hardware',
            'code' => 'CAT-DNM-01',
            'category' => $jeans->name,
            'category_id' => $jeans->id,
            'pdf_path' => 'products/denim.pdf',
        ]);
        Product::create([
            'title' => 'Casual Drawcord',
            'code' => 'CAT-CAS-01',
            'category' => $casual->name,
            'category_id' => $casual->id,
            'pdf_path' => 'products/drawcord.pdf',
        ]);

        $this->get(route('products.categories.show', $jeans))
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('products/index')
                ->where('selectedCategory.name', 'Jeans')
                ->has('products', 1)
                ->where('products.0.title', 'Denim Hardware')
                ->where('products.0.category', 'Jeans'));
    }

    public function test_product_list_is_paginated_and_searches_across_all_pages(): void
    {
        $category = ProductCategory::where('name', 'Jeans')->firstOrFail();

        for ($number = 1; $number <= 13; $number++) {
            Product::create([
                'title' => sprintf('Widget %02d', $number),
                'code' => sprintf('WIDGET-%02d', $number),
                'category' => $category->name,
                'category_id' => $category->id,
                'pdf_path' => 'products/widget.pdf',
            ]);
        }

        $this->get(route('products.index'))
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('products/index')
                ->has('products', 12)
                ->where('pagination.total', 13)
                ->where('pagination.last_page', 2)
                ->where('pagination.current_page', 1));

        $this->get(route('products.index', ['page' => 2]))
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->has('products', 1)
                ->where('products.0.title', 'Widget 13')
                ->where('pagination.current_page', 2));

        $this->get(route('products.index', ['search' => 'Widget 13']))
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->has('products', 1)
                ->where('products.0.title', 'Widget 13')
                ->where('pagination.total', 1));
    }

    public function test_homepage_and_product_page_are_separate_pages(): void
    {
        $this->get(route('home'))
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('welcome')
                ->has('categories', 7));

        $this->get(route('products.index'))
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page->component('products/index'));
    }

    public function test_homepage_shows_the_seven_most_popular_categories(): void
    {
        $category = ProductCategory::create(['name' => 'Popular trims']);

        Product::create([
            'title' => 'Popular Product',
            'code' => 'POPULAR-01',
            'category' => $category->name,
            'category_id' => $category->id,
            'pdf_path' => 'products/popular.pdf',
        ]);

        $this->get(route('home'))
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('welcome')
                ->has('categories', 7)
                ->where('categories.0.name', 'Popular trims')
                ->where('categories.0.products_count', 1)
                ->where('categories.0.url', route('products.categories.show', $category)));
    }

    public function test_only_product_admins_can_open_product_management(): void
    {
        $this->get(route('admin.products.index'))->assertRedirect(route('login'));

        $user = User::factory()->create();
        $this->actingAs($user)
            ->get(route('admin.products.index'))
            ->assertForbidden();
    }

    public function test_admin_can_create_update_and_delete_a_product_with_an_image_and_pdf(): void
    {
        Storage::fake('public');
        $category = ProductCategory::where('name', 'Jeans')->firstOrFail();
        $admin = User::factory()->create();
        $admin->forceFill(['is_admin' => true])->save();
        $this->actingAs($admin);

        $this->get(route('products.index'))
            ->assertInertia(fn (Assert $page) => $page->has('products', 0));
        $this->get(route('home'))
            ->assertInertia(fn (Assert $page) => $page
                ->where('categories.0.products_count', 0));

        $this->post(route('admin.products.store'), [
            'title' => 'Denim Hardware',
            'code' => 'CAT-DNM-01',
            'category_id' => $category->id,
            'description' => 'Buttons and rivets',
            'pdf' => UploadedFile::fake()->createWithContent('denim.pdf', "%PDF-1.4\nproduct"),
            'image' => $this->fakePng('denim.png'),
        ])->assertRedirect(route('admin.products.index'));

        $product = Product::query()->firstOrFail();
        $this->get(route('products.index'))
            ->assertInertia(fn (Assert $page) => $page
                ->where('products.0.title', 'Denim Hardware'));
        $this->get(route('home'))
            ->assertInertia(fn (Assert $page) => $page
                ->where('categories.0.name', 'Jeans')
                ->where('categories.0.products_count', 1));

        $oldPdfPath = $product->pdf_path;
        $oldImagePath = $product->image_path;
        Storage::disk('public')->assertExists($oldPdfPath);
        Storage::disk('public')->assertExists($oldImagePath);

        $this->put(route('admin.products.update', $product), [
            'title' => 'Denim Hardware',
            'code' => 'CAT-DNM-01',
            'category_id' => $category->id,
            'description' => 'Details saved without replacing the PDF',
        ])->assertRedirect(route('admin.products.index'));

        $product->refresh();
        $this->assertSame($oldPdfPath, $product->pdf_path);
        $this->assertSame($oldImagePath, $product->image_path);
        Storage::disk('public')->assertExists($oldPdfPath);
        Storage::disk('public')->assertExists($oldImagePath);

        $this->put(route('admin.products.update', $product), [
            'title' => 'Updated Denim Hardware',
            'code' => 'CAT-DNM-01',
            'category_id' => $category->id,
            'description' => 'Updated product details',
            'pdf' => UploadedFile::fake()->createWithContent('updated.pdf', "%PDF-1.4\nupdated"),
            'image' => $this->fakePng('updated.png'),
        ])->assertRedirect(route('admin.products.index'));

        $product->refresh();
        $this->assertSame('Updated Denim Hardware', $product->title);
        $this->assertSame('Updated product details', $product->description);
        $this->assertNotSame($oldPdfPath, $product->pdf_path);
        $this->assertNotSame($oldImagePath, $product->image_path);
        Storage::disk('public')->assertMissing($oldPdfPath);
        Storage::disk('public')->assertMissing($oldImagePath);
        Storage::disk('public')->assertExists($product->pdf_path);
        Storage::disk('public')->assertExists($product->image_path);
        $this->get(route('products.index'))
            ->assertInertia(fn (Assert $page) => $page
                ->where('products.0.title', 'Updated Denim Hardware'));

        $newPdfPath = $product->pdf_path;
        $newImagePath = $product->image_path;
        $this->delete(route('admin.products.destroy', $product))
            ->assertRedirect(route('admin.products.index'));

        $this->assertDatabaseMissing('products', ['id' => $product->id]);
        Storage::disk('public')->assertMissing($newPdfPath);
        Storage::disk('public')->assertMissing($newImagePath);
        $this->get(route('products.index'))
            ->assertInertia(fn (Assert $page) => $page->has('products', 0));
    }

    public function test_admin_must_upload_a_pdf_when_creating_a_product(): void
    {
        $admin = User::factory()->create();
        $category = ProductCategory::where('name', 'Jeans')->firstOrFail();
        $admin->forceFill(['is_admin' => true])->save();

        $this->actingAs($admin)
            ->post(route('admin.products.store'), [
                'title' => 'Missing PDF',
                'code' => 'CAT-MISSING',
                'category_id' => $category->id,
            ])
            ->assertSessionHasErrors('pdf');

        $this->assertDatabaseCount('products', 0);
    }

    public function test_admin_command_grants_access_to_an_existing_user(): void
    {
        $user = User::factory()->create();

        $this->artisan('product:make-admin', ['email' => $user->email])
            ->assertExitCode(0);

        $this->assertTrue($user->fresh()->is_admin);
    }
}
