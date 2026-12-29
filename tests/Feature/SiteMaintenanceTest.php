<?php

namespace Tests\Feature;

use App\Models\SiteSetting;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class SiteMaintenanceTest extends TestCase
{
    use RefreshDatabase;

    public function test_super_admin_can_take_public_site_down_and_restore_it(): void
    {
        $superAdmin = User::factory()->create(['is_super_admin' => true]);
        $this->actingAs($superAdmin);

        $this->patch(route('admin.site-maintenance.update'), [
            'maintenance_mode' => true,
        ])->assertRedirect(route('dashboard'));

        $this->assertDatabaseHas('site_settings', ['maintenance_mode' => true]);
        $this->get(route('home'))
            ->assertStatus(503)
            ->assertSee('Please contact your developer.');
        $this->get(route('dashboard'))
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->where('siteMaintenanceEnabled', true));

        $this->patch(route('admin.site-maintenance.update'), [
            'maintenance_mode' => false,
        ])->assertRedirect(route('dashboard'));

        $this->assertDatabaseHas('site_settings', ['maintenance_mode' => false]);
        $this->get(route('home'))->assertOk();
    }

    public function test_only_super_admin_can_change_website_availability(): void
    {
        $admin = User::factory()->create(['is_admin' => true]);

        $this->actingAs($admin)
            ->patch(route('admin.site-maintenance.update'), [
                'maintenance_mode' => true,
            ])
            ->assertForbidden();

        $user = User::factory()->create();
        $this->actingAs($user)
            ->patch(route('admin.site-maintenance.update'), [
                'maintenance_mode' => true,
            ])
            ->assertForbidden();

        $this->assertDatabaseCount('site_settings', 0);
    }

    public function test_dashboard_displays_maintenance_state(): void
    {
        $superAdmin = User::factory()->create(['is_super_admin' => true]);
        SiteSetting::query()->create(['maintenance_mode' => true]);

        $this->actingAs($superAdmin)
            ->get(route('dashboard'))
            ->assertInertia(fn (Assert $page) => $page
                ->where('siteMaintenanceEnabled', true));
    }
}
