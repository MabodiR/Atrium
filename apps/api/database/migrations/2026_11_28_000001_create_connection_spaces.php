<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('connection_spaces', function (Blueprint $table): void {
            $table->string('id', 32)->primary();
            $table->string('name');
            $table->boolean('enabled')->default(false);
            $table->unsignedSmallInteger('sort_order')->default(0);
            $table->timestampsTz();
        });
        Schema::create('user_spaces', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('user_id')->constrained()->cascadeOnDelete();
            $table->string('space_id', 32);
            $table->foreign('space_id')->references('id')->on('connection_spaces')->restrictOnDelete();
            $table->string('status')->default('draft');
            $table->timestampsTz();
            $table->unique(['user_id', 'space_id']);
        });
        Schema::create('space_profiles', function (Blueprint $table): void {
            $table->uuid('id')->primary();
            $table->foreignId('user_space_id')->unique()->constrained('user_spaces')->cascadeOnDelete();
            $table->string('display_name')->nullable();
            $table->text('bio')->nullable();
            $table->string('visibility')->default('private');
            $table->timestampTz('published_at')->nullable();
            $table->timestampsTz();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('space_profiles');
        Schema::dropIfExists('user_spaces');
        Schema::dropIfExists('connection_spaces');
    }
};
