<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Category;
use App\Models\Product;
use Illuminate\Http\Request;

class AdminController extends Controller
{
    public function index()
    {
        $stats = [
            'products_count' => Product::count(),
            'categories_count' => Category::count(),
        ];

        $latestProducts = Product::latest()->take(5)->get();

        return response()->json([
            'stats' => $stats,
            'latest_products' => $latestProducts
        ]);
    }
}
