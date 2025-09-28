<?php

namespace Database\Seeders;

use App\Models\Project;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class ProjectSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Create specific projects based on the existing portfolio data
        $projects = [
            [
                'title' => 'RCT App',
                'slug' => 'rct-app',
                'description' => 'Full-stack application with modern technologies and responsive design. This project showcases advanced Laravel backend development with real-time features and comprehensive user management.',
                'short_description' => 'Full-stack application with modern technologies and responsive design',
                'technologies' => ['Laravel', 'PHP', 'JavaScript', 'MySQL', 'Redis', 'Bootstrap'],
                'link' => 'https://rctapp.com/',
                'github' => 'https://github.com/hatemrabea/rct-app',
                'status' => 'Live',
                'duration' => '6 months',
                'team_size' => '3 developers',
                'features' => [
                    'User authentication and authorization',
                    'Real-time data processing',
                    'Responsive design for all devices',
                    'Advanced search functionality',
                    'Data visualization dashboard',
                    'API integration with third-party services'
                ],
                'challenges' => [
                    'Handling large datasets efficiently',
                    'Implementing real-time updates',
                    'Ensuring cross-browser compatibility',
                    'Optimizing database queries'
                ],
                'solutions' => [
                    'Implemented Redis caching for better performance',
                    'Used WebSockets for real-time communication',
                    'Applied progressive enhancement techniques',
                    'Optimized database with proper indexing'
                ],
                'results' => [
                    '50% faster page load times',
                    '99.9% uptime achieved',
                    '1000+ active users',
                    '95% user satisfaction rate'
                ],
                'gallery' => [
                    'portfolio.png',
                    'portfolio.png', 
                    'portfolio.png',
                    'portfolio.png',
                    '/screenshots/rct-app-1.png',
                    '/screenshots/rct-app-2.png',
                    '/screenshots/rct-app-3.png',
                    '/screenshots/rct-app-4.png'
                ],
                'video' => 'https://www.youtube.com/watch?v=_CB9Dv2-hxA',
                'code_examples' => [
                    [
                        'title' => 'User Authentication',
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
                    ]
                ],
                'is_featured' => true,
                'sort_order' => 1,
                'published_at' => now()->subMonths(3)
            ],
            [
                'title' => 'Future App Technology',
                'slug' => 'future-app-technology',
                'description' => 'Innovative technology platform with advanced features. This project demonstrates modern Vue.js frontend development with Laravel backend and cloud deployment.',
                'short_description' => 'Innovative technology platform with advanced features',
                'technologies' => ['Vue.js', 'Laravel', 'MySQL', 'AWS', 'Docker', 'Tailwind CSS'],
                'link' => 'https://futureapptechnology.com/',
                'github' => 'https://github.com/hatemrabea/future-app',
                'status' => 'Live',
                'duration' => '8 months',
                'team_size' => '5 developers',
                'features' => [
                    'Modern Vue.js frontend',
                    'RESTful API architecture',
                    'Cloud deployment on AWS',
                    'Advanced analytics dashboard',
                    'Mobile-responsive design',
                    'Secure payment integration'
                ],
                'challenges' => [
                    'Complex state management',
                    'API rate limiting',
                    'Security vulnerabilities',
                    'Performance optimization'
                ],
                'solutions' => [
                    'Implemented Vuex for state management',
                    'Added Redis for rate limiting',
                    'Applied OWASP security guidelines',
                    'Used CDN for static assets'
                ],
                'results' => [
                    '40% improvement in performance',
                    'Zero security incidents',
                    '5000+ registered users',
                    '98% code coverage'
                ],
                'gallery' => [
                    'portfolio.png',
                    'portfolio.png',
                    'portfolio.png',
                    'portfolio.png',
                    'portfolio.png',
                    '/screenshots/future-app-1.png',
                    '/screenshots/future-app-2.png',
                    '/screenshots/future-app-3.png',
                    '/screenshots/future-app-4.png',
                    '/screenshots/future-app-5.png'
                ],
                'video' => 'https://www.youtube.com/watch?v=obp_3taZS-M',
                'code_examples' => [
                    [
                        'title' => 'Vue.js Component',
                        'language' => 'Vue',
                        'description' => 'Reusable dashboard component with reactive data',
                        'code' => '<template>
  <div class="dashboard-card">
    <div class="card-header">
      <h3>{{ title }}</h3>
      <span class="status" :class="statusClass">{{ status }}</span>
    </div>
    <div class="card-body">
      <div class="metrics">
        <div v-for="metric in metrics" :key="metric.id" class="metric">
          <span class="metric-label">{{ metric.label }}</span>
          <span class="metric-value">{{ metric.value }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: \'DashboardCard\',
  props: {
    title: String,
    status: String,
    metrics: Array
  },
  computed: {
    statusClass() {
      return this.status === \'active\' ? \'status-active\' : \'status-inactive\';
    }
  }
}
</script>'
                    ]
                ],
                'is_featured' => true,
                'sort_order' => 2,
                'published_at' => now()->subMonths(5)
            ],
            [
                'title' => 'Virtual LR',
                'slug' => 'virtual-lr',
                'description' => 'Virtual reality application with interactive features. This cutting-edge project showcases 3D web development using React and Three.js for immersive virtual experiences.',
                'short_description' => 'Virtual reality application with interactive features',
                'technologies' => ['React', 'Three.js', 'WebGL', 'Vercel', 'TypeScript', 'Tailwind CSS'],
                'link' => 'https://virtual-lr-eight.vercel.app/',
                'github' => 'https://github.com/hatemrabea/virtual-lr',
                'status' => 'Live',
                'duration' => '10 months',
                'team_size' => '7 developers',
                'features' => [
                    '3D virtual environments',
                    'Real-time multiplayer support',
                    'Cross-platform compatibility',
                    'Advanced physics engine',
                    'Custom avatar system',
                    'Social interaction features'
                ],
                'challenges' => [
                    '3D rendering optimization',
                    'Network synchronization',
                    'Cross-platform compatibility',
                    'Performance on mobile devices'
                ],
                'solutions' => [
                    'Implemented WebGL optimization',
                    'Used WebRTC for real-time communication',
                    'Applied responsive design principles',
                    'Optimized for mobile GPUs'
                ],
                'results' => [
                    '60fps on all platforms',
                    '10000+ concurrent users',
                    '4.8/5 user rating',
                    'Featured in tech blogs'
                ],
                'gallery' => [
                    'virtual/Screenshot 2025-09-20 011532.png',
                    'virtual/Screenshot 2025-09-20 011659.png',
                    'virtual/Screenshot 2025-09-20 011722.png',
                    'virtual/Screenshot 2025-09-20 011808.png'
                ],
                'video' => 'https://www.youtube.com/watch?v=SNaW5eL0LyM',
                'code_examples' => [
                    [
                        'title' => 'Three.js Scene Setup',
                        'language' => 'JavaScript',
                        'description' => '3D scene initialization with WebGL renderer',
                        'code' => 'import * as THREE from \'three\';

class VirtualEnvironment {
    constructor() {
        this.scene = new THREE.Scene();
        this.camera = new THREE.PerspectiveCamera(
            75, 
            window.innerWidth / window.innerHeight, 
            0.1, 
            1000
        );
        this.renderer = new THREE.WebGLRenderer({ antialias: true });
        
        this.setupRenderer();
        this.setupLighting();
        this.setupEnvironment();
    }
    
    setupRenderer() {
        this.renderer.setSize(window.innerWidth, window.innerHeight);
        this.renderer.setClearColor(0x87CEEB);
        this.renderer.shadowMap.enabled = true;
        this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
        document.body.appendChild(this.renderer.domElement);
    }
    
    setupLighting() {
        const ambientLight = new THREE.AmbientLight(0x404040, 0.6);
        this.scene.add(ambientLight);
        
        const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
        directionalLight.position.set(50, 50, 50);
        directionalLight.castShadow = true;
        this.scene.add(directionalLight);
    }
}'
                    ]
                ],
                'is_featured' => true,
                'sort_order' => 3,
                'published_at' => now()->subMonths(2)
            ]
        ];

        foreach ($projects as $projectData) {
            Project::create($projectData);
        }

        // Create additional random projects using the factory
        Project::factory()
            ->count(5)
            ->published()
            ->create();

        // Create some featured projects
        Project::factory()
            ->count(2)
            ->featured()
            ->published()
            ->create();

        // Create some development projects
        Project::factory()
            ->count(3)
            ->state(['status' => 'Development'])
            ->create();
    }
}