<?php

namespace Tests\Feature;

use App\Models\Product;
use App\Models\QuoteRequest;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class QuoteRequestTest extends TestCase
{
    use RefreshDatabase;

    public function test_quote_page_can_preselect_a_product(): void
    {
        $product = Product::create([
            'title' => 'Denim Hardware',
            'code' => 'CAT-DNM-01',
            'category' => 'Jeans',
            'pdf_path' => 'products/denim.pdf',
        ]);

        $this->get(route('product.quote', ['product_id' => $product->id]))
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('products/quote')
                ->where('selectedProductId', $product->id)
                ->where('products.0.title', 'Denim Hardware'));
    }

    public function test_quote_page_accepts_the_legacy_catalog_query_parameter(): void
    {
        $product = Product::create([
            'title' => 'Denim Hardware',
            'code' => 'CAT-DNM-01',
            'category' => 'Jeans',
            'pdf_path' => 'products/denim.pdf',
        ]);

        $this->get(route('product.quote', ['catalog_id' => $product->id]))
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('products/quote')
                ->where('selectedProductId', $product->id));
    }

    public function test_customer_can_submit_a_sample_request_for_admin_review(): void
    {
        $product = Product::create([
            'title' => 'Denim Hardware',
            'code' => 'CAT-DNM-01',
            'category' => 'Jeans',
            'pdf_path' => 'products/denim.pdf',
        ]);

        $this->post(route('product.quote.store'), [
            'product_id' => $product->id,
            'contact_name' => 'Sam Buyer',
            'company' => 'Example Apparel',
            'business_email' => 'sam@example.com',
            'sample_quantity' => QuoteRequest::SAMPLE_QUANTITIES[0],
            'shipping_address' => 'Factory 12, Uttara, Dhaka',
        ])
            ->assertRedirect(route('product.quote', ['product_id' => $product->id]))
            ->assertSessionHas('success');

        $this->assertDatabaseHas('quote_requests', [
            'product_id' => $product->id,
            'product_title' => 'Denim Hardware',
            'product_code' => 'CAT-DNM-01',
            'contact_name' => 'Sam Buyer',
            'company' => 'Example Apparel',
            'business_email' => 'sam@example.com',
            'sample_quantity' => QuoteRequest::SAMPLE_QUANTITIES[0],
            'shipping_address' => 'Factory 12, Uttara, Dhaka',
            'reviewed_at' => null,
        ]);
    }

    public function test_quote_request_validation_prevents_invalid_submissions(): void
    {
        $this->from(route('product.quote'))
            ->post(route('product.quote.store'), [
                'product_id' => 999,
                'contact_name' => '',
                'company' => 'Example Apparel',
                'business_email' => 'not-an-email',
                'sample_quantity' => 'Invalid quantity',
                'shipping_address' => '',
            ])
            ->assertRedirect(route('product.quote'))
            ->assertSessionHasErrors([
                'product_id',
                'contact_name',
                'business_email',
                'sample_quantity',
                'shipping_address',
            ]);

        $this->assertDatabaseCount('quote_requests', 0);
    }

    public function test_only_admins_can_review_quote_requests(): void
    {
        $quoteRequest = QuoteRequest::create([
            'product_title' => 'Denim Hardware',
            'product_code' => 'CAT-DNM-01',
            'contact_name' => 'Sam Buyer',
            'company' => 'Example Apparel',
            'business_email' => 'sam@example.com',
            'sample_quantity' => QuoteRequest::SAMPLE_QUANTITIES[0],
            'shipping_address' => 'Factory 12, Uttara, Dhaka',
        ]);
        $user = User::factory()->create();

        $this->actingAs($user)
            ->get(route('admin.quote-requests.index'))
            ->assertForbidden();

        $admin = User::factory()->create();
        $admin->forceFill(['is_admin' => true])->save();

        $this->actingAs($admin)
            ->get(route('admin.quote-requests.index'))
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('admin/quote-requests/index')
                ->where('requests.0.contact_name', 'Sam Buyer')
                ->where('requests.0.product_title', 'Denim Hardware'));

        $this->patch(route('admin.quote-requests.review', $quoteRequest), [
            'reviewed' => true,
        ])
            ->assertRedirect();

        $this->assertNotNull($quoteRequest->fresh()->reviewed_at);
    }
}
