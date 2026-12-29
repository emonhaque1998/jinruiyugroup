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

class ProductCategoryManagementTest extends TestCase
{
    use RefreshDatabase;

    private function fakePng(string $name): UploadedFile
    {
        return UploadedFile::fake()->createWithContent(
            $name,
            base64_decode('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+/r7sAAAAASUVORK5CYII='),
        );
    }

    public function test_admin_can_manage_product_categories(): void
    {
        $admin = User::factory()->create(['is_admin' => true]);
        $jeans = ProductCategory::where('name', 'Jeans')->firstOrFail();
        $product = Product::create([
            'title' => 'Denim Hardware',
            'code' => 'CAT-DNM-01',
            'category' => $jeans->name,
            'category_id' => $jeans->id,
            'pdf_path' => 'products/denim.pdf',
        ]);

        $this->actingAs($admin)
            ->get(route('admin.product-categories.index'))
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('admin/product-categories/index')
                ->where('categories.0.name', 'Baby & Kids')
                ->where('categories.3.products_count', 1));

        $this->post(route('admin.product-categories.store'), [
            'name' => 'Buttons',
        ])->assertRedirect(route('admin.product-categories.index'));

        $category = ProductCategory::where('name', 'Buttons')->firstOrFail();
        $product->update([
            'category' => $category->name,
            'category_id' => $category->id,
        ]);

        $this->put(route('admin.product-categories.update', $category), [
            'name' => 'Fasteners',
        ])->assertRedirect(route('admin.product-categories.index'));

        $this->assertSame('Fasteners', $category->fresh()->name);
        $this->assertSame('Fasteners', $product->fresh()->category);

        $otherCategory = ProductCategory::where('name', 'Casual')->firstOrFail();
        $product->update([
            'category' => $otherCategory->name,
            'category_id' => $otherCategory->id,
        ]);

        $this->delete(route('admin.product-categories.destroy', $category))
            ->assertRedirect(route('admin.product-categories.index'));

        $this->assertDatabaseMissing('product_categories', ['id' => $category->id]);
    }

    public function test_category_in_use_cannot_be_deleted(): void
    {
        $admin = User::factory()->create(['is_admin' => true]);
        $category = ProductCategory::where('name', 'Jeans')->firstOrFail();
        Product::create([
            'title' => 'Denim Hardware',
            'code' => 'CAT-DNM-02',
            'category' => $category->name,
            'category_id' => $category->id,
            'pdf_path' => 'products/denim.pdf',
        ]);

        $this->actingAs($admin)
            ->from(route('admin.product-categories.index'))
            ->delete(route('admin.product-categories.destroy', $category))
            ->assertSessionHasErrors('category');

        $this->assertDatabaseHas('product_categories', ['id' => $category->id]);
    }

    public function test_super_admin_can_manage_categories_and_choose_them_for_products(): void
    {
        $superAdmin = User::factory()->create(['is_super_admin' => true]);

        $this->actingAs($superAdmin)
            ->get(route('admin.product-categories.index'))
            ->assertOk();

        $this->get(route('admin.products.create'))
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('admin/products/form')
                ->where('categories.0.name', 'Baby & Kids')
                ->where('categories.0.id', ProductCategory::where('name', 'Baby & Kids')->value('id')));
    }

    public function test_non_admins_cannot_manage_categories(): void
    {
        $this->actingAs(User::factory()->create())
            ->get(route('admin.product-categories.index'))
            ->assertForbidden();
    }

    public function test_admin_can_upload_and_replace_category_images(): void
    {
        Storage::fake('public');
        $admin = User::factory()->create(['is_admin' => true]);
        $this->actingAs($admin);

        $this->post(route('admin.product-categories.store'), [
            'name' => 'Accessories',
            'image' => $this->fakePng('accessories.png'),
        ])->assertRedirect(route('admin.product-categories.index'));

        $category = ProductCategory::query()->where('name', 'Accessories')->firstOrFail();
        $oldImagePath = $category->image_path;
        Storage::disk('public')->assertExists($oldImagePath);

        $this->get(route('admin.product-categories.index'))
            ->assertInertia(fn (Assert $page) => $page
                ->where('categories.0.image_url', Storage::disk('public')->url($oldImagePath)));
        $this->get(route('home'))
            ->assertInertia(fn (Assert $page) => $page
                ->where('categories.0.image_url', Storage::disk('public')->url($oldImagePath)));

        $this->put(route('admin.product-categories.update', $category), [
            'name' => 'Accessories',
            'image' => $this->fakePng('updated-accessories.png'),
        ])->assertRedirect(route('admin.product-categories.index'));

        $newImagePath = $category->fresh()->image_path;
        $this->assertNotSame($oldImagePath, $newImagePath);
        Storage::disk('public')->assertMissing($oldImagePath);
        Storage::disk('public')->assertExists($newImagePath);
    }

    public function test_category_image_upload_rejects_non_images(): void
    {
        Storage::fake('public');
        $admin = User::factory()->create(['is_admin' => true]);

        $this->actingAs($admin)
            ->post(route('admin.product-categories.store'), [
                'name' => 'Invalid Image',
                'image' => UploadedFile::fake()->createWithContent('notes.txt', 'not an image'),
            ])
            ->assertSessionHasErrors('image');

        $this->assertDatabaseMissing('product_categories', ['name' => 'Invalid Image']);
    }

}
