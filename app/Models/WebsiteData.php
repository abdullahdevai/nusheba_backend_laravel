<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class WebsiteData extends Model
{
    use HasFactory;
    protected $fillable = [
        'name',
        'tagline',
        'phones',
        'emails',
        'address',
        'caution',
        'map_url',
        'logo',
        'url',
    ];
    protected $casts = [
        'phones' => 'array',
        'emails' => 'array',
    ];
}
