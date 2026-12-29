<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    private const LEGACY_MIGRATION = '2026_12_21_000001_add_image_path_to_catalogs_table';

    public function up(): void
    {
        if ($this->wasPreviouslyApplied()) {
            return;
        }

        Schema::table('catalogs', function (Blueprint $table) {
            $table->string('image_path')->nullable();
        });
    }

    public function down(): void
    {
        if ($this->wasPreviouslyApplied()) {
            return;
        }

        Schema::table('catalogs', function (Blueprint $table) {
            $table->dropColumn('image_path');
        });
    }

    private function wasPreviouslyApplied(): bool
    {
        return Schema::hasTable('migrations')
            && DB::table('migrations')->where('migration', self::LEGACY_MIGRATION)->exists();
    }
};
