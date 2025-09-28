<?php

use Illuminate\Support\Facades\Route;

// ========================================
// ADMIN API ROUTES (Protected)
// ========================================

Route::middleware(['auth'])->group(function () {
    Route::prefix('projects')->name('projects.')->group(function () {
        Route::post('/', [App\Http\Controllers\Dashboard\ProjectController::class, 'store'])->name('store');
        Route::put('/{project}', [App\Http\Controllers\Dashboard\ProjectController::class, 'update'])->name('update');
        Route::delete('/{project}', [App\Http\Controllers\Dashboard\ProjectController::class, 'destroy'])->name('destroy');
    });
    
    // Testimonials API
    Route::prefix('testimonials')->name('testimonials.')->group(function () {
        Route::post('/', [App\Http\Controllers\Dashboard\TestimonialController::class, 'store'])->name('store');
        Route::put('/{testimonial}', [App\Http\Controllers\Dashboard\TestimonialController::class, 'update'])->name('update');
        Route::delete('/{testimonial}', [App\Http\Controllers\Dashboard\TestimonialController::class, 'destroy'])->name('destroy');
    });
});
 
// ========================================
// PUBLIC API ROUTES
// ========================================

// Portfolio API routes
Route::post('/api/contact', [App\Http\Controllers\Portfolio\PortfolioController::class, 'sendContact'])->name('portfolio.contact');
Route::get('/api/portfolio-data', [App\Http\Controllers\Portfolio\PortfolioController::class, 'getPortfolioData'])->name('portfolio.data');

// Portfolio Projects API Routes
Route::prefix('api/portfolio')->group(function () {
    Route::get('/projects', [App\Http\Controllers\Portfolio\PortfolioController::class, 'getProjects'])->name('portfolio.projects');
    Route::get('/projects/featured', [App\Http\Controllers\Portfolio\PortfolioController::class, 'getFeaturedProjects'])->name('portfolio.projects.featured');
    Route::get('/projects/{slug}', [App\Http\Controllers\Portfolio\PortfolioController::class, 'showProject'])->name('portfolio.projects.show');
    Route::get('/projects/technology/{technology}', [App\Http\Controllers\Portfolio\PortfolioController::class, 'getProjectsByTechnology'])->name('portfolio.projects.by-technology');
    Route::get('/technologies', [App\Http\Controllers\Portfolio\PortfolioController::class, 'getTechnologies'])->name('portfolio.technologies');
});

// Public Projects API Routes
Route::prefix('api/projects')->group(function () {
    Route::get('/', [App\Http\Controllers\Dashboard\ProjectController::class, 'index'])->name('projects.index');
    Route::get('/featured', [App\Http\Controllers\Dashboard\ProjectController::class, 'featured'])->name('projects.featured');
    Route::get('/technologies', [App\Http\Controllers\Dashboard\ProjectController::class, 'technologies'])->name('projects.technologies');
    Route::get('/technology/{technology}', [App\Http\Controllers\Dashboard\ProjectController::class, 'byTechnology'])->name('projects.by-technology');
    Route::get('/{slug}', [App\Http\Controllers\Dashboard\ProjectController::class, 'show'])->name('projects.show');
});

// Public Testimonials API Routes
Route::prefix('api/testimonials')->group(function () {
    Route::get('/', [App\Http\Controllers\Dashboard\TestimonialController::class, 'index'])->name('testimonials.index');
    Route::post('/', [App\Http\Controllers\Dashboard\TestimonialController::class, 'store'])->name('testimonials.store');
    Route::get('/{testimonial}', [App\Http\Controllers\Dashboard\TestimonialController::class, 'show'])->name('testimonials.show');
});
