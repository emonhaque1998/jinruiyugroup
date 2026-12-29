<?php

namespace Tests\Feature;

use App\Models\User;
use Illuminate\Auth\Notifications\ResetPassword;
use Illuminate\Auth\Notifications\VerifyEmail;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Notification;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class UserRoleManagementTest extends TestCase
{
    use RefreshDatabase;

    public function test_admins_can_open_user_role_management(): void
    {
        $admin = User::factory()->create(['name' => 'A Admin']);
        $admin->forceFill(['is_admin' => true])->save();
        User::factory()->create(['name' => 'Z User']);

        $this->actingAs($admin)
            ->get(route('admin.users.index'))
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('admin/users/index')
                ->where('currentUserId', $admin->id)
                ->where('users.0.role', 'admin')
                ->where('users.0.isSuperAdmin', false)
                ->where('users.1.role', 'user'));
    }

    public function test_admins_can_create_users_and_send_setup_emails(): void
    {
        Notification::fake();

        $admin = User::factory()->create(['is_admin' => true]);

        $this->actingAs($admin)
            ->post(route('admin.users.store'), [
                'name' => 'Invited Admin',
                'email' => 'invited-admin@example.test',
                'role' => 'admin',
            ])
            ->assertRedirect(route('admin.users.index'))
            ->assertSessionHas('success');

        $user = User::where('email', 'invited-admin@example.test')->firstOrFail();

        $this->assertTrue($user->is_admin);
        $this->assertFalse($user->is_super_admin);
        $this->assertNull($user->email_verified_at);
        Notification::assertSentTo($user, ResetPassword::class);
        Notification::assertSentTo($user, VerifyEmail::class);
    }

    public function test_super_admins_can_create_users(): void
    {
        $superAdmin = User::factory()->create(['is_super_admin' => true]);

        $this->actingAs($superAdmin)
            ->post(route('admin.users.store'), [
                'name' => 'Invited User',
                'email' => 'invited-user@example.test',
                'role' => 'user',
            ])
            ->assertRedirect(route('admin.users.index'));

        $this->assertDatabaseHas('users', [
            'email' => 'invited-user@example.test',
            'is_admin' => false,
            'is_super_admin' => false,
        ]);
    }

    public function test_non_admins_cannot_manage_user_roles(): void
    {
        $user = User::factory()->create();

        $this->actingAs($user)
            ->get(route('admin.users.index'))
            ->assertForbidden();

        $this->post(route('admin.users.store'), [
            'name' => 'Blocked User',
            'email' => 'blocked@example.test',
            'role' => 'user',
        ])->assertForbidden();

        $this->assertDatabaseMissing('users', ['email' => 'blocked@example.test']);
    }

    public function test_admins_cannot_create_super_admins_from_the_panel(): void
    {
        $admin = User::factory()->create(['is_admin' => true]);

        $this->actingAs($admin)
            ->from(route('admin.users.create'))
            ->post(route('admin.users.store'), [
                'name' => 'Invalid Super Admin',
                'email' => 'invalid-superadmin@example.test',
                'role' => 'super_admin',
            ])
            ->assertSessionHasErrors('role');

        $this->assertDatabaseMissing('users', [
            'email' => 'invalid-superadmin@example.test',
        ]);
    }

    public function test_admins_can_promote_and_demote_other_users(): void
    {
        $admin = User::factory()->create();
        $admin->forceFill(['is_admin' => true])->save();
        $user = User::factory()->create();

        $this->actingAs($admin)
            ->from(route('admin.users.index'))
            ->patch(route('admin.users.role.update', $user), ['role' => 'admin'])
            ->assertRedirect(route('admin.users.index'));

        $this->assertTrue($user->fresh()->is_admin);

        $this->from(route('admin.users.index'))
            ->patch(route('admin.users.role.update', $user), ['role' => 'user'])
            ->assertRedirect(route('admin.users.index'));

        $this->assertFalse($user->fresh()->is_admin);
    }

    public function test_admin_cannot_change_their_own_role(): void
    {
        $admin = User::factory()->create();
        $admin->forceFill(['is_admin' => true])->save();

        $this->actingAs($admin)
            ->from(route('admin.users.index'))
            ->patch(route('admin.users.role.update', $admin), ['role' => 'user'])
            ->assertSessionHasErrors('role');

        $this->assertTrue($admin->fresh()->is_admin);
    }

    public function test_admin_cannot_change_a_super_admin_role(): void
    {
        $admin = User::factory()->create();
        $admin->forceFill(['is_admin' => true])->save();
        $superAdmin = User::factory()->create();
        $superAdmin->forceFill([
            'is_admin' => true,
            'is_super_admin' => true,
        ])->save();

        $this->actingAs($admin)
            ->from(route('admin.users.index'))
            ->patch(route('admin.users.role.update', $superAdmin), ['role' => 'user'])
            ->assertSessionHasErrors('role');

        $this->assertTrue($superAdmin->fresh()->is_admin);
        $this->assertTrue($superAdmin->fresh()->is_super_admin);
    }

    public function test_super_admin_can_access_admin_features_without_regular_admin_flag(): void
    {
        $superAdmin = User::factory()->create(['is_super_admin' => true]);

        $this->actingAs($superAdmin)
            ->get(route('admin.users.index'))
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->where('users.0.role', 'super admin')
                ->where('users.0.isSuperAdmin', true));
    }

    public function test_command_grants_protected_super_admin_access(): void
    {
        $user = User::factory()->create(['email' => 'superadmin@example.test']);

        $this->artisan('user:make-super-admin', ['email' => $user->email])
            ->assertSuccessful();

        $this->assertTrue($user->fresh()->is_admin);
        $this->assertTrue($user->fresh()->is_super_admin);
    }
}
