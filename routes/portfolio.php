<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use App\Http\Controllers\Portfolio\PortfolioController;

// ========================================
// PORTFOLIO ROUTES (Public)
// ========================================

// Home page
Route::get('/', function () {
    return Inertia::render('portfolio');
})->name('home');

// Project detail route
Route::get('/project/{slug}', [PortfolioController::class, 'showProject'])->name('project.detail');

// Portfolio API routes
Route::post('/api/contact', [PortfolioController::class, 'sendContact'])->name('portfolio.contact');
Route::get('/api/portfolio-data', [PortfolioController::class, 'getPortfolioData'])->name('portfolio.data');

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
    Route::get('/{testimonial}', [App\Http\Controllers\Dashboard\TestimonialController::class, 'show'])->name('testimonials.show');
});
