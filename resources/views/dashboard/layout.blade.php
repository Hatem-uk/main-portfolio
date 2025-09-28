<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>@yield('title', 'لوحة التحكم') - Portfolio Dashboard</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <script>
        tailwind.config = {
            theme: {
                extend: {
                    colors: {
                        primary: {
                            50: '#eff6ff',
                            100: '#dbeafe',
                            200: '#bfdbfe',
                            300: '#93c5fd',
                            400: '#60a5fa',
                            500: '#3b82f6',
                            600: '#2563eb',
                            700: '#1d4ed8',
                            800: '#1e40af',
                            900: '#1e3a8a',
                        },
                        success: {
                            50: '#f0fdf4',
                            100: '#dcfce7',
                            200: '#bbf7d0',
                            300: '#86efac',
                            400: '#4ade80',
                            500: '#22c55e',
                            600: '#16a34a',
                            700: '#15803d',
                            800: '#166534',
                            900: '#14532d',
                        },
                        warning: {
                            50: '#fffbeb',
                            100: '#fef3c7',
                            200: '#fde68a',
                            300: '#fcd34d',
                            400: '#fbbf24',
                            500: '#f59e0b',
                            600: '#d97706',
                            700: '#b45309',
                            800: '#92400e',
                            900: '#78350f',
                        },
                        danger: {
                            50: '#fef2f2',
                            100: '#fee2e2',
                            200: '#fecaca',
                            300: '#fca5a5',
                            400: '#f87171',
                            500: '#ef4444',
                            600: '#dc2626',
                            700: '#b91c1c',
                            800: '#991b1b',
                            900: '#7f1d1d',
                        }
                    },
                    animation: {
                        'fade-in': 'fadeIn 0.6s ease-out',
                        'slide-in': 'slideIn 0.4s ease-out',
                        'bounce-in': 'bounceIn 0.8s ease-out',
                        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
                        'float': 'float 6s ease-in-out infinite',
                        'glow': 'glow 2s ease-in-out infinite alternate',
                        'shimmer': 'shimmer 2s linear infinite',
                        'wiggle': 'wiggle 1s ease-in-out infinite',
                        'zoom-in': 'zoomIn 0.3s ease-out',
                        'slide-up': 'slideUp 0.5s ease-out',
                        'rotate-slow': 'rotate 20s linear infinite',
                    },
                    keyframes: {
                        fadeIn: {
                            '0%': { opacity: '0', transform: 'translateY(20px)' },
                            '100%': { opacity: '1', transform: 'translateY(0)' }
                        },
                        slideIn: {
                            '0%': { opacity: '0', transform: 'translateX(-30px)' },
                            '100%': { opacity: '1', transform: 'translateX(0)' }
                        },
                        bounceIn: {
                            '0%': { opacity: '0', transform: 'scale(0.3)' },
                            '50%': { opacity: '1', transform: 'scale(1.05)' },
                            '70%': { transform: 'scale(0.9)' },
                            '100%': { opacity: '1', transform: 'scale(1)' }
                        },
                        float: {
                            '0%, 100%': { transform: 'translateY(0px)' },
                            '50%': { transform: 'translateY(-10px)' }
                        },
                        glow: {
                            '0%': { boxShadow: '0 0 5px rgba(59, 130, 246, 0.5)' },
                            '100%': { boxShadow: '0 0 20px rgba(59, 130, 246, 0.8)' }
                        },
                        shimmer: {
                            '0%': { transform: 'translateX(-100%)' },
                            '100%': { transform: 'translateX(100%)' }
                        },
                        wiggle: {
                            '0%, 100%': { transform: 'rotate(-3deg)' },
                            '50%': { transform: 'rotate(3deg)' }
                        },
                        zoomIn: {
                            '0%': { opacity: '0', transform: 'scale(0.9)' },
                            '100%': { opacity: '1', transform: 'scale(1)' }
                        },
                        slideUp: {
                            '0%': { opacity: '0', transform: 'translateY(30px)' },
                            '100%': { opacity: '1', transform: 'translateY(0)' }
                        },
                        rotate: {
                            '0%': { transform: 'rotate(0deg)' },
                            '100%': { transform: 'rotate(360deg)' }
                        }
                    },
                    backdropBlur: {
                        xs: '2px',
                    },
                    boxShadow: {
                        'glow': '0 0 20px rgba(59, 130, 246, 0.3)',
                        'glow-lg': '0 0 30px rgba(59, 130, 246, 0.4)',
                        'inner-glow': 'inset 0 0 20px rgba(59, 130, 246, 0.1)',
                    }
                }
            }
        }
    </script>
    <link href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css" rel="stylesheet">
    <link href="https://fonts.googleapis.com/css2?family=Cairo:wght@300;400;500;600;700&display=swap" rel="stylesheet">
    <style>
        body { 
            font-family: 'Cairo', sans-serif; 
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            min-height: 100vh;
        }
        .glass-effect {
            background: rgba(255, 255, 255, 0.25);
            backdrop-filter: blur(20px);
            border: 1px solid rgba(255, 255, 255, 0.18);
            box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
        }
        .gradient-bg {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        }
        .hover-lift {
            transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
        }
        .hover-lift:hover {
            transform: translateY(-8px) scale(1.02);
            box-shadow: 0 20px 40px rgba(0, 0, 0, 0.15);
        }
        .sidebar-gradient {
            background: linear-gradient(180deg, #1e3a8a 0%, #1e40af 50%, #2563eb 100%);
            position: relative;
        }
        .sidebar-gradient::before {
            content: '';
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: linear-gradient(45deg, rgba(255,255,255,0.1) 0%, transparent 50%, rgba(255,255,255,0.05) 100%);
            pointer-events: none;
        }
        .notification-slide {
            animation: slideIn 0.4s ease-out;
        }
        .card-glow {
            box-shadow: 0 0 20px rgba(59, 130, 246, 0.1);
            transition: all 0.3s ease;
        }
        .card-glow:hover {
            box-shadow: 0 0 30px rgba(59, 130, 246, 0.2);
        }
        .shimmer-effect {
            position: relative;
            overflow: hidden;
        }
        .shimmer-effect::before {
            content: '';
            position: absolute;
            top: 0;
            left: -100%;
            width: 100%;
            height: 100%;
            background: linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent);
            animation: shimmer 2s infinite;
        }
        .floating-element {
            animation: float 6s ease-in-out infinite;
        }
        .glow-on-hover {
            transition: all 0.3s ease;
        }
        .glow-on-hover:hover {
            box-shadow: 0 0 20px rgba(59, 130, 246, 0.4);
            transform: scale(1.05);
        }
        .magnetic-effect {
            transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }
        .magnetic-effect:hover {
            transform: translateY(-2px);
        }
        .glass-card {
            background: rgba(255, 255, 255, 0.1);
            backdrop-filter: blur(10px);
            border: 1px solid rgba(255, 255, 255, 0.2);
            box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
        }
        .gradient-text {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-clip: text;
        }
        .neon-border {
            border: 2px solid transparent;
            background: linear-gradient(white, white) padding-box,
                        linear-gradient(45deg, #667eea, #764ba2) border-box;
        }
        .pulse-ring {
            animation: pulse-ring 2s cubic-bezier(0.455, 0.03, 0.515, 0.955) infinite;
        }
        @keyframes pulse-ring {
            0% {
                transform: scale(0.33);
            }
            40%, 50% {
                opacity: 1;
            }
            100% {
                opacity: 0;
                transform: scale(1.2);
            }
        }
        .morphing-blob {
            border-radius: 60% 40% 30% 70% / 60% 30% 70% 40%;
            animation: morphing 8s ease-in-out infinite;
        }
        @keyframes morphing {
            0%, 100% {
                border-radius: 60% 40% 30% 70% / 60% 30% 70% 40%;
            }
            50% {
                border-radius: 30% 60% 70% 40% / 50% 60% 30% 60%;
            }
        }
    </style>
    @stack('styles')
</head>
<body class="bg-gray-50">
    <div class="flex h-screen bg-gradient-to-br from-gray-50 to-gray-100">
        <!-- Sidebar -->
        <div class="w-64 sidebar-gradient shadow-2xl relative overflow-hidden">
            <!-- Animated Background -->
            <div class="absolute inset-0 opacity-20">
                <div class="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-white/10 to-transparent"></div>
                <div class="absolute top-1/4 left-1/4 w-32 h-32 bg-white/5 rounded-full blur-xl floating-element"></div>
                <div class="absolute bottom-1/4 right-1/4 w-24 h-24 bg-white/5 rounded-full blur-lg floating-element" style="animation-delay: -2s;"></div>
            </div>
            
            <!-- Floating Particles -->
            <div class="absolute inset-0 overflow-hidden">
                <div class="absolute top-10 left-8 w-2 h-2 bg-white/30 rounded-full floating-element"></div>
                <div class="absolute top-32 right-12 w-1 h-1 bg-white/40 rounded-full floating-element" style="animation-delay: -1s;"></div>
                <div class="absolute bottom-20 left-16 w-1.5 h-1.5 bg-white/25 rounded-full floating-element" style="animation-delay: -3s;"></div>
            </div>
            
            <!-- Logo Section -->
            <div class="relative p-6 border-b border-white/20">
                <div class="flex items-center space-x-3">
                    <div class="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center glow-on-hover shimmer-effect">
                        <i class="fas fa-tachometer-alt text-white text-xl"></i>
                    </div>
                    <div>
                        <h1 class="text-xl font-bold text-white gradient-text">لوحة التحكم</h1>
                        <p class="text-sm text-white/80">إدارة المحتوى المتقدم</p>
                    </div>
                </div>
            </div>
            
            <nav class="relative mt-6">
                <div class="px-6 mb-4">
                    <h3 class="text-xs font-semibold text-white/60 uppercase tracking-wider">إدارة المحتوى</h3>
                </div>
                
                <ul class="space-y-1 px-3">
                    <!-- Dashboard Home -->
                    <li>
                        <a href="{{ route('admin.dashboard') }}" 
                           class="flex items-center px-4 py-4 text-sm font-medium rounded-xl transition-all duration-300 magnetic-effect {{ request()->routeIs('admin.dashboard') ? 'bg-white/25 text-white shadow-glow backdrop-blur-sm' : 'text-white/80 hover:bg-white/15 hover:text-white hover:shadow-lg' }}">
                            <div class="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center mr-3 glow-on-hover">
                                <i class="fas fa-home text-sm"></i>
                            </div>
                            الرئيسية
                            @if(request()->routeIs('admin.dashboard'))
                                <div class="mr-auto w-2 h-2 bg-white rounded-full pulse-ring"></div>
                            @endif
                        </a>
                    </li>
                    
                    <!-- Projects -->
                    <li>
                        <a href="{{ route('admin.projects.index') }}" 
                           class="flex items-center px-4 py-4 text-sm font-medium rounded-xl transition-all duration-300 magnetic-effect {{ request()->routeIs('admin.projects.*') ? 'bg-white/25 text-white shadow-glow backdrop-blur-sm' : 'text-white/80 hover:bg-white/15 hover:text-white hover:shadow-lg' }}">
                            <div class="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center mr-3 glow-on-hover">
                                <i class="fas fa-folder text-sm"></i>
                            </div>
                            المشاريع
                            @if(request()->routeIs('admin.projects.*'))
                                <div class="mr-auto w-2 h-2 bg-white rounded-full pulse-ring"></div>
                            @endif
                        </a>
                    </li>
                    
                    <!-- Testimonials -->
                    <li>
                        <a href="{{ route('admin.testimonials.index') }}" 
                           class="flex items-center px-4 py-4 text-sm font-medium rounded-xl transition-all duration-300 magnetic-effect {{ request()->routeIs('admin.testimonials.*') ? 'bg-white/25 text-white shadow-glow backdrop-blur-sm' : 'text-white/80 hover:bg-white/15 hover:text-white hover:shadow-lg' }}">
                            <div class="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center mr-3 glow-on-hover">
                                <i class="fas fa-quote-left text-sm"></i>
                            </div>
                            الشهادات
                            @if(request()->routeIs('admin.testimonials.*'))
                                <div class="mr-auto w-2 h-2 bg-white rounded-full pulse-ring"></div>
                            @endif
                        </a>
                    </li>
                    
                    <!-- Contacts -->
                    <li>
                        <a href="{{ route('admin.contacts.index') }}" 
                           class="flex items-center px-4 py-4 text-sm font-medium rounded-xl transition-all duration-300 magnetic-effect {{ request()->routeIs('admin.contacts.*') ? 'bg-white/25 text-white shadow-glow backdrop-blur-sm' : 'text-white/80 hover:bg-white/15 hover:text-white hover:shadow-lg' }}">
                            <div class="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center mr-3 glow-on-hover">
                                <i class="fas fa-envelope text-sm"></i>
                            </div>
                            الرسائل
                            @if(request()->routeIs('admin.contacts.*'))
                                <div class="mr-auto w-2 h-2 bg-white rounded-full pulse-ring"></div>
                            @endif
                        </a>
                    </li>
                </ul>
                
                <div class="mt-8 px-6 mb-4">
                    <h3 class="text-xs font-semibold text-white/60 uppercase tracking-wider">إعدادات</h3>
                </div>
                
                <ul class="space-y-1 px-3">
                    <li>
                        <a href="{{ route('home') }}" 
                           class="flex items-center px-4 py-4 text-sm font-medium rounded-xl text-white/80 hover:bg-white/15 hover:text-white transition-all duration-300 magnetic-effect">
                            <div class="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center mr-3 glow-on-hover">
                                <i class="fas fa-external-link-alt text-sm"></i>
                            </div>
                            عرض الموقع
                        </a>
                    </li>
                    
                    <li>
                        <form method="POST" action="{{ route('logout') }}" class="w-full">
                            @csrf
                            <button type="submit" 
                                    class="flex items-center w-full px-4 py-4 text-sm font-medium rounded-xl text-white/80 hover:bg-white/15 hover:text-white transition-all duration-300 magnetic-effect">
                                <div class="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center mr-3 glow-on-hover">
                                    <i class="fas fa-sign-out-alt text-sm"></i>
                                </div>
                                تسجيل الخروج
                            </button>
                        </form>
                    </li>
                </ul>
            </nav>
        </div>

        <!-- Main Content -->
        <div class="flex-1 flex flex-col overflow-hidden">
            <!-- Header -->
            <header class="bg-white/90 backdrop-blur-xl shadow-2xl border-b border-gray-200/50 relative overflow-hidden">
                <!-- Animated Background -->
                <div class="absolute inset-0 opacity-5">
                    <div class="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-primary-500 to-purple-500"></div>
                </div>
                
                <div class="relative px-6 py-6">
                    <div class="flex items-center justify-between">
                        <div class="animate-slide-up">
                            <h2 class="text-3xl font-bold text-gray-900 gradient-text">@yield('page-title', 'لوحة التحكم')</h2>
                            <p class="text-sm text-gray-600 mt-2 flex items-center">
                                <i class="fas fa-info-circle mr-2 text-primary-500"></i>
                                @yield('page-description', 'إدارة محتوى الموقع المتقدم')
                            </p>
                        </div>
                        
                        <div class="flex items-center space-x-6 animate-slide-in">
                            <!-- User Info Card -->
                            <div class="glass-card px-6 py-4 rounded-2xl">
                                <div class="flex items-center space-x-4">
                                    <div class="text-sm text-gray-700">
                                        <div class="flex items-center">
                                            <i class="fas fa-user mr-2 text-primary-600"></i>
                                            <span class="font-semibold">مرحباً، {{ Auth::user()->name }}</span>
                                        </div>
                                        <div class="text-xs text-gray-500 mt-1">
                                            آخر دخول: {{ Auth::user()->updated_at->diffForHumans() }}
                                        </div>
                                    </div>
                                    <div class="w-12 h-12 bg-gradient-to-r from-primary-500 to-primary-600 rounded-2xl flex items-center justify-center shadow-glow hover:shadow-glow-lg transition-all duration-300 hover:scale-110">
                                        <span class="text-white text-lg font-bold">
                                            {{ substr(Auth::user()->name, 0, 1) }}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </header>

            <!-- Page Content -->
            <main class="flex-1 overflow-x-hidden overflow-y-auto bg-gradient-to-br from-gray-50 to-gray-100">
                <div class="container mx-auto px-6 py-8">
                    <!-- Flash Messages -->
                    @if(session('success'))
                        <div class="mb-8 notification-slide">
                            <div class="bg-gradient-to-r from-success-50 to-success-100 border-l-4 border-success-500 rounded-2xl p-6 shadow-glow-lg card-glow">
                                <div class="flex items-center">
                                    <div class="flex-shrink-0">
                                        <div class="w-10 h-10 bg-gradient-to-r from-success-500 to-success-600 rounded-2xl flex items-center justify-center shadow-glow">
                                            <i class="fas fa-check text-white text-lg"></i>
                                        </div>
                                    </div>
                                    <div class="mr-4 flex-1">
                                        <h3 class="text-lg font-bold text-success-800">نجح!</h3>
                                        <p class="text-sm text-success-700 mt-1">{{ session('success') }}</p>
                                    </div>
                                    <button onclick="this.parentElement.parentElement.style.display='none'" 
                                            class="text-success-500 hover:text-success-700 transition-all duration-200 hover:scale-110">
                                        <i class="fas fa-times text-xl"></i>
                                    </button>
                                </div>
                            </div>
                        </div>
                    @endif

                    @if(session('error'))
                        <div class="mb-8 notification-slide">
                            <div class="bg-gradient-to-r from-danger-50 to-danger-100 border-l-4 border-danger-500 rounded-2xl p-6 shadow-glow-lg card-glow">
                                <div class="flex items-center">
                                    <div class="flex-shrink-0">
                                        <div class="w-10 h-10 bg-gradient-to-r from-danger-500 to-danger-600 rounded-2xl flex items-center justify-center shadow-glow">
                                            <i class="fas fa-exclamation text-white text-lg"></i>
                                        </div>
                                    </div>
                                    <div class="mr-4 flex-1">
                                        <h3 class="text-lg font-bold text-danger-800">خطأ!</h3>
                                        <p class="text-sm text-danger-700 mt-1">{{ session('error') }}</p>
                                    </div>
                                    <button onclick="this.parentElement.parentElement.style.display='none'" 
                                            class="text-danger-500 hover:text-danger-700 transition-all duration-200 hover:scale-110">
                                        <i class="fas fa-times text-xl"></i>
                                    </button>
                                </div>
                            </div>
                        </div>
                    @endif

                    @if(session('warning'))
                        <div class="mb-8 notification-slide">
                            <div class="bg-gradient-to-r from-warning-50 to-warning-100 border-l-4 border-warning-500 rounded-2xl p-6 shadow-glow-lg card-glow">
                                <div class="flex items-center">
                                    <div class="flex-shrink-0">
                                        <div class="w-10 h-10 bg-gradient-to-r from-warning-500 to-warning-600 rounded-2xl flex items-center justify-center shadow-glow">
                                            <i class="fas fa-exclamation-triangle text-white text-lg"></i>
                                        </div>
                                    </div>
                                    <div class="mr-4 flex-1">
                                        <h3 class="text-lg font-bold text-warning-800">تحذير!</h3>
                                        <p class="text-sm text-warning-700 mt-1">{{ session('warning') }}</p>
                                    </div>
                                    <button onclick="this.parentElement.parentElement.style.display='none'" 
                                            class="text-warning-500 hover:text-warning-700 transition-all duration-200 hover:scale-110">
                                        <i class="fas fa-times text-xl"></i>
                                    </button>
                                </div>
                            </div>
                        </div>
                    @endif

                    @if(session('info'))
                        <div class="mb-8 notification-slide">
                            <div class="bg-gradient-to-r from-primary-50 to-primary-100 border-l-4 border-primary-500 rounded-2xl p-6 shadow-glow-lg card-glow">
                                <div class="flex items-center">
                                    <div class="flex-shrink-0">
                                        <div class="w-10 h-10 bg-gradient-to-r from-primary-500 to-primary-600 rounded-2xl flex items-center justify-center shadow-glow">
                                            <i class="fas fa-info text-white text-lg"></i>
                                        </div>
                                    </div>
                                    <div class="mr-4 flex-1">
                                        <h3 class="text-lg font-bold text-primary-800">معلومة</h3>
                                        <p class="text-sm text-primary-700 mt-1">{{ session('info') }}</p>
                                    </div>
                                    <button onclick="this.parentElement.parentElement.style.display='none'" 
                                            class="text-primary-500 hover:text-primary-700 transition-all duration-200 hover:scale-110">
                                        <i class="fas fa-times text-xl"></i>
                                    </button>
                                </div>
                            </div>
                        </div>
                    @endif

                    @yield('content')
                </div>
            </main>
        </div>
    </div>

    <!-- Scripts -->
    <script src="https://cdn.jsdelivr.net/npm/alpinejs@3.x.x/dist/cdn.min.js" defer></script>
    @stack('scripts')
</body>
</html>
