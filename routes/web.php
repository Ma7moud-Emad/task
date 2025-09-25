<?php
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\UserController;

Route::group(['prefix' => '{locale}', 'where' => ['locale' => '[a-zA-Z]{2}']], function () {
    Route::get('/', function ($locale) {
        app()->setLocale($locale);
        return view('home');
    })->name('home');

    Route::get('/users', function ($locale) {
        app()->setLocale($locale);

        $users = [
            ['name' => __('messages.ahmed'), 'email' => 'ahmed@example.com'],
            ['name' => __('messages.noh'), 'email' => 'noh@example.com'],
            ['name' => __('messages.reda'), 'email' => 'reda@example.com'],
            ['name' => __('messages.saeed'), 'email' => 'saeed@example.com'],
            ['name' => __('messages.mahmoud'), 'email' => 'mahmoud@example.com'],
        ];

        return view('users', compact('users'));
    })->name('users.index');
});

// Default route without locale prefix
Route::get('/', function () {
    return redirect('/' . app()->getFallbackLocale());
});

// Catch-all route for missing locale
Route::fallback(function () {
    return redirect('/' . app()->getFallbackLocale());
});
