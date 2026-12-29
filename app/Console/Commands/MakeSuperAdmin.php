<?php

namespace App\Console\Commands;

use App\Models\User;
use Illuminate\Console\Command;

class MakeSuperAdmin extends Command
{
    protected $signature = 'user:make-super-admin {email : Email address of the existing user}';

    protected $description = 'Grant protected super admin access to an existing user';

    public function handle(): int
    {
        $user = User::query()->where('email', $this->argument('email'))->first();

        if (! $user) {
            $this->error('No user exists with that email address.');

            return self::FAILURE;
        }

        $user->forceFill([
            'is_admin' => true,
            'is_super_admin' => true,
        ])->save();

        $this->info("Protected super admin access enabled for {$user->email}.");

        return self::SUCCESS;
    }
}
