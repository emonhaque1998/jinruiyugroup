<?php

namespace Tests\Feature;

use Illuminate\Database\Migrations\Migration;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;
use Tests\TestCase;

class ProductMigrationHistoryTest extends TestCase
{
    use RefreshDatabase;

    public function test_renamed_migrations_do_not_rerun_or_rollback_existing_schema(): void
    {
        $renamedMigrations = [
            '2026_12_18_000000_create_catalogs_table_and_add_admin_role' => '2026_12_18_000000_create_products_table_and_add_admin_role.php',
            '2026_12_21_000001_add_image_path_to_catalogs_table' => '2026_12_21_000001_add_image_path_to_products_table.php',
            '2026_12_21_000002_create_catalog_categories_table' => '2026_12_21_000002_create_product_categories_table.php',
        ];

        foreach ($renamedMigrations as $legacyName => $fileName) {
            DB::table('migrations')->insert([
                'migration' => $legacyName,
                'batch' => 1,
            ]);

            /** @var Migration $migration */
            $migration = require database_path('migrations/'.$fileName);
            $migration->up();
            $migration->down();
        }

        $this->assertTrue(Schema::hasTable('products'));
        $this->assertTrue(Schema::hasTable('product_categories'));
        $this->assertTrue(Schema::hasTable('catalogs'));
        $this->assertTrue(Schema::hasColumn('users', 'is_admin'));
        $this->assertTrue(Schema::hasColumn('products', 'image_path'));
        $this->assertTrue(Schema::hasColumn('products', 'category_id'));
    }
}
