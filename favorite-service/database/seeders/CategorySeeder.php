<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class CategorySeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        DB::table('categories')->insert([
            ['name' => 'Indoor Plants', 'created_at' => now(), 'updated_at' => now()],
            ['name' => 'Outdoor Plants', 'created_at' => now(), 'updated_at' => now()],
            ['name' => 'Succulents', 'created_at' => now(), 'updated_at' => now()],
            ['name' => 'Flowering', 'created_at' => now(), 'updated_at' => now()],
        ]);
    }
}
