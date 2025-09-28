<?php

use Illuminate\Support\Facades\Route;

// ========================================
// ADMIN DASHBOARD ROUTES
// ========================================

Route::middleware(['auth'])->prefix('admin')->name('admin.')->group(function () {
    // Dashboard Home
    Route::get('/', [App\Http\Controllers\Dashboard\DashboardController::class, 'index'])->name('dashboard');
    
    // Projects Management
    Route::prefix('projects')->name('projects.')->group(function () {
        Route::get('/', [App\Http\Controllers\Dashboard\DashboardController::class, 'projects'])->name('index');
        Route::get('/create', [App\Http\Controllers\Dashboard\DashboardController::class, 'createProject'])->name('create');
        Route::post('/', [App\Http\Controllers\Dashboard\ProjectController::class, 'store'])->name('store');
        Route::get('/{project}', [App\Http\Controllers\Dashboard\DashboardController::class, 'showProject'])->name('show');
        Route::get('/{project}/edit', [App\Http\Controllers\Dashboard\DashboardController::class, 'editProject'])->name('edit');
        Route::put('/{project}', [App\Http\Controllers\Dashboard\ProjectController::class, 'update'])->name('update');
        Route::delete('/{project}', [App\Http\Controllers\Dashboard\ProjectController::class, 'destroy'])->name('destroy');
        Route::get('/featured', [App\Http\Controllers\Dashboard\DashboardController::class, 'projects'])->name('featured');
    });
    
    // Testimonials Management
    Route::prefix('testimonials')->name('testimonials.')->group(function () {
        Route::get('/', [App\Http\Controllers\Dashboard\DashboardController::class, 'testimonials'])->name('index');
        Route::get('/create', [App\Http\Controllers\Dashboard\DashboardController::class, 'createTestimonial'])->name('create');
        Route::post('/', [App\Http\Controllers\Dashboard\TestimonialController::class, 'store'])->name('store');
        Route::get('/{testimonial}', [App\Http\Controllers\Dashboard\DashboardController::class, 'showTestimonial'])->name('show');
        Route::get('/{testimonial}/edit', [App\Http\Controllers\Dashboard\DashboardController::class, 'editTestimonial'])->name('edit');
        Route::put('/{testimonial}', [App\Http\Controllers\Dashboard\TestimonialController::class, 'update'])->name('update');
        Route::delete('/{testimonial}', [App\Http\Controllers\Dashboard\TestimonialController::class, 'destroy'])->name('destroy');
        Route::get('/pending', [App\Http\Controllers\Dashboard\DashboardController::class, 'testimonials'])->name('pending');
    });
    
    // Contacts Management
    Route::prefix('contacts')->name('contacts.')->group(function () {
        Route::get('/', [App\Http\Controllers\ContactController::class, 'index'])->name('index');
        Route::get('/{contact}', [App\Http\Controllers\ContactController::class, 'show'])->name('show');
        Route::post('/{contact}/mark-replied', [App\Http\Controllers\ContactController::class, 'markAsReplied'])->name('mark-replied');
        Route::delete('/{contact}', [App\Http\Controllers\ContactController::class, 'destroy'])->name('destroy');
    });
    
});
