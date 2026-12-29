<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('quote_requests', function (Blueprint $table) {
            $table->id();
            $table->foreignId('catalog_id')->nullable()->constrained()->nullOnDelete();
            $table->string('catalog_title', 160);
            $table->string('catalog_code', 64);
            $table->string('contact_name', 160);
            $table->string('company', 160);
            $table->string('business_email');
            $table->string('sample_quantity', 100);
            $table->text('shipping_address');
            $table->timestamp('reviewed_at')->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('quote_requests');
    }
};
