<?php

use App\Http\Controllers\HomeController;
use App\Http\Controllers\UserController;
use Illuminate\Support\Facades\Route;

Route::get('/', [HomeController::class, 'index'])->name('home');
Route::get('/users', [UserController::class, 'index'])->name('users.index');

// These would typically be POST routes in a real application
Route::get('/users/add', [UserController::class, 'add'])->name('users.add');
Route::get('/users/edit/{id}', [UserController::class, 'edit'])->name('users.edit');
Route::get('/users/delete/{id}', [UserController::class, 'delete'])->name('users.delete');
Route::get('/users/bulk-delete', [UserController::class, 'bulkDelete'])->name('users.bulk-delete');