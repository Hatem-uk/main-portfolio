<?php

use Illuminate\Support\Facades\Route;

// ========================================
// MAIN ROUTE LOADER
// ========================================

// Load Portfolio Routes (Public)
require __DIR__.'/portfolio.php';

// Load Admin Dashboard Routes (Protected)
require __DIR__.'/admin.php';

// Load API Routes (Mixed)
require __DIR__.'/api.php';

// ========================================
// LEGACY ROUTES (For backward compatibility)
// ========================================

// Legacy dashboard route redirect
Route::middleware(['auth'])->group(function () {
    Route::get('dashboard', function () {
        return redirect()->route('admin.dashboard');
    })->name('dashboard');
});

// ========================================
// DASHBOARD ROUTES (Protected with Authentication)
// ========================================

Route::middleware(['auth'])->group(function () {
    // Dashboard Home - redirect to admin dashboard
    Route::get('/dashboard', function () {
        return redirect()->route('admin.dashboard');
    })->name('dashboard.home');
});

// ========================================
// CONTACT ROUTES
// ========================================

Route::post('/contact', [App\Http\Controllers\ContactController::class, 'store'])->name('contact.store');

// ========================================
// AUTHENTICATION ROUTES
// ========================================

require __DIR__.'/auth.php';
require __DIR__.'/settings.php';