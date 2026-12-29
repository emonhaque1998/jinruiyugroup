<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    private const LEGACY_MIGRATION = '2026_12_18_000000_create_catalogs_table_and_add_admin_role';

    public function up(): void
    {
        if ($this->wasPreviouslyApplied()) {
            return;
        }

        Schema::table('users', function (Blueprint $table) {
            $table->boolean('is_admin')->default(false);
        });

        Schema::create('catalogs', function (Blueprint $table) {
            $table->id();
            $table->string('title', 160);
            $table->string('code', 64)->unique();
            $table->string('category', 80);
            $table->text('description')->nullable();
            $table->string('pdf_path');
            $table->timestamps();
        });
    }

    public function down(): void
    {
        if ($this->wasPreviouslyApplied()) {
            return;
        }

        Schema::dropIfExists('catalogs');

        Schema::table('users', function (Blueprint $table) {
            $table->dropColumn('is_admin');
        });
    }

    private function wasPreviouslyApplied(): bool
    {
        return Schema::hasTable('migrations')
            && DB::table('migrations')->where('migration', self::LEGACY_MIGRATION)->exists();
    }
};
