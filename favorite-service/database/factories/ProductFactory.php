<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Product>
 */
class ProductFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'name' => $this->faker->words(2, true) . ' Plant',
            'description' => $this->faker->sentence(10),
            'price' => $this->faker->randomFloat(2, 50, 500),
            'category_id' => \App\Models\Category::query()->inRandomOrder()->value('id') ?? 1,
        ];
    }
}
