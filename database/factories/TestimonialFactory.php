<?php

namespace Database\Factories;

use App\Models\Testimonial;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Testimonial>
 */
class TestimonialFactory extends Factory
{
    /**
     * The name of the factory's corresponding model.
     *
     * @var string
     */
    protected $model = Testimonial::class;

    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $arabicNames = [
            'أحمد محمد', 'سارة أحمد', 'محمد علي', 'فاطمة حسن', 'علي محمود',
            'نور الدين', 'مريم عبدالله', 'خالد أحمد', 'عائشة محمد', 'يوسف علي',
            'زينب حسن', 'عمر محمود', 'رحمة أحمد', 'حسام الدين', 'فدوى محمد',
            'طارق علي', 'هند أحمد', 'مصطفى حسن', 'نادية محمود', 'سعد الدين'
        ];

        $arabicTestimonials = [
            'مطور ممتاز ومحترف، أنجز المشروع في الوقت المحدد وبجودة عالية جداً',
            'تعاملنا مع حاتم في عدة مشاريع وكان دائماً يتفوق على التوقعات',
            'خدمة عملاء ممتازة وتنفيذ سريع للمشروع',
            'تطوير احترافي وسرعة في التنفيذ',
            'مطور موثوق ومحترف في عمله',
            'جودة عالية في التطوير والتنفيذ',
            'مطور متميز في حل المشاكل التقنية',
            'سرعة في التنفيذ وجودة في العمل',
            'مطور محترف ومتفاني في عمله',
            'تطوير ممتاز واهتمام بالتفاصيل',
            'مطور موثوق ومحترف في التعامل',
            'جودة عالية وسرعة في التنفيذ',
            'مطور متميز في التطوير والبرمجة',
            'خدمة عملاء ممتازة وتنفيذ سريع',
            'مطور محترف ومتفاني في العمل',
            'تطوير احترافي وسرعة في التنفيذ',
            'مطور موثوق ومحترف في التطوير',
            'جودة عالية في العمل والتنفيذ',
            'مطور متميز في حل المشاكل',
            'خدمة عملاء ممتازة وجودة عالية'
        ];

        return [
            'client_name' => $this->faker->randomElement($arabicNames),
            'content' => $this->faker->randomElement($arabicTestimonials),
            'rating' => $this->faker->numberBetween(4, 5), // Most testimonials are 4-5 stars
            'client_logo' => null, // Optional, can be added later
        ];
    }

    /**
     * Indicate that the testimonial has a logo.
     */
    public function withLogo(): static
    {
        return $this->state(fn (array $attributes) => [
            'client_logo' => 'testimonials/logos/' . $this->faker->uuid() . '.jpg',
        ]);
    }

    /**
     * Indicate that the testimonial has a 5-star rating.
     */
    public function fiveStar(): static
    {
        return $this->state(fn (array $attributes) => [
            'rating' => 5,
        ]);
    }

    /**
     * Indicate that the testimonial has a 4-star rating.
     */
    public function fourStar(): static
    {
        return $this->state(fn (array $attributes) => [
            'rating' => 4,
        ]);
    }
}

