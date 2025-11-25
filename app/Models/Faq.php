<?php

namespace App\Models;

use App\Models\Service;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class Faq extends Model
{
    use HasFactory;
    protected $fillable = [
        'service_id',
        'question',
        'answer',
        'is_active'
    ];
      public function service() {
        return $this->belongsTo(Service::class);
    }
}
