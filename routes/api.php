<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\FaqApiController;
use App\Http\Controllers\Api\HomeFaqApiController;
use App\Http\Controllers\Api\ServiceApiController;
use App\Http\Controllers\Api\WebpageApiController;
use App\Http\Controllers\Api\HeroHomeApiController;
use App\Http\Controllers\Api\OwnerInfoApiController;
use App\Http\Controllers\Api\CallActionApiController;
use App\Http\Controllers\Api\SocialMediaApiController;
use App\Http\Controllers\Api\WebsiteDataApiController;
use App\Http\Controllers\Api\ServiceDetailsApiController;
use App\Http\Controllers\Api\ContactMessageApiController;


Route::prefix('service')
    ->controller(ServiceApiController::class)
    ->group(function () {
        Route::get('/', 'index');
        Route::get('/{id}', 'show');
    });

Route::prefix('service-detail')
    ->controller(ServiceDetailsApiController::class)
    ->group(function () {
        Route::get('/', 'index');
        Route::get('/{id}', 'show');
    });

Route::prefix('faq')
    ->controller(FaqApiController::class)
    ->group(function () {
        Route::get('/', 'index');
        Route::get('/{id}', 'show');
    });


Route::prefix('social-media')
    ->controller(SocialMediaApiController::class)
    ->group(function () {
        Route::get('/', 'index');
        Route::get('/{id}', 'show');
    });


Route::prefix('callAction')
    ->controller(CallActionApiController::class)
    ->group(function () {
        Route::get('/', 'index');
        Route::get('/{id}', 'show');
    });



Route::prefix('ownerInfo')
    ->controller(OwnerInfoApiController::class)
    ->group(function () {
        Route::get('/', 'index');
        Route::get('/{id}', 'show');
    });


Route::prefix('heroHome')
    ->controller(HeroHomeApiController::class)
    ->group(function () {
        Route::get('/', 'index');
        Route::get('/{id}', 'show');
    });


Route::prefix('home-faq')
    ->controller(HomeFaqApiController::class)
    ->group(function () {
        Route::get('/', 'index');
        Route::get('/{id}', 'show');
    });

Route::prefix('webpage')
    ->controller(WebpageApiController::class)
    ->group(function () {
        Route::get('/', 'index');
        Route::get('/{id}', 'show');
    });

Route::prefix('website-data')
    ->controller(WebsiteDataApiController::class)
    ->group(function () {
        Route::get('/', 'index');
        Route::get('/{id}', 'show');
    });



Route::prefix('contact-message')
     ->controller(ContactMessageApiController::class)
     ->group(function () {
    Route::get('/', 'index');
    Route::get('/create', 'create');
    Route::get('/{id}',  'show');
    Route::post('/',  'store');
    Route::put('/{id}/read',  'markRead');
    Route::put('/{id}/unread',  'markUnread');
    Route::post('/{id}/reply',  'reply');
    Route::delete('/{id}',  'destroy');
});
