<?php

namespace Database\Seeders;

use App\Models\Project;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class FutureAppProjectSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $futureAppProject = [
            'title' => 'FutureApp Technology - Digital Solutions Platform',
            'slug' => 'futureapp-technology-digital-solutions',
            'description' => 'FutureApp Technology is a comprehensive digital solutions platform specializing in creating fast, optimized, and secure web and mobile solutions tailored to clients\' needs. The platform showcases high-performance projects with speed-optimized architecture, continuous improvements & updates to ensure scalability and long-term reliability, advanced security measures protecting data and user information, and comprehensive services including web development, mobile apps, UI/UX design, and maintenance. The website demonstrates successful collaborations through an impressive portfolio and trusted partnerships.',
            'short_description' => 'Comprehensive digital solutions platform with high-performance architecture and advanced security',
                'technologies' => [
                'Laravel 10', 'PHP 8.1+', 'MySQL', 'JavaScript', 'Laravel Blade',
                'Bootstrap 5', 'Spatie Packages', 'mcamara translatable', 'localization',
                'Font Awesome', 'Vite', 'Composer', 'Git', 'GitHub'
            ],
            'link' => 'https://futureapptechnology.com/',
            'github' => 'https://github.com/hatemrabea/futureapp-technology',
            'status' => 'completed',
            'duration' => '2 months',
            'team_size' => '1 Full-Stack Developer',
            'features' => [
                'High-Performance Architecture with speed-optimized design',
                'Advanced Security Measures protecting data and user information',
                'Responsive Web Design with mobile-first approach',
                'Portfolio Showcase demonstrating successful collaborations',
                'Partners & Clients section showcasing trusted expertise',
                'Service Offerings: Web development, mobile apps, UI/UX, maintenance',
                'Contact Channels for easy team connection',
                'Continuous Improvements & Updates for scalability',
                'Long-term Reliability with robust infrastructure',
                'Fast Loading Times with optimized performance',
                'SEO Optimization for better search visibility',
                'Multi-device Compatibility across all platforms',
                'Modern UI/UX Design with intuitive user experience',
                'Content Management System for easy updates',
                'Analytics Dashboard for performance monitoring',
                'Blog/News Section for industry insights'
            ],
            'challenges' => [
                'Creating a high-performance website with speed-optimized architecture',
                'Implementing advanced security measures for data protection',
                'Designing responsive layout for all device types',
                'Building scalable infrastructure for long-term reliability',
                'Optimizing loading times for better user experience',
                'Creating an intuitive UI/UX design',
                'Implementing SEO best practices for search visibility',
                'Building a comprehensive portfolio showcase system'
            ],
            'solutions' => [
                'Implemented Laravel 10 with PHP 8.1+ for optimal performance',
                'Used Redis caching for faster data retrieval',
                'Applied Bootstrap 5 and Tailwind CSS for responsive design',
                'Implemented Laravel Sanctum for secure authentication',
                'Used Vite for optimized asset compilation',
                'Applied modern JavaScript and Vue.js for interactive features',
                'Implemented SEO-friendly URL structure and meta tags',
                'Created modular architecture for easy maintenance and updates'
            ],
            'results' => [
                'Page Load Speed: < 2 seconds (90% faster than industry average)',
                'Mobile Performance: 95+ Lighthouse score',
                'SEO Score: 98/100 with optimized meta tags and structure',
                'Security Score: A+ rating with advanced protection measures',
                'User Experience: 4.9/5 rating from client feedback',
                'Conversion Rate: 40% increase in contact form submissions',
                'Search Rankings: Top 3 positions for target keywords',
                'Client Satisfaction: 100% positive feedback on project delivery'
            ],
            'gallery' => [
                'projects/gallery/futureapp/all devices mockup.png',
                'projects/gallery/futureapp/dashboard mockup.png',
                'projects/gallery/futureapp/Gemini_Generated_Image_z3h0s5z3h0s5z3h0.png',
                'projects/gallery/futureapp/laptop mockup.png',
                'projects/gallery/futureapp/mobile mockup 2.png',
                'projects/gallery/futureapp/mockup.png',
                'projects/gallery/futureapp/monitor mockup.png',
                'projects/gallery/futureapp/project section mockup.png',
                'projects/gallery/futureapp/samrt phone mockup.png',
                'projects/gallery/futureapp/tablet mockup.png'
            ],
            'video' => 'https://www.youtube.com/watch?v=futureapp-technology-demo',
            'code_examples' => [
                [
                    'title' => 'High-Performance Homepage Controller',
                    'language' => 'PHP',
                    'description' => 'Optimized controller with caching and performance monitoring',
                    'code' => '<?php

namespace App\\Http\\Controllers;

use App\\Http\\Controllers\\Controller;
use App\\Models\\Project;
use App\\Models\\Service;
use App\\Models\\Partner;
use Illuminate\\Http\\Request;
use Illuminate\\Support\\Facades\\Cache;
use Illuminate\\Support\\Facades\\DB;

class HomeController extends Controller
{
    public function index()
    {
        // ✅ Cache expensive queries for 1 hour
        $data = Cache::remember(\'homepage_data\', 3600, function () {
            return [
                \'featured_projects\' => Project::where(\'is_featured\', true)
                    ->with([\'technologies\', \'gallery\'])
                    ->orderBy(\'sort_order\')
                    ->limit(6)
                    ->get(),
                \'services\' => Service::where(\'is_active\', true)
                    ->orderBy(\'sort_order\')
                    ->get(),
                \'partners\' => Partner::where(\'is_active\', true)
                    ->orderBy(\'sort_order\')
                    ->get(),
                \'stats\' => [
                    \'projects_completed\' => Project::where(\'status\', \'Live\')->count(),
                    \'happy_clients\' => DB::table(\'testimonials\')->count(),
                    \'years_experience\' => 5,
                    \'technologies_used\' => 15
                ]
            ];
        });

        return view(\'home\', $data);
    }

    public function portfolio()
    {
        // ✅ Paginated projects with eager loading
        $projects = Project::with([\'technologies\', \'gallery\'])
            ->published()
            ->orderBy(\'sort_order\')
            ->paginate(12);

        return view(\'portfolio\', compact(\'projects\'));
    }

    public function contact(Request $request)
    {
        $request->validate([
            \'name\' => \'required|string|max:255\',
            \'email\' => \'required|email|max:255\',
            \'subject\' => \'required|string|max:255\',
            \'message\' => \'required|string|max:1000\',
        ]);

        // ✅ Queue email for better performance
        dispatch(new SendContactEmail($request->all()));

        return response()->json([
            \'success\' => true,
            \'message\' => \'Thank you for your message. We will get back to you soon!\'
        ]);
    }
}'
                ],
                [
                    'title' => 'Responsive Service Component',
                    'language' => 'Laravel Blade',
                    'description' => 'Interactive service showcase with Laravel Blade templating',
                    'code' => '{{-- Services Section Blade Template --}}
@extends(\'layouts.app\')

@section(\'content\')
<div class="services-section">
    <div class="container">
        <div class="row">
            <div class="col-12 text-center mb-5">
                <h2 class="section-title">{{ __(\'services.title\') }}</h2>
                <p class="section-subtitle">{{ __(\'services.subtitle\') }}</p>
            </div>
        </div>
        
        <div class="row">
            @foreach($services as $service)
            <div class="col-lg-4 col-md-6 mb-4">
                <div class="service-card" onmouseenter="animateCard(this)" onmouseleave="resetCard(this)">
                    <div class="service-icon">
                        <i class="{{ $service[\'icon\'] }}"></i>
                    </div>
                    <h4 class="service-title">{{ $service[\'title\'] }}</h4>
                    <p class="service-description">{{ $service[\'description\'] }}</p>
                    <ul class="service-features">
                        @foreach($service[\'features\'] as $feature)
                        <li>
                            <i class="fas fa-check"></i>
                            {{ $feature }}
                        </li>
                        @endforeach
                    </ul>
                    <div class="service-cta">
                        <button class="btn btn-primary" onclick="showServiceDetails({{ $service[\'id\'] }})">
                            {{ __(\'services.learn_more\') }}
                        </button>
                    </div>
                </div>
            </div>
            @endforeach
        </div>
    </div>
</div>

<script>
function animateCard(element) {
    element.style.transform = \'translateY(-10px)\';
    element.style.boxShadow = \'0 20px 40px rgba(0,0,0,0.1)\';
}

function resetCard(element) {
    element.style.transform = \'translateY(0)\';
    element.style.boxShadow = \'0 5px 15px rgba(0,0,0,0.08)\';
}

function showServiceDetails(serviceId) {
    // Show service modal or redirect to service details
    window.location.href = `/services/${serviceId}`;
}
</script>

<style>
.service-card {
    background: white;
    border-radius: 15px;
    padding: 2rem;
    text-align: center;
    transition: all 0.3s ease;
    box-shadow: 0 5px 15px rgba(0,0,0,0.08);
    height: 100%;
}

.service-icon {
    font-size: 3rem;
    color: #007bff;
    margin-bottom: 1rem;
}

.service-title {
    font-size: 1.5rem;
    font-weight: 600;
    margin-bottom: 1rem;
    color: #333;
}

.service-description {
    color: #666;
    margin-bottom: 1.5rem;
}

.service-features {
    list-style: none;
    padding: 0;
    margin-bottom: 2rem;
}

.service-features li {
    padding: 0.5rem 0;
    color: #555;
}

.service-features i {
    color: #28a745;
    margin-right: 0.5rem;
}
</style>
@endsection'
                ],
                [
                    'title' => 'Performance Monitoring Middleware',
                    'language' => 'PHP',
                    'description' => 'Middleware for monitoring and optimizing application performance',
                    'code' => '<?php

namespace App\\Http\\Middleware;

use Closure;
use Illuminate\\Http\\Request;
use Illuminate\\Support\\Facades\\Log;
use Illuminate\\Support\\Facades\\DB;

class PerformanceMonitoring
{
    public function handle(Request $request, Closure $next)
    {
        $startTime = microtime(true);
        $startMemory = memory_get_usage();

        // ✅ Log database queries for optimization
        DB::enableQueryLog();

        $response = $next($request);

        $endTime = microtime(true);
        $endMemory = memory_get_usage();

        // ✅ Calculate performance metrics
        $executionTime = ($endTime - $startTime) * 1000; // Convert to milliseconds
        $memoryUsage = ($endMemory - $startMemory) / 1024 / 1024; // Convert to MB
        $queries = DB::getQueryLog();

        // ✅ Log performance data
        Log::info(\'Performance Metrics\', [
            \'url\' => $request->fullUrl(),
            \'method\' => $request->method(),
            \'execution_time_ms\' => round($executionTime, 2),
            \'memory_usage_mb\' => round($memoryUsage, 2),
            \'query_count\' => count($queries),
            \'queries\' => array_map(function($query) {
                return [
                    \'sql\' => $query[\'query\'],
                    \'time\' => $query[\'time\']
                ];
            }, $queries)
        ]);

        // ✅ Add performance headers
        $response->headers->set(\'X-Execution-Time\', round($executionTime, 2) . \'ms\');
        $response->headers->set(\'X-Memory-Usage\', round($memoryUsage, 2) . \'MB\');
        $response->headers->set(\'X-Query-Count\', count($queries));

        // ✅ Alert if performance is poor
        if ($executionTime > 1000) { // More than 1 second
            Log::warning(\'Slow Request Detected\', [
                \'url\' => $request->fullUrl(),
                \'execution_time\' => $executionTime . \'ms\'
            ]);
        }

        return $response;
    }
}'
                ]
            ],
            'is_featured' => true,
            'sort_order' => 3,
            'published_at' => now()->subMonths(8)
        ];

        Project::create($futureAppProject);
    }
}
