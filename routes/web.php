<?php

use App\Http\Controllers\ReadingEntryController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use App\Http\Controllers\BookController;

Route::get('/', function () {
    return Inertia::render('welcome');
})->name('home');

Route::get('/dashboard', function () {
    return Inertia::render('dashboard');
})->middleware(['auth', 'verified'])->name('dashboard');

Route::get('/books', [BookController::class, 'index'])
    ->name('books.index');

require __DIR__.'/settings.php';
Route::get('/explore', [BookController::class, 'explore'])
    ->name('explore.index');
    // Reading Journey (logged-in users only)
Route::middleware(['auth'])->group(function () {
    Route::get('/reading', [ReadingEntryController::class, 'index'])
        ->name('reading.index');

    Route::post('/reading', [ReadingEntryController::class, 'store'])
        ->name('reading.store');

    Route::put('/reading/{readingEntry}', [ReadingEntryController::class, 'update'])
        ->name('reading.update');

    Route::delete('/reading/{readingEntry}', [ReadingEntryController::class, 'destroy'])
        ->name('reading.destroy');
});