
<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('reading_entries', function (Blueprint $table) {
            $table->id();

            $table->foreignId('user_id')
                ->constrained()
                ->cascadeOnDelete();

            $table->string('book_key');
            $table->string('title');
            $table->string('author')->nullable();
            $table->string('cover_url')->nullable();

            $table->text('notes')->nullable();
            $table->string('status')->default('Want to Read');

            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('reading_entries');
    }
};
