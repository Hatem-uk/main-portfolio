<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        $this->call([
            // Project seeders - 3 completed projects
            RCTProjectSeeder::class,
            ParkingProjectSeeder::class,
            FutureAppProjectSeeder::class,
            
            // Testimonial seeder
            TestimonialSeeder::class,
        ]);
    }
}