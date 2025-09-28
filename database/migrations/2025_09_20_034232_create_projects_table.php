<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('projects', function (Blueprint $table) {
            $table->id();
            $table->string('title');
            $table->string('slug')->unique();
            $table->text('description');
            $table->text('short_description')->nullable();
            $table->string('image')->nullable();
            $table->json('technologies')->nullable();
            $table->string('link')->nullable();
            $table->string('github')->nullable();
            $table->enum('status', ['completed', 'in-progress', 'paused'])->default('in-progress');
            $table->string('duration')->nullable();
            $table->string('team_size')->nullable();
            $table->json('features')->nullable();
            $table->json('challenges')->nullable();
            $table->json('solutions')->nullable();
            $table->json('results')->nullable();
            $table->json('gallery')->nullable();
            $table->string('video')->nullable();
            $table->json('screenshots')->nullable();
            $table->json('code_examples')->nullable();
            $table->boolean('is_featured')->default(false);
            $table->integer('sort_order')->default(0);
            $table->timestamp('published_at')->nullable();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('projects');
    }
};