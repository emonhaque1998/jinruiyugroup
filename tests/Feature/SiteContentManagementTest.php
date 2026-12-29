<?php

namespace Tests\Feature;

use App\Models\SiteContent;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class SiteContentManagementTest extends TestCase
{
    use RefreshDatabase;

    public function test_admin_can_open_editor_with_default_website_content(): void
    {
        $admin = User::factory()->create(['is_admin' => true]);

        $this->actingAs($admin)
            ->get(route('admin.site-content.edit'))
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('admin/site-content/index')
                ->where('editableContent.brand_name', 'Jin Ruiyu Group')
                ->where('groups.0.title', 'Shared website content'));
    }

    public function test_admin_can_edit_public_page_text(): void
    {
        $admin = User::factory()->create(['is_admin' => true]);
        $this->get(route('home'))
            ->assertInertia(fn (Assert $page) => $page
                ->where('siteContent.home_hero_title', 'The finishing details,'));

        $content = $this->defaultEditableContent();
        $content['home_hero_title'] = 'Managed home page headline';

        $this->actingAs($admin)
            ->patch(route('admin.site-content.update'), ['content' => $content])
            ->assertRedirect(route('admin.site-content.edit'));

        $this->assertDatabaseHas('site_contents', [
            'content_key' => 'home_hero_title',
            'value' => 'Managed home page headline',
        ]);

        $this->get(route('home'))
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->where('siteContent.home_hero_title', 'Managed home page headline'));
    }

    public function test_admin_can_save_valid_theme_colors_and_invalid_hex_is_rejected(): void
    {
        $admin = User::factory()->create(['is_admin' => true]);
        $content = $this->defaultEditableContent();
        $content['theme_primary'] = '#456789';

        $this->actingAs($admin)
            ->patch(route('admin.site-content.update'), ['content' => $content])
            ->assertRedirect(route('admin.site-content.edit'));

        $this->assertDatabaseHas('site_contents', [
            'content_key' => 'theme_primary',
            'value' => '#456789',
        ]);
        $this->get(route('home'))
            ->assertInertia(fn (Assert $page) => $page
                ->where('siteContent.theme_primary', '#456789'));

        $content['theme_primary'] = 'green';
        $this->patch(route('admin.site-content.update'), ['content' => $content])
            ->assertSessionHasErrors('content.theme_primary');

        $this->assertDatabaseHas('site_contents', [
            'content_key' => 'theme_primary',
            'value' => '#456789',
        ]);
    }

    public function test_saving_one_website_section_preserves_other_section_values(): void
    {
        $admin = User::factory()->create(['is_admin' => true]);
        SiteContent::query()->create([
            'content_key' => 'home_hero_title',
            'value' => 'Previously saved home heading',
        ]);

        $this->actingAs($admin)
            ->patch(route('admin.site-content.update'), [
                'content' => ['theme_primary' => '#456789'],
            ])
            ->assertRedirect(route('admin.site-content.edit'));

        $this->assertDatabaseHas('site_contents', [
            'content_key' => 'theme_primary',
            'value' => '#456789',
        ]);
        $this->assertDatabaseHas('site_contents', [
            'content_key' => 'home_hero_title',
            'value' => 'Previously saved home heading',
        ]);
    }

    public function test_admin_can_replace_and_restore_a_public_image(): void
    {
        Storage::fake('public');
        $admin = User::factory()->create(['is_admin' => true]);

        $this->actingAs($admin)
            ->post(route('admin.site-content.image.upload', 'home_hero_main_image'), [
                'image' => UploadedFile::fake()->create('hero.png', 100, 'image/png'),
            ])
            ->assertRedirect(route('admin.site-content.edit'));

        $content = SiteContent::query()
            ->where('content_key', 'home_hero_main_image')
            ->firstOrFail();
        Storage::disk('public')->assertExists($content->value);

        $this->delete(route('admin.site-content.image.reset', 'home_hero_main_image'))
            ->assertRedirect(route('admin.site-content.edit'));

        Storage::disk('public')->assertMissing($content->value);
        $this->assertDatabaseMissing('site_contents', [
            'content_key' => 'home_hero_main_image',
        ]);

        $this->get(route('home'))
            ->assertInertia(fn (Assert $page) => $page
                ->where('siteContent.home_hero_main_image', Storage::disk('public')->url('1.jpeg')));
    }

    public function test_only_product_admins_can_manage_site_content(): void
    {
        $user = User::factory()->create();

        $this->actingAs($user)
            ->get(route('admin.site-content.edit'))
            ->assertForbidden();

        $this->actingAs($user)
            ->patch(route('admin.site-content.update'), ['content' => []])
            ->assertForbidden();
    }

    /**
     * @return array<string, string>
     */
    private function defaultEditableContent(): array
    {
        return collect(config('site-content.groups'))
            ->flatMap(fn (array $group): array => $group['fields'])
            ->filter(fn (array $field): bool => in_array($field['type'] ?? 'text', ['text', 'color'], true))
            ->mapWithKeys(fn (array $field): array => [$field['key'] => $field['default']])
            ->all();
    }
}
