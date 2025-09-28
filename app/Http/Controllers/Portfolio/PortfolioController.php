<?php

namespace App\Http\Controllers\Portfolio;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Facades\Validator;
use App\Models\Testimonial;
use App\Models\Project;
use Inertia\Inertia;

class PortfolioController extends Controller
{
    /**
     * Format code examples from array of strings to array of objects
     */
    private function formatCodeExamples($codeExamples)
    {
        if (!is_array($codeExamples)) {
            return [];
        }

        return array_map(function($example, $index) {
            if (is_string($example)) {
                return [
                    'title' => "Code Example " . ($index + 1),
                    'language' => 'Code',
                    'code' => $example,
                    'description' => 'Code snippet from the project'
                ];
            }
            return $example;
        }, $codeExamples, array_keys($codeExamples));
    }
    /**
     * Send contact form email
     */
    public function sendContact(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'name' => 'required|string|max:255',
            'email' => 'required|email|max:255',
            'message' => 'required|string|max:1000',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'errors' => $validator->errors()
            ], 422);
        }

        try {
            // Here you would typically send an email
            // For now, we'll just return a success response
            // Mail::to('xavio1115@gmail.com')->send(new ContactFormMail($request->all()));

            return response()->json([
                'success' => true,
                'message' => 'Thank you for your message! I\'ll get back to you soon.'
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Sorry, there was an error sending your message. Please try again.'
            ], 500);
        }
    }

    /**
     * Get portfolio data including testimonials from database
     */
    public function getPortfolioData()
    {
        // Get testimonials from database
        $testimonials = Testimonial::orderBy('created_at', 'desc')->get();
        
        return response()->json([
            'testimonials' => $testimonials,
            'skills' => [
                ['name' => 'React', 'icon' => '⚛️'],
                ['name' => 'TypeScript', 'icon' => '🔷'],
                ['name' => 'Node.js', 'icon' => '🟢'],
                ['name' => 'Python', 'icon' => '🐍'],
                ['name' => 'Laravel', 'icon' => '🔴'],
                ['name' => 'Vue.js', 'icon' => '💚'],
                ['name' => 'Angular', 'icon' => '🔺'],
                ['name' => 'AWS', 'icon' => '☁️'],
                ['name' => 'Docker', 'icon' => '🐳'],
                ['name' => 'Kubernetes', 'icon' => '⚙️'],
            ],
            'projects' => [
                [
                    'title' => 'E-Commerce Platform',
                    'description' => 'Full-stack e-commerce solution with React, Node.js, and PostgreSQL',
                    'technologies' => ['React', 'Node.js', 'PostgreSQL', 'Stripe'],
                    'link' => '#',
                    'github' => '#'
                ],
                [
                    'title' => 'Real-time Chat App',
                    'description' => 'Scalable chat application with WebSocket and Redis',
                    'technologies' => ['Vue.js', 'Socket.io', 'Redis', 'MongoDB'],
                    'link' => '#',
                    'github' => '#'
                ],
                [
                    'title' => 'AI-Powered Analytics',
                    'description' => 'Machine learning platform for business intelligence',
                    'technologies' => ['Python', 'TensorFlow', 'FastAPI', 'AWS'],
                    'link' => '#',
                    'github' => '#'
                ]
            ],
            'certifications' => [
                ['name' => 'AWS Solutions Architect', 'issuer' => 'Amazon Web Services', 'year' => '2023'],
                ['name' => 'Google Cloud Professional', 'issuer' => 'Google Cloud', 'year' => '2023'],
                ['name' => 'Certified Kubernetes Administrator', 'issuer' => 'CNCF', 'year' => '2022'],
                ['name' => 'React Developer Certification', 'issuer' => 'Meta', 'year' => '2022']
            ],
            'achievements' => [
                ['title' => 'Led team of 15 developers', 'description' => 'Successfully delivered 20+ projects on time'],
                ['title' => 'Reduced system latency by 60%', 'description' => 'Optimized database queries and caching strategies'],
                ['title' => 'Mentored 50+ junior developers', 'description' => 'Helped team members grow their technical skills'],
                ['title' => 'Open source contributor', 'description' => '500+ contributions to popular repositories']
            ],
            'reviews' => [
                [
                    'name' => 'Sarah Johnson',
                    'role' => 'CTO, TechCorp',
                    'content' => 'Exceptional developer with deep technical expertise and excellent communication skills.',
                    'rating' => 5,
                    'avatar' => '👩‍💼'
                ],
                [
                    'name' => 'Michael Chen',
                    'role' => 'Product Manager, StartupXYZ',
                    'content' => 'Delivered complex features ahead of schedule while maintaining high code quality.',
                    'rating' => 5,
                    'avatar' => '👨‍💻'
                ],
                [
                    'name' => 'Emily Rodriguez',
                    'role' => 'Engineering Director, BigTech',
                    'content' => 'Outstanding problem-solving abilities and leadership in technical architecture decisions.',
                    'rating' => 5,
                    'avatar' => '👩‍🔬'
                ],
                [
                    'name' => 'David Kim',
                    'role' => 'Founder, InnovateLab',
                    'content' => 'Transformed our development process and significantly improved team productivity.',
                    'rating' => 5,
                    'avatar' => '👨‍🚀'
                ]
            ]
        ]);
    }

    /**
     * Get all projects for React portfolio
     */
    public function getProjects()
    {
        try {
            $projects = Project::published()
                ->ordered()
                ->get()
                ->map(function($project) {
                    $gallery = is_array($project->gallery) ? $project->gallery : [];
                    $galleryUrls = array_map(function($path) {
                        return $path ? asset('storage/' . $path) : '/portfolio.png';
                    }, $gallery);

                    return [
                        'id' => $project->id,
                        'title' => $project->title,
                        'slug' => $project->slug,
                        'description' => $project->description,
                        'short_description' => $project->short_description,
                        'additional_details' => $project->additional_details,
                        'image' => $project->image ? asset('storage/' . $project->image) : '/portfolio.png',
                        'gallery' => $galleryUrls,
                        'technologies' => is_array($project->technologies) ? $project->technologies : [],
                        'link' => $project->link,
                        'github' => $project->github,
                        'status' => $project->status,
                        'duration' => $project->duration,
                        'team_size' => $project->team_size,
                        'features' => is_array($project->features) ? $project->features : [],
                        'challenges' => is_array($project->challenges) ? $project->challenges : [],
                        'solutions' => is_array($project->solutions) ? $project->solutions : [],
                        'results' => is_array($project->results) ? $project->results : [],
                        'video' => $project->video,
                        'code_examples' => $this->formatCodeExamples($project->code_examples),
                        'is_featured' => $project->is_featured,
                        'sort_order' => $project->sort_order,
                        'published_at' => $project->published_at
                    ];
                });

            return response()->json([
                'success' => true,
                'data' => $projects
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Error fetching projects',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Get featured projects for React portfolio
     */
    public function getFeaturedProjects()
    {
        try {
            $projects = Project::featured()
                ->published()
                ->ordered()
                ->get()
                ->map(function($project) {
                    $gallery = is_array($project->gallery) ? $project->gallery : [];
                    $galleryUrls = array_map(function($path) {
                        return $path ? asset('storage/' . $path) : '/portfolio.png';
                    }, $gallery);

                    return [
                        'id' => $project->id,
                        'title' => $project->title,
                        'slug' => $project->slug,
                        'description' => $project->description,
                        'short_description' => $project->short_description,
                        'additional_details' => $project->additional_details,
                        'image' => $project->image ? asset('storage/' . $project->image) : '/portfolio.png',
                        'gallery' => $galleryUrls,
                        'technologies' => is_array($project->technologies) ? $project->technologies : [],
                        'link' => $project->link,
                        'github' => $project->github,
                        'status' => $project->status,
                        'duration' => $project->duration,
                        'team_size' => $project->team_size,
                        'features' => is_array($project->features) ? $project->features : [],
                        'challenges' => is_array($project->challenges) ? $project->challenges : [],
                        'solutions' => is_array($project->solutions) ? $project->solutions : [],
                        'results' => is_array($project->results) ? $project->results : [],
                        'video' => $project->video,
                        'code_examples' => $this->formatCodeExamples($project->code_examples),
                        'is_featured' => $project->is_featured,
                        'sort_order' => $project->sort_order,
                        'published_at' => $project->published_at
                    ];
                });

            return response()->json([
                'success' => true,
                'data' => $projects
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Error fetching featured projects',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    
  

    /**
     * Get projects by technology for React portfolio
     */
    public function getProjectsByTechnology($technology)
    {
        try {
            $projects = Project::published()
                ->whereJsonContains('technologies', $technology)
                ->ordered()
                ->get()
                ->map(function($project) {
                    $gallery = is_array($project->gallery) ? $project->gallery : [];
                    $galleryUrls = array_map(function($path) {
                        return $path ? asset('storage/' . $path) : '/portfolio.png';
                    }, $gallery);

                    return [
                        'id' => $project->id,
                        'title' => $project->title,
                        'slug' => $project->slug,
                        'description' => $project->description,
                        'short_description' => $project->short_description,
                        'additional_details' => $project->additional_details,
                        'image' => $project->image ? asset('storage/' . $project->image) : '/portfolio.png',
                        'gallery' => $galleryUrls,
                        'technologies' => is_array($project->technologies) ? $project->technologies : [],
                        'link' => $project->link,
                        'github' => $project->github,
                        'status' => $project->status,
                        'duration' => $project->duration,
                        'team_size' => $project->team_size,
                        'features' => is_array($project->features) ? $project->features : [],
                        'challenges' => is_array($project->challenges) ? $project->challenges : [],
                        'solutions' => is_array($project->solutions) ? $project->solutions : [],
                        'results' => is_array($project->results) ? $project->results : [],
                        'video' => $project->video,
                        'code_examples' => $this->formatCodeExamples($project->code_examples),
                        'is_featured' => $project->is_featured,
                        'sort_order' => $project->sort_order,
                        'published_at' => $project->published_at
                    ];
                });

            return response()->json([
                'success' => true,
                'data' => $projects,
                'technology' => $technology
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Error fetching projects by technology',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Get all technologies used across projects
     */
    public function getTechnologies()
    {
        try {
            $technologies = Project::published()
                ->pluck('technologies')
                ->flatten()
                ->unique()
                ->sort()
                ->values();

            return response()->json([
                'success' => true,
                'data' => $technologies
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Error fetching technologies',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Show project detail page
     */
    public function showProject($slug)
    {
        try {
            $project = Project::where('slug', $slug)->published()->first();

            if (!$project) {
                abort(404);
            }

            // Transform project data to match ProjectDetail component expectations
            $gallery = is_array($project->gallery) ? $project->gallery : [];
            $galleryUrls = array_map(function($path) {
                return $path ? asset('storage/' . $path) : '/portfolio.png';
            }, $gallery);

            $projectData = [
                'title' => $project->title,
                'description' => $project->description,
                'short_description' => $project->short_description,
                'additional_details' => $project->additional_details,
                'image' => $project->image ? asset('storage/' . $project->image) : '/portfolio.png',
                'technologies' => is_array($project->technologies) ? $project->technologies : [],
                'link' => $project->link,
                'github' => $project->github,
                'status' => $project->status,
                'duration' => $project->duration,
                'team' => $project->team_size,
                'features' => is_array($project->features) ? $project->features : [],
                'challenges' => is_array($project->challenges) ? $project->challenges : [],
                'solutions' => is_array($project->solutions) ? $project->solutions : [],
                'results' => is_array($project->results) ? $project->results : [],
                'gallery' => $galleryUrls,
                'video' => $project->video,
                'screenshots' => $galleryUrls,
                'codeExamples' => $this->formatCodeExamples($project->code_examples),
                'is_featured' => $project->is_featured,
                'sort_order' => $project->sort_order,
                'published_at' => $project->published_at
            ];

            return Inertia::render('ProjectDetail', [
                'project' => $projectData
            ]);
        } catch (\Exception $e) {
            abort(404);
        }
    }
}
