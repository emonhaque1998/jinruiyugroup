<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Password;
use Illuminate\Support\Str;
use Illuminate\Validation\Rule;
use Illuminate\Validation\ValidationException;
use Inertia\Inertia;
use Inertia\Response;

class UserRoleController extends Controller
{
    public function create(): Response
    {
        return Inertia::render('admin/users/create');
    }

    public function index(Request $request): Response
    {
        $users = User::query()
            ->orderBy('name')
            ->get(['id', 'name', 'email', 'is_admin', 'is_super_admin'])
            ->map(fn (User $user): array => [
                'id' => $user->id,
                'name' => $user->name,
                'email' => $user->email,
                'role' => $user->is_super_admin ? 'super admin' : ($user->is_admin ? 'admin' : 'user'),
                'isSuperAdmin' => $user->is_super_admin,
            ]);

        return Inertia::render('admin/users/index', [
            'users' => $users,
            'currentUserId' => $request->user()->id,
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $data = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'email' => ['required', 'string', 'email', 'max:255', Rule::unique(User::class)],
            'role' => ['required', 'string', Rule::in(['admin', 'user'])],
        ]);

        $user = new User;
        $user->forceFill([
            'name' => $data['name'],
            'email' => $data['email'],
            'password' => Str::random(64),
            'is_admin' => $data['role'] === 'admin',
            'is_super_admin' => false,
        ])->save();

        $status = Password::sendResetLink(['email' => $user->email]);

        if ($status !== Password::RESET_LINK_SENT) {
            throw ValidationException::withMessages([
                'email' => 'The account was created, but the password setup email could not be sent. Ask the user to request a password reset.',
            ]);
        }

        $user->sendEmailVerificationNotification();

        return to_route('admin.users.index')
            ->with('success', "Created {$user->name} and sent password setup and email verification links.");
    }

    public function updateRole(Request $request, User $user): RedirectResponse
    {
        $data = $request->validate([
            'role' => ['required', 'string', Rule::in(['admin', 'user'])],
        ]);

        if ($user->is_super_admin) {
            throw ValidationException::withMessages([
                'role' => 'The super admin role cannot be changed here.',
            ]);
        }

        if ($request->user()->is($user)) {
            throw ValidationException::withMessages([
                'role' => 'You cannot change your own role.',
            ]);
        }

        $user->forceFill(['is_admin' => $data['role'] === 'admin'])->save();

        return back()->with('success', "Updated {$user->name}'s role.");
    }
}
