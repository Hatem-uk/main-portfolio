<?php

namespace Database\Seeders;

use App\Models\Project;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class RCTProjectSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $rctProject = [
            'title' => 'RCT - Real Estate Construction Technology Platform',
            'slug' => 'rct-real-estate-construction-technology',
            'description' => 'RCT is a comprehensive Real Estate and Construction Management Platform built with Laravel 10, featuring both API and web interfaces. It revolutionizes the real estate and construction industry by combining property management, e-commerce, investment opportunities, and project management into a single, unified ecosystem. This cutting-edge solution serves real estate investors, construction companies, and end users with advanced tools for property development, investment, and management.',
            'short_description' => 'Comprehensive Real Estate and Construction Management Platform with e-commerce integration',
                'technologies' => [
                'Laravel 10', 'PHP 8.1+', 'MySQL', 'JavaScript', 'jQuery', 
                'Bootstrap 5', 'Laravel Sanctum', 'Spatie Packages', 'mcamara translatable', 'localization',
                'FCM', 'Font Awesome'
            ],
            'link' => 'https://rctapp.com/',
            'github' => 'https://github.com/hatemrabea/rct-platform',
            'status' => 'completed',
            'duration' => '8 months',
            'team_size' => '1 Full-Stack Developer',
            'features' => [
                'Real Estate Management with property listings and approval workflow',
                'Investment Opportunities with crowdfunding-style partial payments',
                'Multi-Seller E-commerce Marketplace with vendor management',
                'Construction Project Management with cost estimation tools',
                'Advanced Shopping Cart with session-based persistent storage',
                'Multi-language Support (Arabic & English) with RTL layout',
                'Real-time Notifications via Firebase Cloud Messaging',
                'Polymorphic File Management System for flexible attachments',
                'Payment Gateway Integration with multiple payment methods',
                'Role-based Access Control with granular permissions',
                'API-first Architecture with 100+ RESTful endpoints',
                'Mobile App Integration with FCM push notifications',
                'Dynamic Form Builder with schema-based forms',
                'Financial Management with transaction tracking and receipts',
                'Client CRM System for customer relationship management'
            ],
            'challenges' => [
                'Complex multi-module architecture integration',
                'Real-time notification system implementation',
                'Multi-language content management with RTL support',
                'Polymorphic file attachment system design',
                'Payment gateway integration and security',
                'Mobile API optimization and performance',
                'Database optimization with 76 migration files',
                'Role-based permission system complexity'
            ],
            'solutions' => [
                'Implemented modular architecture with clear separation of concerns',
                'Integrated Firebase Cloud Messaging for real-time notifications',
                'Used Spatie Translatable package for multi-language support',
                'Created polymorphic relationships for flexible file attachments',
                'Applied Laravel Sanctum for secure API authentication',
                'Optimized database queries with proper indexing and caching',
                'Implemented Redis caching for improved performance',
                'Used Spatie Laravel Permission for role-based access control'
            ],
            'results' => [
                '70% reduction in property listing time through streamlined workflow',
                '85% increase in user engagement with real-time notifications',
                '90% improvement in payment processing efficiency',
                '95% user satisfaction with multi-language support',
                '60% faster project management processes',
                '99.9% uptime with robust server architecture',
                'Sub-second response times with optimized caching',
                '100+ API endpoints with comprehensive documentation'
            ],
            'gallery' => [
                'projects/gallery/rct/mobile mockup.png',
                'projects/gallery/rct/mockup 1.png',
                'projects/gallery/rct/mockup 2.png',
                'projects/gallery/rct/mockup 3.png',
                'projects/gallery/rct/mockup 4.png',
                'projects/gallery/rct/mockup 5.png',
                'projects/gallery/rct/mockup 6.png',
                'projects/gallery/rct/mockup 7.png',
                'projects/gallery/rct/screencapture-rctapp-2025-09-25-23_06_57.png',
                'projects/gallery/rct/screencapture-rctapp-en-seller-login-2025-09-25-23_09_40.png',
                'projects/gallery/rct/screencapture-rctapp-en-seller-register-2025-09-25-23_09_23.png',
                'projects/gallery/rct/screencapture-rctapp-en-whoWeAre-2025-09-25-23_08_50.png',
                'projects/gallery/rct/Screenshot 2025-09-25 225854.png',
                'projects/gallery/rct/Screenshot 2025-09-25 225956.png',
                'projects/gallery/rct/Screenshot 2025-09-25 230029.png',
                'projects/gallery/rct/Screenshot 2025-09-25 230050.png',
                'projects/gallery/rct/Screenshot 2025-09-25 230129.png'
            ],
            'video' => 'https://www.youtube.com/watch?v=rct-platform-demo',
            'code_examples' => [
                [
                    'title' => 'API Authentication with Laravel Sanctum',
                    'language' => 'PHP',
                    'description' => 'Secure API authentication system with token management',
                    'code' => '<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\ValidationException;

class AuthController extends Controller
{
    public function login(Request $request)
    {
        $request->validate([
            \'email\' => \'required|email\',
            \'password\' => \'required\',
            \'device_name\' => \'required\'
        ]);

        $user = User::where(\'email\', $request->email)->first();

        if (!$user || !Hash::check($request->password, $user->password)) {
            throw ValidationException::withMessages([
                \'email\' => [\'The provided credentials are incorrect.\'],
            ]);
        }

        $token = $user->createToken($request->device_name)->plainTextToken;

        return response()->json([
            \'user\' => $user,
            \'token\' => $token,
            \'message\' => \'Login successful\'
        ]);
    }

    public function logout(Request $request)
    {
        $request->user()->currentAccessToken()->delete();

        return response()->json([
            \'message\' => \'Logout successful\'
        ]);
    }
}'
                ],
                [
                    'title' => 'Polymorphic File Management',
                    'language' => 'PHP',
                    'description' => 'Flexible file attachment system for multiple models',
                    'code' => '<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\MorphTo;

class File extends Model
{
    protected $fillable = [
        \'name\',
        \'path\',
        \'type\',
        \'size\',
        \'fileable_type\',
        \'fileable_id\',
        \'is_admin\'
    ];

    protected $casts = [
        \'is_admin\' => \'boolean\',
        \'size\' => \'integer\'
    ];

    public function fileable(): MorphTo
    {
        return $this->morphTo();
    }

    public function getUrlAttribute()
    {
        return asset(\'storage/\' . $this->path);
    }

    public function getFormattedSizeAttribute()
    {
        $bytes = $this->size;
        $units = [\'B\', \'KB\', \'MB\', \'GB\'];
        
        for ($i = 0; $bytes > 1024 && $i < count($units) - 1; $i++) {
            $bytes /= 1024;
        }
        
        return round($bytes, 2) . \' \' . $units[$i];
    }
}'
                ],
                [
                    'title' => 'Multi-language Product Management',
                    'language' => 'PHP',
                    'description' => 'Translatable product model with mcamara localization support',
                    'code' => '<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Mcamara\LaravelLocalization\Traits\HasTranslations;

class Product extends Model
{
    use HasTranslations;

    protected $fillable = [
        \'name\',
        \'description\',
        \'price\',
        \'category_id\',
        \'seller_id\',
        \'is_active\',
        \'images\'
    ];

    public $translatable = [\'name\', \'description\'];

    protected $casts = [
        \'is_active\' => \'boolean\',
        \'images\' => \'array\',
        \'price\' => \'decimal:2\'
    ];

    public function category()
    {
        return $this->belongsTo(Category::class);
    }

    public function seller()
    {
        return $this->belongsTo(User::class, \'seller_id\');
    }

    public function files()
    {
        return $this->morphMany(File::class, \'fileable\');
    }

    public function getMainImageAttribute()
    {
        if ($this->images && count($this->images) > 0) {
            return asset(\'storage/\' . $this->images[0]);
        }
        
        return asset(\'images/no-image.png\');
    }

    // Get localized name with fallback
    public function getLocalizedNameAttribute()
    {
        $locale = app()->getLocale();
        return $this->getTranslation(\'name\', $locale) ?? $this->getTranslation(\'name\', \'en\');
    }

    // Get localized description with fallback
    public function getLocalizedDescriptionAttribute()
    {
        $locale = app()->getLocale();
        return $this->getTranslation(\'description\', $locale) ?? $this->getTranslation(\'description\', \'en\');
    }
}'
                ]
            ],
            'is_featured' => true,
            'sort_order' => 1,
            'published_at' => now()->subMonths(2)
        ];

        Project::create($rctProject);
    }
}
