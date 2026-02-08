<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreProductRequest;
use App\Http\Requests\UpdateProductRequest;
use App\Models\Product;
use Gemini\Laravel\Facades\Gemini;
use Illuminate\Http\Request;

class ProductController extends Controller
{
    public function index()
    {
        $products = Product::with('category')->paginate(10);
        return response()->json($products);
    }

    public function store(StoreProductRequest $request)
    {
        $product = Product::create($request->validated());
        return response()->json($product, 201);
    }

    public function show(Product $product)
    {
        $product->load('category');
        return response()->json($product);
    }

    public function update(UpdateProductRequest $request, Product $product)
    {
        $product->update($request->validated());
        return response()->json($product);
    }

    public function destroy(Product $product)
    {
        $product->delete();
        return response()->json(null, 204);
    }

    public function generationDescription(Request $request)
    {
        $request->validate(['name' => 'required|string']);

        $productName = $request->name;
        $prompt = "Rédige une description commerciale courte, professionnelle et attractive pour un produit nommé : " . $productName . ". Utilise un ton persuasif. s'il vous plait return description simple paragraph";

        try {
            $result = Gemini::generativeModel('gemini-flash-latest')->generateContent($prompt);
            return response()->json([
                'description' => $result->text()
            ]);
        } catch (\Exception $e) {
            return response()->json(['error' => 'Failed to generate description'], 500);
        }
    }
}
