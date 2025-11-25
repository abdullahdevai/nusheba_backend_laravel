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
        Schema::create('website_data', function (Blueprint $table) {
            $table->id();
            $table->string('name');                   
            $table->string('tagline');               
            $table->json('phones');                    
            $table->json('emails');                    
            $table->text('address');                   
            $table->text('caution')->nullable();      
            $table->text('map_url')->nullable();        
            $table->string('logo')->nullable();        
            $table->string('url');                     
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('website_data');
    }
};