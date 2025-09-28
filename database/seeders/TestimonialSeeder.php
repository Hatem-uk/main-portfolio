<?php

namespace Database\Seeders;

use App\Models\Testimonial;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class TestimonialSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Create specific testimonials
        $specificTestimonials = [
            [
                'client_name' => 'أحمد محمد',
                'content' => 'مطور ممتاز ومحترف، أنجز المشروع في الوقت المحدد وبجودة عالية جداً. تعامل احترافي ومتابعة مستمرة.',
                'rating' => 5,
            ],
            [
                'client_name' => 'شركة التطوير المتقدم',
                'content' => 'تعاملنا مع حاتم في عدة مشاريع وكان دائماً يتفوق على التوقعات. سرعة في التنفيذ وجودة عالية في العمل.',
                'rating' => 5,
            ],
            [
                'client_name' => 'سارة أحمد',
                'content' => 'خدمة عملاء ممتازة وتنفيذ سريع للمشروع. مطور موثوق ومحترف في عمله.',
                'rating' => 4,
            ],
            [
                'client_name' => 'محمد علي',
                'content' => 'تطوير احترافي وسرعة في التنفيذ. جودة عالية في التطوير والبرمجة.',
                'rating' => 5,
            ],
            [
                'client_name' => 'شركة التقنية الحديثة',
                'content' => 'مطور موثوق ومحترف في عمله. تطوير ممتاز واهتمام بالتفاصيل.',
                'rating' => 5,
            ],
            [
                'client_name' => 'فاطمة حسن',
                'content' => 'مطور متميز في حل المشاكل التقنية. سرعة في التنفيذ وجودة في العمل.',
                'rating' => 5,
            ],
            [
                'client_name' => 'علي محمود',
                'content' => 'تطوير احترافي وسرعة في التنفيذ. مطور محترف ومتفاني في عمله.',
                'rating' => 4,
            ],
            [
                'client_name' => 'نور الدين',
                'content' => 'خدمة عملاء ممتازة وجودة عالية. مطور موثوق ومحترف في التطوير.',
                'rating' => 5,
            ],
            [
                'client_name' => 'مريم عبدالله',
                'content' => 'مطور متميز في التطوير والبرمجة. جودة عالية في العمل والتنفيذ.',
                'rating' => 5,
            ],
            [
                'client_name' => 'خالد أحمد',
                'content' => 'تطوير ممتاز واهتمام بالتفاصيل. مطور محترف ومتفاني في العمل.',
                'rating' => 5,
            ],
        ];

        // Create specific testimonials
        foreach ($specificTestimonials as $testimonial) {
            Testimonial::create($testimonial);
        }

        // Create additional random testimonials using factory
        Testimonial::factory()
            ->count(15) // Create 15 additional random testimonials
            ->create();

        // Create some testimonials with logos
        Testimonial::factory()
            ->count(5)
            ->withLogo()
            ->create();

        // Create some 5-star testimonials
        Testimonial::factory()
            ->count(10)
            ->fiveStar()
            ->create();

        $this->command->info('Testimonials seeded successfully!');
    }
}

