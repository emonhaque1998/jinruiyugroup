<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('quote_requests', function (Blueprint $table) {
            $table->dropForeign(['catalog_id']);
            $table->renameColumn('catalog_id', 'product_id');
            $table->renameColumn('catalog_title', 'product_title');
            $table->renameColumn('catalog_code', 'product_code');
        });

        Schema::rename('catalog_categories', 'product_categories');
        Schema::rename('catalogs', 'products');

        Schema::table('quote_requests', function (Blueprint $table) {
            $table->foreign('product_id')->references('id')->on('products')->nullOnDelete();
        });
    }

    public function down(): void
    {
        Schema::table('quote_requests', function (Blueprint $table) {
            $table->dropForeign(['product_id']);
            $table->renameColumn('product_id', 'catalog_id');
            $table->renameColumn('product_title', 'catalog_title');
            $table->renameColumn('product_code', 'catalog_code');
        });

        Schema::rename('products', 'catalogs');
        Schema::rename('product_categories', 'catalog_categories');

        Schema::table('quote_requests', function (Blueprint $table) {
            $table->foreign('catalog_id')->references('id')->on('catalogs')->nullOnDelete();
        });
    }
};
