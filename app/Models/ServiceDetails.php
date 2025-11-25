<?php

namespace App\Models;

use App\Models\Service;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class ServiceDetails extends Model
{
    use HasFactory;
    protected $fillable = [
       'service_id',
       'title',
       'lists',
       'price_amount',
       'price_text',
       'price_full_text',
       'caption',
       'is_active'
      
    ];
    protected $casts=[
        'lists'=>'array'
    ];
    public function service(){
        return $this->belongsTo(Service::class);
    }

}
