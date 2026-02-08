<?php
use App\Http\Controllers\Api\AdminController;
use App\Http\Controllers\Api\CategoryController;
use App\Http\Controllers\Api\FavoriteController;
use App\Http\Controllers\Api\ProductController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;


Route::post('/products/generate-description', [ProductController::class, 'generationDescription']);
Route::get('/products', [ProductController::class, 'index']);
Route::get('/products/{product}', [ProductController::class, 'show']);
Route::get('/categories', [CategoryController::class, 'index']);
Route::get('/categories/{category}', [CategoryController::class, 'show']);

Route::apiResource('admin/products', ProductController::class)->except(['index', 'show']);
Route::apiResource('admin/categories', CategoryController::class)->except(['index', 'show']);
Route::get('/admin/dashboard', [AdminController::class, 'index']);

Route::post('/favorites/toggle', [FavoriteController::class, 'toggle']);
