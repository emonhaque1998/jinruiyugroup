<?php

namespace Tests\Feature;

use App\Models\Catalog;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Storage;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class CatalogsPageTest extends TestCase
{
    use RefreshDatabase;

    public function test_catalogs_page_lists_independent_catalogs(): void
    {
        Storage::fake('public');
        Storage::disk('public')->put('company-profile/company-profile.pdf', "%PDF-1.4\nprofile");
        Catalog::create(['name' => 'Denim Catalog', 'pdf_path' => 'catalogs/denim.pdf']);

        $this->get(route('catalogs.index'))
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('catalogs')
                ->where('companyProfileAvailable', true)
                ->has('catalogs', 1)
                ->where('catalogs.0.name', 'Denim Catalog')
                ->where('catalogs.0.pdf_url', route('catalogs.pdf', Catalog::firstOrFail())));
    }
}
