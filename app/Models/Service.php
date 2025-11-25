<?php

namespace App\Models;

use App\Models\Faq;
use App\Models\ServiceDetails;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class Service extends Model
{
    use HasFactory;

    protected $fillable = [
        'key',
        'title',
        'lists',
        'price_text',
        'price_amount',
        'link',
        'is_active'
    ];
    protected $casts = [
        'lists'=> 'array'
    ];


    public function details()
    {
        return $this->hasMany(ServiceDetails::class);
    }
    public function faqs(){
        return $this->hasMany(Faq::class);
    }
}
