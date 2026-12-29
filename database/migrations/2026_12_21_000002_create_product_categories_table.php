<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    private const LEGACY_MIGRATION = '2026_12_21_000002_create_catalog_categories_table';

    public function up(): void
    {
        if ($this->wasPreviouslyApplied()) {
            return;
        }

        Schema::create('catalog_categories', function (Blueprint $table) {
            $table->id();
            $table->string('name', 80)->unique();
            $table->timestamps();
        });

        Schema::table('catalogs', function (Blueprint $table) {
            $table->foreignId('category_id')
                ->nullable()
                ->constrained('catalog_categories')
                ->restrictOnDelete();
        });

        $defaultCategories = [
            'Jeans',
            'Fashions',
            'Casual',
            'Outerwear & Sports',
            'Lingeries',
            'Uniforms',
            'Baby & Kids',
        ];
        $existingCategories = DB::table('catalogs')->distinct()->pluck('category')->all();
        $categoryNames = array_unique(array_filter([...$defaultCategories, ...$existingCategories]));

        foreach ($categoryNames as $name) {
            $categoryId = DB::table('catalog_categories')->insertGetId([
                'name' => $name,
                'created_at' => now(),
                'updated_at' => now(),
            ]);

            DB::table('catalogs')
                ->where('category', $name)
                ->update(['category_id' => $categoryId]);
        }
    }

    public function down(): void
    {
        if ($this->wasPreviouslyApplied()) {
            return;
        }

        Schema::table('catalogs', function (Blueprint $table) {
            $table->dropForeign(['category_id']);
            $table->dropColumn('category_id');
        });

        Schema::dropIfExists('catalog_categories');
    }

    private function wasPreviouslyApplied(): bool
    {
        return Schema::hasTable('migrations')
            && DB::table('migrations')->where('migration', self::LEGACY_MIGRATION)->exists();
    }
};
