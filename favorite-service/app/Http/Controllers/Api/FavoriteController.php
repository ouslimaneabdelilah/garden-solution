<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Favorite;
use Illuminate\Http\Request;

class FavoriteController extends Controller
{
    public function toggle(Request $request)
    {
        $userId = $request->header('X-User-Id');
        $productId = $request->input('product_id');

        if (!$userId || $userId === 'guest') {
            return response()->json(['error' => 'Unauthorized from Gateway'], 401);
        }

        $favorite = Favorite::where('user_id', $userId)
            ->where('product_id', $productId)
            ->first();

        if ($favorite) {
            $favorite->delete();
            return response()->json(['status' => 'removed', 'message' => 'Product removed from favorites']);
        }

        Favorite::create([
            'user_id' => $userId,
            'product_id' => $productId
        ]);

        return response()->json(['status' => 'added', 'message' => 'Product added to favorites']);
    }
}
