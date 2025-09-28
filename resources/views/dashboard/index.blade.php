@extends('dashboard.layout')

@section('title', 'لوحة التحكم')
@section('page-title', 'لوحة التحكم')
@section('page-description', 'نظرة عامة على المحتوى والإحصائيات')

@section('content')
<div class="space-y-10 animate-fade-in">
    <!-- Welcome Section -->
    <div class="glass-card rounded-3xl p-10 text-white relative overflow-hidden">
        <!-- Animated Background -->
        <div class="absolute inset-0 bg-gradient-to-r from-primary-500 via-purple-500 to-primary-600 opacity-90"></div>
        <div class="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent"></div>
        
        <!-- Floating Elements -->
        <div class="absolute top-4 right-4 w-20 h-20 bg-white/10 rounded-full floating-element"></div>
        <div class="absolute bottom-4 left-4 w-16 h-16 bg-white/5 rounded-full floating-element" style="animation-delay: -2s;"></div>
        
        <div class="relative z-10">
            <div class="flex items-center justify-between">
                <div class="animate-slide-up">
                    <h1 class="text-4xl font-bold mb-4 flex items-center">
                        <span class="mr-4">مرحباً بك في لوحة التحكم!</span>
                        <span class="text-5xl animate-bounce">👋</span>
                    </h1>
                    <p class="text-primary-100 text-xl leading-relaxed">إدارة مشاريعك وشهادات عملائك بسهولة مع واجهة متقدمة</p>
                </div>
                <div class="hidden md:block animate-zoom-in">
                    <div class="w-24 h-24 bg-white/20 rounded-3xl flex items-center justify-center morphing-blob">
                        <i class="fas fa-rocket text-4xl text-white"></i>
                    </div>
                </div>
            </div>
        </div>
    </div>

    <!-- Stats Cards -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        <!-- Projects Count -->
        <div class="glass-card overflow-hidden rounded-3xl hover-lift card-glow shimmer-effect group">
            <div class="p-8">
                <div class="flex items-center">
                    <div class="flex-shrink-0">
                        <div class="w-16 h-16 bg-gradient-to-r from-primary-500 to-primary-600 rounded-2xl flex items-center justify-center shadow-glow group-hover:shadow-glow-lg transition-all duration-300">
                            <i class="fas fa-folder text-white text-2xl"></i>
                        </div>
                    </div>
                    <div class="mr-6 w-0 flex-1">
                        <dl>
                            <dt class="text-sm font-bold text-gray-500 truncate">إجمالي المشاريع</dt>
                            <dd class="text-3xl font-bold text-gray-900">{{ $projects->count() }}</dd>
                        </dl>
                    </div>
                </div>
            </div>
            <div class="bg-gradient-to-r from-primary-50 to-primary-100 px-8 py-6">
                <div class="text-sm">
                    <a href="{{ route('admin.projects.index') }}" class="font-bold text-primary-600 hover:text-primary-700 flex items-center group-hover:translate-x-1 transition-transform duration-300">
                        <span>عرض جميع المشاريع</span>
                        <i class="fas fa-arrow-left mr-2"></i>
                    </a>
                </div>
            </div>
        </div>

        <!-- Testimonials Count -->
        <div class="glass-card overflow-hidden rounded-3xl hover-lift card-glow shimmer-effect group">
            <div class="p-8">
                <div class="flex items-center">
                    <div class="flex-shrink-0">
                        <div class="w-16 h-16 bg-gradient-to-r from-success-500 to-success-600 rounded-2xl flex items-center justify-center shadow-glow group-hover:shadow-glow-lg transition-all duration-300">
                            <i class="fas fa-quote-left text-white text-2xl"></i>
                        </div>
                    </div>
                    <div class="mr-6 w-0 flex-1">
                        <dl>
                            <dt class="text-sm font-bold text-gray-500 truncate">إجمالي الشهادات</dt>
                            <dd class="text-3xl font-bold text-gray-900">{{ $testimonials->count() }}</dd>
                        </dl>
                    </div>
                </div>
            </div>
            <div class="bg-gradient-to-r from-success-50 to-success-100 px-8 py-6">
                <div class="text-sm">
                    <a href="{{ route('admin.testimonials.index') }}" class="font-bold text-success-600 hover:text-success-700 flex items-center group-hover:translate-x-1 transition-transform duration-300">
                        <span>عرض جميع الشهادات</span>
                        <i class="fas fa-arrow-left mr-2"></i>
                    </a>
                </div>
            </div>
        </div>

        <!-- Featured Projects -->
        <div class="glass-card overflow-hidden rounded-3xl hover-lift card-glow shimmer-effect group">
            <div class="p-8">
                <div class="flex items-center">
                    <div class="flex-shrink-0">
                        <div class="w-16 h-16 bg-gradient-to-r from-warning-500 to-warning-600 rounded-2xl flex items-center justify-center shadow-glow group-hover:shadow-glow-lg transition-all duration-300">
                            <i class="fas fa-star text-white text-2xl"></i>
                        </div>
                    </div>
                    <div class="mr-6 w-0 flex-1">
                        <dl>
                            <dt class="text-sm font-bold text-gray-500 truncate">مشاريع مميزة</dt>
                            <dd class="text-3xl font-bold text-gray-900">{{ $projects->where('is_featured', true)->count() }}</dd>
                        </dl>
                    </div>
                </div>
            </div>
            <div class="bg-gradient-to-r from-warning-50 to-warning-100 px-8 py-6">
                <div class="text-sm">
                    <a href="{{ route('admin.projects.index') }}" class="font-bold text-warning-600 hover:text-warning-700 flex items-center group-hover:translate-x-1 transition-transform duration-300">
                        <span>إدارة المشاريع المميزة</span>
                        <i class="fas fa-arrow-left mr-2"></i>
                    </a>
                </div>
            </div>
        </div>

        <!-- Recent Activity -->
        <div class="glass-card overflow-hidden rounded-3xl hover-lift card-glow shimmer-effect group">
            <div class="p-8">
                <div class="flex items-center">
                    <div class="flex-shrink-0">
                        <div class="w-16 h-16 bg-gradient-to-r from-purple-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-glow group-hover:shadow-glow-lg transition-all duration-300">
                            <i class="fas fa-clock text-white text-2xl"></i>
                        </div>
                    </div>
                    <div class="mr-6 w-0 flex-1">
                        <dl>
                            <dt class="text-sm font-bold text-gray-500 truncate">آخر تحديث</dt>
                            <dd class="text-lg font-bold text-gray-900">
                                @if($projects->count() > 0 || $testimonials->count() > 0)
                                    {{ max($projects->max('updated_at'), $testimonials->max('updated_at'))->diffForHumans() }}
                                @else
                                    لا يوجد
                                @endif
                            </dd>
                        </dl>
                    </div>
                </div>
            </div>
            <div class="bg-gradient-to-r from-purple-50 to-purple-100 px-8 py-6">
                <div class="text-sm">
                    <span class="font-bold text-purple-600 flex items-center">
                        <span>نشاط حديث</span>
                        <i class="fas fa-pulse-slow mr-2"></i>
                    </span>
                </div>
            </div>
        </div>
    </div>

    <!-- Recent Projects -->
    <div class="bg-white shadow rounded-lg">
        <div class="px-6 py-4 border-b border-gray-200">
            <h3 class="text-lg font-medium text-gray-900">أحدث المشاريع</h3>
        </div>
        <div class="p-6">
            @if($projects->count() > 0)
                <div class="space-y-4">
                    @foreach($projects->take(5) as $project)
                        <div class="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                            <div class="flex items-center">
                                <div class="flex-shrink-0">
                                    @if($project->gallery && count($project->gallery) > 0)
                                        <img class="h-10 w-10 rounded-lg object-cover" 
                                             src="{{ asset('storage/' . $project->gallery[0]) }}" 
                                             alt="{{ $project->title }}">
                                    @else
                                        <div class="h-10 w-10 bg-gray-300 rounded-lg flex items-center justify-center">
                                            <i class="fas fa-folder text-gray-500"></i>
                                        </div>
                                    @endif
                                </div>
                                <div class="mr-4">
                                    <h4 class="text-sm font-medium text-gray-900">{{ $project->title }}</h4>
                                    <p class="text-sm text-gray-500">{{ $project->short_description }}</p>
                                </div>
                            </div>
                            <div class="flex items-center space-x-2">
                                @if($project->is_featured)
                                    <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
                                        مميز
                                    </span>
                                @endif
                                <a href="{{ route('admin.projects.show', $project) }}" 
                                   class="text-primary-600 hover:text-primary-500 text-sm font-medium">
                                    عرض
                                </a>
                            </div>
                        </div>
                    @endforeach
                </div>
            @else
                <div class="text-center py-8">
                    <i class="fas fa-folder text-gray-400 text-4xl mb-4"></i>
                    <h3 class="text-lg font-medium text-gray-900 mb-2">لا توجد مشاريع</h3>
                    <p class="text-gray-500 mb-4">ابدأ بإنشاء مشروعك الأول</p>
                    <a href="{{ route('admin.projects.create') }}" 
                       class="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-primary-600 hover:bg-primary-700">
                        <i class="fas fa-plus mr-2"></i>
                        إضافة مشروع جديد
                    </a>
                </div>
            @endif
        </div>
    </div>

    <!-- Recent Testimonials -->
    <div class="bg-white shadow rounded-lg">
        <div class="px-6 py-4 border-b border-gray-200">
            <h3 class="text-lg font-medium text-gray-900">أحدث الشهادات</h3>
        </div>
        <div class="p-6">
            @if($testimonials->count() > 0)
                <div class="space-y-4">
                    @foreach($testimonials->take(5) as $testimonial)
                        <div class="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                            <div class="flex items-center">
                                <div class="flex-shrink-0">
                                    @if($testimonial->client_logo)
                                        <img class="h-10 w-10 rounded-full object-cover" 
                                             src="{{ asset('storage/' . $testimonial->client_logo) }}" 
                                             alt="{{ $testimonial->client_name }}">
                                    @else
                                        <div class="h-10 w-10 bg-gray-300 rounded-full flex items-center justify-center">
                                            <i class="fas fa-user text-gray-500"></i>
                                        </div>
                                    @endif
                                </div>
                                <div class="mr-4">
                                    <h4 class="text-sm font-medium text-gray-900">{{ $testimonial->client_name }}</h4>
                                    <p class="text-sm text-gray-500">{{ Str::limit($testimonial->content, 50) }}</p>
                                </div>
                            </div>
                            <div class="flex items-center space-x-2">
                                <div class="flex items-center">
                                    @for($i = 1; $i <= 5; $i++)
                                        <i class="fas fa-star {{ $i <= $testimonial->rating ? 'text-yellow-400' : 'text-gray-300' }} text-sm"></i>
                                    @endfor
                                </div>
                                <a href="{{ route('admin.testimonials.show', $testimonial) }}" 
                                   class="text-primary-600 hover:text-primary-500 text-sm font-medium">
                                    عرض
                                </a>
                            </div>
                        </div>
                    @endforeach
                </div>
            @else
                <div class="text-center py-8">
                    <i class="fas fa-quote-left text-gray-400 text-4xl mb-4"></i>
                    <h3 class="text-lg font-medium text-gray-900 mb-2">لا توجد شهادات</h3>
                    <p class="text-gray-500 mb-4">ابدأ بإضافة شهادة جديدة</p>
                    <a href="{{ route('admin.testimonials.create') }}" 
                       class="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-primary-600 hover:bg-primary-700">
                        <i class="fas fa-plus mr-2"></i>
                        إضافة شهادة جديدة
                    </a>
                </div>
            @endif
        </div>
    </div>
</div>
@endsection
