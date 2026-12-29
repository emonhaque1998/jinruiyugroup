<?php

namespace Tests\Feature;

use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class AboutPageTest extends TestCase
{
    use RefreshDatabase;

    public function test_about_us_has_a_dedicated_storefront_page(): void
    {
        Storage::fake('public');

        $this->get(route('about'))
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('about')
                ->where('companyProfileAvailable', false));

        $this->get(route('home'))
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page->component('welcome'));
    }

    public function test_company_profile_pdf_is_downloadable_when_uploaded(): void
    {
        Storage::fake('public');
        Storage::disk('public')->put('company-profile/company-profile.pdf', "%PDF-1.4\nprofile");

        $this->get(route('about'))
            ->assertInertia(fn (Assert $page) => $page
                ->where('companyProfileAvailable', true));

        $this->get(route('company-profile.download'))
            ->assertOk()
            ->assertHeader('content-type', 'application/pdf')
            ->assertHeader('content-disposition', 'attachment; filename=company-profile.pdf');
    }

    public function test_only_admins_can_upload_the_company_profile_pdf(): void
    {
        Storage::fake('public');
        $pdf = UploadedFile::fake()->createWithContent('company.pdf', "%PDF-1.4\nprofile");
        $user = \App\Models\User::factory()->create();

        $this->actingAs($user)
            ->post(route('admin.company-profile.upload'), ['pdf' => $pdf])
            ->assertForbidden();

        Storage::disk('public')->assertMissing('company-profile/company-profile.pdf');
    }

    public function test_admin_can_upload_and_replace_the_company_profile_pdf(): void
    {
        Storage::fake('public');
        $admin = \App\Models\User::factory()->create(['is_admin' => true]);

        $this->actingAs($admin)
            ->post(route('admin.company-profile.upload'), [
                'pdf' => UploadedFile::fake()->createWithContent('company.pdf', "%PDF-1.4\nprofile"),
            ])
            ->assertRedirect(route('dashboard'));

        Storage::disk('public')->assertExists('company-profile/company-profile.pdf');

        $this->actingAs($admin)
            ->post(route('admin.company-profile.upload'), [
                'pdf' => UploadedFile::fake()->createWithContent('updated.pdf', "%PDF-1.4\nupdated"),
            ])
            ->assertRedirect(route('dashboard'));

        $this->assertSame(
            "%PDF-1.4\nupdated",
            Storage::disk('public')->get('company-profile/company-profile.pdf'),
        );
    }

    public function test_company_profile_upload_rejects_non_pdf_files(): void
    {
        Storage::fake('public');
        $admin = \App\Models\User::factory()->create(['is_admin' => true]);

        $this->actingAs($admin)
            ->post(route('admin.company-profile.upload'), [
                'pdf' => UploadedFile::fake()->createWithContent('not-a-pdf.txt', 'plain text'),
            ])
            ->assertSessionHasErrors('pdf');

        Storage::disk('public')->assertMissing('company-profile/company-profile.pdf');
    }
}
