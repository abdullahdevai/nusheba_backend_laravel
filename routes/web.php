<?php

use Inertia\Inertia;
use Laravel\Fortify\Features;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\FaqController;
use App\Http\Controllers\HomeFaqController;
use App\Http\Controllers\ServiceController;
use App\Http\Controllers\WebpageController;
use App\Http\Controllers\HeroHomeController;
use App\Http\Controllers\OwnerInfoController;
use App\Http\Controllers\SocialMediaController;
use App\Http\Controllers\WebsiteDataController;
use App\Http\Controllers\CallToActionController;
use App\Http\Controllers\ContactMessageController;
use App\Http\Controllers\ServiceDetailsController;
use App\Http\Controllers\Settings\ProfileController;

Route::get('/', function () {
    return Inertia::render('dashboard', [
        'canRegister' => Features::enabled(Features::registration()),
    ]);
})->name('home');

Route::middleware(['auth', 'verified'])
    ->prefix('settings')
    ->group(function () {
        Route::get('profile', [ProfileController::class, 'edit'])->name('profile.edit');
        Route::patch('profile', [ProfileController::class, 'update'])->name('profile.update');
        Route::delete('profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
    });

Route::middleware(['auth', 'verified'])
    ->group(function () {
        Route::get('dashboard', function () {
            return Inertia::render('dashboard');
        })->name('dashboard');


        Route::prefix('contact-message')
            ->controller(ContactMessageController::class)
            ->group(function () {
                Route::get('/', 'index')->name('contact.index');
                Route::get('/create',  'create')->name('contact.create');
                Route::post('/', 'store')->name('contact.store');              
                Route::get('/{contact}', 'show')->name('contact.show');
                Route::delete('/{contact}', 'delete')->name('contact.delete');
                Route::put('/{contact}/read', 'markRead')->name('contact.read');
                Route::put('/{contact}/unread', 'markUnread')->name('contact.unread');
                Route::post('/{contact}/reply', 'reply')->name('contact.reply');
            });



        Route::prefix('social-media')
            ->controller(SocialMediaController::class)
            ->group(function () {
                Route::get('/', 'index')->name('social-media.index');
                Route::get('/create', 'create')->name('social-media.create');
                Route::post('/', 'store')->name('social-media.store');
                Route::get('/{socialMedia}/edit', 'edit')->name('social-media.edit');
                Route::put('/{socialMedia}', 'update')->name('social-media.update');
                Route::delete('/{socialMedia}', 'destroy')->name('social-media.destroy');
            });
        Route::prefix('website-data')
            ->controller(WebsiteDataController::class)
            ->group(function () {
                Route::get('/', 'index')->name('website-data.index');
                Route::get('/create', 'create')->name('website-data.create');
                Route::post('/', 'store')->name('website-data.store');
                Route::get('/{websiteData}/edit', 'edit')->name('website-data.edit');
                Route::put('/{websiteData}', 'update')->name('website-data.update');
                Route::delete('/{websiteData}', 'destroy')->name('website-data.destroy');

            });

        Route::prefix('ownerInfo')
            ->controller(OwnerInfoController::class)
            ->group(function () {
                Route::get('/', 'index')->name('ownerInfo.index');
                Route::get('/create', 'create')->name('ownerInfo.create');
                Route::post('/', 'store')->name('ownerInfo.store');
                Route::get('/{ownerInfo}/edit', 'edit')->name('ownerInfo.edit');
                Route::put('/{ownerInfo}', 'update')->name('ownerInfo.update');
                Route::delete('/{ownerInfo}', 'destroy')->name('ownerInfo.destroy');

            });

        Route::prefix('heroHome')
            ->controller(HeroHomeController::class)
            ->group(function () {
                Route::get('/', 'index')->name('heroHome.index');
                Route::get('/create', 'create')->name('heroHome.create');
                Route::post('/', 'store')->name('heroHome.store');
                Route::get('/{heroHome}/edit', 'edit')->name('heroHome.edit');
                Route::put('/{heroHome}', 'update')->name('heroHome.update');
                Route::delete('/{heroHome}', 'destroy')->name('heroHome.destroy');

            });

        Route::prefix('callAction')
            ->controller(CallToActionController::class)
            ->group(function () {
                Route::get('/', 'index')->name('callAction.index');
                Route::get('/create', 'create')->name('callAction.create');
                Route::post('/', 'store')->name('callAction.store');
                Route::get('/{callAction}/edit', 'edit')->name('callAction.edit');
                Route::put('/{callAction}', 'update')->name('callAction.update');
                Route::delete('/{callAction}', 'destroy')->name('callAction.destroy');

            });

        Route::prefix('webpage')
            ->controller(WebpageController::class)
            ->group(function () {
                Route::get('/', 'index')->name('webpage.index');
                Route::get('/create', 'create')->name('webpage.create');
                Route::post('/', 'store')->name('webpage.store');
                Route::get('/{webpage}/edit', 'edit')->name('webpage.edit');
                Route::put('/{webpage}', 'update')->name('webpage.update');
                Route::delete('/{webpage}', 'destroy')->name('webpage.destroy');

            });

        Route::prefix('service')
            ->controller(ServiceController::class)
            ->group(function () {
                Route::get('/', 'index')->name('service.index');
                Route::get('/create', 'create')->name('service.create');
                Route::post('/', 'store')->name('service.store');
                Route::get('/{service}/edit', 'edit')->name('service.edit');
                Route::put('/{service}', 'update')->name('service.update');
                Route::delete('/{service}', 'destroy')->name('service.destroy');

            });

        Route::prefix('faq')
            ->controller(FaqController::class)
            ->group(function () {
                Route::get('/', 'index')->name('faq.index');
                Route::get('/create', 'create')->name('faq.create');
                Route::post('/', 'store')->name('faq.store');
                Route::get('/{faq}/edit', 'edit')->name('faq.edit');
                Route::put('/{faq}', 'update')->name('faq.update');
                Route::delete('/{faq}', 'destroy')->name('faq.destroy');

            });

        Route::prefix('home-faq')
            ->controller(HomeFaqController::class)
            ->group(function () {
                Route::get('/', 'index')->name('home-faq.index');
                Route::get('/create', 'create')->name('home-faq.create');
                Route::post('/', 'store')->name('home-faq.store');
                Route::get('/{homeFaq}/edit', 'edit')->name('home-faq.edit');
                Route::put('/{homeFaq}', 'update')->name('home-faq.update');
                Route::delete('/{homeFaq}', 'destroy')->name('home-faq.destroy');

            });

        Route::prefix('service-detail')
            ->controller(ServiceDetailsController::class)
            ->group(function () {
                Route::get('/', 'index')->name('service-detail.index');
                Route::get('/create', 'create')->name('service-detail.create');
                Route::post('/', 'store')->name('service-detail.store');
                Route::get('/{serviceDetails}/edit', 'edit')->name('service-detail.edit');
                Route::put('/{serviceDetails}', 'update')->name('service-detail.update');
                Route::delete('/{serviceDetails}', 'destroy')->name('service-detail.destroy');

            });

        require __DIR__ . '/settings.php';

    });
