<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class CallToAction extends Model
{
    use HasFactory;
    protected $fillable = ['title','details','phone','email'];
}
