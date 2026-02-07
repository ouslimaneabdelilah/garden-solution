<?php

use App\Http\Controllers\Api\FavoriteController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

Route::post('/favorites/toggle', [FavoriteController::class, 'toggle']);
