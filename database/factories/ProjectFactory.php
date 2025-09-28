<?php

namespace Database\Factories;

use App\Models\Project;
use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Str;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Project>
 */
class ProjectFactory extends Factory
{
    /**
     * The name of the factory's corresponding model.
     *
     * @var string
     */
    protected $model = Project::class;

    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $title = $this->faker->words(3, true);
        $technologies = $this->faker->randomElements([
            'Laravel', 'PHP', 'JavaScript', 'Vue.js', 'React', 'Node.js',
            'MySQL', 'PostgreSQL', 'Redis', 'AWS', 'Docker', 'Git',
            'Tailwind CSS', 'Bootstrap', 'TypeScript', 'Python', 'Django'
        ], $this->faker->numberBetween(3, 6));

        $features = [
            'User authentication and authorization',
            'Responsive design for all devices',
            'Real-time data processing',
            'Advanced search functionality',
            'Data visualization dashboard',
            'API integration with third-party services',
            'Mobile-responsive design',
            'Secure payment integration',
            'Advanced analytics dashboard',
            'Cloud deployment'
        ];

        $challenges = [
            'Handling large datasets efficiently',
            'Implementing real-time updates',
            'Ensuring cross-browser compatibility',
            'Optimizing database queries',
            'Complex state management',
            'API rate limiting',
            'Security vulnerabilities',
            'Performance optimization'
        ];

        $solutions = [
            'Implemented Redis caching for better performance',
            'Used WebSockets for real-time communication',
            'Applied progressive enhancement techniques',
            'Optimized database with proper indexing',
            'Implemented Vuex for state management',
            'Added Redis for rate limiting',
            'Applied OWASP security guidelines',
            'Used CDN for static assets'
        ];

        $results = [
            '50% faster page load times',
            '99.9% uptime achieved',
            '1000+ active users',
            '95% user satisfaction rate',
            '40% improvement in performance',
            'Zero security incidents',
            '5000+ registered users',
            '98% code coverage'
        ];

        return [
            'title' => $title,
            'slug' => Str::slug($title),
            'description' => $this->faker->paragraphs(3, true),
            'short_description' => $this->faker->sentence(15),
            'technologies' => $technologies,
            'link' => $this->faker->optional(0.7)->url(),
            'github' => $this->faker->optional(0.8)->url(),
            'status' => $this->faker->randomElement(['Live', 'Development', 'Planning', 'On Hold']),
            'duration' => $this->faker->randomElement(['3 months', '6 months', '8 months', '10 months', '1 year']),
            'team_size' => $this->faker->randomElement(['Solo', '2 developers', '3 developers', '5 developers', '7 developers']),
            'features' => $this->faker->randomElements($features, $this->faker->numberBetween(4, 8)),
            'challenges' => $this->faker->randomElements($challenges, $this->faker->numberBetween(3, 6)),
            'solutions' => $this->faker->randomElements($solutions, $this->faker->numberBetween(3, 6)),
            'results' => $this->faker->randomElements($results, $this->faker->numberBetween(3, 5)),
            'gallery' => null, // Will be handled separately if needed
            'video' => $this->faker->optional(0.3)->url(),
            'code_examples' => [
                [
                    'title' => 'Authentication Controller',
                    'language' => 'PHP',
                    'description' => 'Laravel authentication with custom middleware',
                    'code' => '<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class AuthController extends Controller
{
    public function login(Request $request)
    {
        $credentials = $request->validate([
            \'email\' => \'required|email\',
            \'password\' => \'required\'
        ]);

        if (Auth::attempt($credentials)) {
            $request->session()->regenerate();
            return redirect()->intended(\'/dashboard\');
        }

        return back()->withErrors([
            \'email\' => \'The provided credentials do not match our records.\',
        ]);
    }
}'
                ],
                [
                    'title' => 'React Component',
                    'language' => 'JavaScript',
                    'description' => 'Reusable component with hooks',
                    'code' => 'import React, { useState, useEffect } from \'react\';

const ProjectCard = ({ project }) => {
    const [isHovered, setIsHovered] = useState(false);

    useEffect(() => {
        console.log(\'Project loaded:\', project.title);
    }, [project]);

    return (
        <div 
            className={`project-card ${isHovered ? \'hovered\' : \'\'}`}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            <h3>{project.title}</h3>
            <p>{project.description}</p>
        </div>
    );
};

export default ProjectCard;'
                ]
            ],
            'is_featured' => $this->faker->boolean(30), // 30% chance of being featured
            'sort_order' => $this->faker->numberBetween(0, 100),
            'published_at' => $this->faker->optional(0.8)->dateTimeBetween('-1 year', 'now'),
        ];
    }

    /**
     * Indicate that the project is featured.
     */
    public function featured(): static
    {
        return $this->state(fn (array $attributes) => [
            'is_featured' => true,
        ]);
    }

    /**
     * Indicate that the project is published.
     */
    public function published(): static
    {
        return $this->state(fn (array $attributes) => [
            'published_at' => $this->faker->dateTimeBetween('-6 months', 'now'),
        ]);
    }

    /**
     * Indicate that the project is live.
     */
    public function live(): static
    {
        return $this->state(fn (array $attributes) => [
            'status' => 'Live',
            'published_at' => $this->faker->dateTimeBetween('-1 year', 'now'),
        ]);
    }
}