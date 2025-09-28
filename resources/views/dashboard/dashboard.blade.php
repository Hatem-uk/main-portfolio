@extends('dashboard.layout')

@section('title', 'لوحة التحكم الرئيسية')
@section('page-title', 'لوحة التحكم الرئيسية')
@section('page-description', 'مرحباً بك في لوحة التحكم - إدارة محتوى الموقع')

@section('content')
<div class="space-y-8">
    <!-- Welcome Section -->
    <div class="glass-card p-8 rounded-2xl">
        <div class="text-center">
            <div class="w-24 h-24 bg-gradient-to-r from-primary-500 to-primary-600 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-glow-lg">
                <i class="fas fa-tachometer-alt text-white text-3xl"></i>
            </div>
            <h1 class="text-4xl font-bold text-gray-900 mb-4">مرحباً بك في لوحة التحكم</h1>
            <p class="text-xl text-gray-600 mb-8">إدارة محتوى الموقع بسهولة ومرونة</p>
            
            <div class="flex flex-wrap justify-center gap-4">
                <a href="{{ route('admin.contacts.index') }}" 
                   class="inline-flex items-center px-6 py-3 bg-primary-500 hover:bg-primary-600 text-white rounded-xl transition-all duration-200 hover:scale-105 glow-on-hover">
                    <i class="fas fa-envelope ml-2"></i>
                    إدارة الرسائل
                </a>
                <a href="{{ route('admin.projects.index') }}" 
                   class="inline-flex items-center px-6 py-3 bg-success-500 hover:bg-success-600 text-white rounded-xl transition-all duration-200 hover:scale-105 glow-on-hover">
                    <i class="fas fa-folder ml-2"></i>
                    إدارة المشاريع
                </a>
                <a href="{{ route('admin.testimonials.index') }}" 
                   class="inline-flex items-center px-6 py-3 bg-warning-500 hover:bg-warning-600 text-white rounded-xl transition-all duration-200 hover:scale-105 glow-on-hover">
                    <i class="fas fa-quote-left ml-2"></i>
                    إدارة الشهادات
                </a>
                <a href="{{ route('home') }}" 
                   class="inline-flex items-center px-6 py-3 bg-gray-500 hover:bg-gray-600 text-white rounded-xl transition-all duration-200 hover:scale-105 glow-on-hover">
                    <i class="fas fa-external-link-alt ml-2"></i>
                    عرض الموقع
                </a>
            </div>
        </div>
    </div>

    <!-- Quick Stats -->
    <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <!-- Contacts Stats -->
        <div class="glass-card p-6 rounded-2xl hover-lift card-glow">
            <div class="flex items-center justify-between">
                <div>
                    <p class="text-sm font-medium text-gray-600">الرسائل الواردة</p>
                    <p class="text-3xl font-bold text-primary-600">{{ \App\Models\Contact::count() }}</p>
                    <p class="text-xs text-gray-500 mt-1">
                        {{ \App\Models\Contact::where('status', 'new')->count() }} رسالة جديدة
                    </p>
                </div>
                <div class="w-16 h-16 bg-gradient-to-r from-primary-500 to-primary-600 rounded-2xl flex items-center justify-center shadow-glow">
                    <i class="fas fa-envelope text-white text-2xl"></i>
                </div>
            </div>
            <div class="mt-4">
                <a href="{{ route('admin.contacts.index') }}" 
                   class="text-primary-600 hover:text-primary-800 font-medium text-sm transition-colors duration-200">
                    عرض جميع الرسائل <i class="fas fa-arrow-left mr-1"></i>
                </a>
            </div>
        </div>

        <!-- Projects Stats -->
        <div class="glass-card p-6 rounded-2xl hover-lift card-glow">
            <div class="flex items-center justify-between">
                <div>
                    <p class="text-sm font-medium text-gray-600">المشاريع المنشورة</p>
                    <p class="text-3xl font-bold text-success-600">{{ \App\Models\Project::count() }}</p>
                    <p class="text-xs text-gray-500 mt-1">
                        {{ \App\Models\Project::where('is_featured', true)->count() }} مشروع مميز
                    </p>
                </div>
                <div class="w-16 h-16 bg-gradient-to-r from-success-500 to-success-600 rounded-2xl flex items-center justify-center shadow-glow">
                    <i class="fas fa-folder text-white text-2xl"></i>
                </div>
            </div>
            <div class="mt-4">
                <a href="{{ route('admin.projects.index') }}" 
                   class="text-success-600 hover:text-success-800 font-medium text-sm transition-colors duration-200">
                    عرض جميع المشاريع <i class="fas fa-arrow-left mr-1"></i>
                </a>
            </div>
        </div>

        <!-- Testimonials Stats -->
        <div class="glass-card p-6 rounded-2xl hover-lift card-glow">
            <div class="flex items-center justify-between">
                <div>
                    <p class="text-sm font-medium text-gray-600">الشهادات المعتمدة</p>
                    <p class="text-3xl font-bold text-warning-600">{{ \App\Models\Testimonial::count() }}</p>
                    <p class="text-xs text-gray-500 mt-1">
                        {{ \App\Models\Testimonial::where('is_approved', true)->count() }} شهادة معتمدة
                    </p>
                </div>
                <div class="w-16 h-16 bg-gradient-to-r from-warning-500 to-warning-600 rounded-2xl flex items-center justify-center shadow-glow">
                    <i class="fas fa-quote-left text-white text-2xl"></i>
                </div>
            </div>
            <div class="mt-4">
                <a href="{{ route('admin.testimonials.index') }}" 
                   class="text-warning-600 hover:text-warning-800 font-medium text-sm transition-colors duration-200">
                    عرض جميع الشهادات <i class="fas fa-arrow-left mr-1"></i>
                </a>
            </div>
        </div>
    </div>

    <!-- Recent Activity -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <!-- Recent Contacts -->
        <div class="glass-card rounded-2xl overflow-hidden">
            <div class="bg-gradient-to-r from-primary-500 to-primary-600 px-6 py-4">
                <h3 class="text-xl font-bold text-white flex items-center">
                    <i class="fas fa-envelope ml-2"></i>
                    آخر الرسائل الواردة
                </h3>
            </div>
            <div class="p-6">
                @php
                    $recentContacts = \App\Models\Contact::orderBy('created_at', 'desc')->limit(5)->get();
                @endphp
                
                @forelse($recentContacts as $contact)
                <div class="flex items-center justify-between py-3 border-b border-gray-100 last:border-b-0">
                    <div class="flex items-center">
                        <div class="w-10 h-10 bg-gradient-to-r from-primary-500 to-primary-600 rounded-xl flex items-center justify-center text-white font-bold text-sm">
                            {{ substr($contact->name, 0, 1) }}
                        </div>
                        <div class="mr-3">
                            <p class="font-medium text-gray-900">{{ $contact->name }}</p>
                            <p class="text-sm text-gray-500">{{ Str::limit($contact->subject, 40) }}</p>
                        </div>
                    </div>
                    <div class="text-left">
                        <p class="text-xs text-gray-500">{{ $contact->created_at->diffForHumans() }}</p>
                        @if($contact->status === 'new')
                            <span class="inline-block w-2 h-2 bg-warning-500 rounded-full mt-1"></span>
                        @endif
                    </div>
                </div>
                @empty
                <div class="text-center py-8">
                    <i class="fas fa-inbox text-gray-300 text-3xl mb-2"></i>
                    <p class="text-gray-500">لا توجد رسائل حديثة</p>
                </div>
                @endforelse
                
                @if($recentContacts->count() > 0)
                <div class="mt-4 text-center">
                    <a href="{{ route('admin.contacts.index') }}" 
                       class="text-primary-600 hover:text-primary-800 font-medium text-sm transition-colors duration-200">
                        عرض جميع الرسائل <i class="fas fa-arrow-left mr-1"></i>
                    </a>
                </div>
                @endif
            </div>
        </div>

        <!-- Recent Projects -->
        <div class="glass-card rounded-2xl overflow-hidden">
            <div class="bg-gradient-to-r from-success-500 to-success-600 px-6 py-4">
                <h3 class="text-xl font-bold text-white flex items-center">
                    <i class="fas fa-folder ml-2"></i>
                    أحدث المشاريع
                </h3>
            </div>
            <div class="p-6">
                @php
                    $recentProjects = \App\Models\Project::orderBy('created_at', 'desc')->limit(5)->get();
                @endphp
                
                @forelse($recentProjects as $project)
                <div class="flex items-center justify-between py-3 border-b border-gray-100 last:border-b-0">
                    <div class="flex items-center">
                        <div class="w-10 h-10 bg-gradient-to-r from-success-500 to-success-600 rounded-xl flex items-center justify-center">
                            <i class="fas fa-code text-white text-sm"></i>
                        </div>
                        <div class="mr-3">
                            <p class="font-medium text-gray-900">{{ $project->title }}</p>
                            <p class="text-sm text-gray-500">{{ $project->category }}</p>
                        </div>
                    </div>
                    <div class="text-left">
                        <p class="text-xs text-gray-500">{{ $project->created_at->diffForHumans() }}</p>
                        @if($project->is_featured)
                            <span class="inline-block w-2 h-2 bg-warning-500 rounded-full mt-1"></span>
                        @endif
                    </div>
                </div>
                @empty
                <div class="text-center py-8">
                    <i class="fas fa-folder-open text-gray-300 text-3xl mb-2"></i>
                    <p class="text-gray-500">لا توجد مشاريع حديثة</p>
                </div>
                @endforelse
                
                @if($recentProjects->count() > 0)
                <div class="mt-4 text-center">
                    <a href="{{ route('admin.projects.index') }}" 
                       class="text-success-600 hover:text-success-800 font-medium text-sm transition-colors duration-200">
                        عرض جميع المشاريع <i class="fas fa-arrow-left mr-1"></i>
                    </a>
                </div>
                @endif
            </div>
        </div>
    </div>

    <!-- Quick Actions -->
    <div class="glass-card p-8 rounded-2xl">
        <h3 class="text-2xl font-bold text-gray-900 mb-6 text-center">إجراءات سريعة</h3>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <a href="{{ route('admin.contacts.index') }}" 
               class="flex flex-col items-center p-6 bg-gradient-to-br from-primary-50 to-primary-100 rounded-xl hover:from-primary-100 hover:to-primary-200 transition-all duration-200 hover:scale-105 group">
                <div class="w-12 h-12 bg-gradient-to-r from-primary-500 to-primary-600 rounded-xl flex items-center justify-center mb-3 group-hover:scale-110 transition-transform duration-200">
                    <i class="fas fa-envelope text-white"></i>
                </div>
                <h4 class="font-semibold text-gray-900 mb-1">الرسائل</h4>
                <p class="text-sm text-gray-600 text-center">إدارة الرسائل الواردة</p>
            </a>
            
            <a href="{{ route('admin.projects.create') }}" 
               class="flex flex-col items-center p-6 bg-gradient-to-br from-success-50 to-success-100 rounded-xl hover:from-success-100 hover:to-success-200 transition-all duration-200 hover:scale-105 group">
                <div class="w-12 h-12 bg-gradient-to-r from-success-500 to-success-600 rounded-xl flex items-center justify-center mb-3 group-hover:scale-110 transition-transform duration-200">
                    <i class="fas fa-plus text-white"></i>
                </div>
                <h4 class="font-semibold text-gray-900 mb-1">مشروع جديد</h4>
                <p class="text-sm text-gray-600 text-center">إضافة مشروع جديد</p>
            </a>
            
            <a href="{{ route('admin.testimonials.create') }}" 
               class="flex flex-col items-center p-6 bg-gradient-to-br from-warning-50 to-warning-100 rounded-xl hover:from-warning-100 hover:to-warning-200 transition-all duration-200 hover:scale-105 group">
                <div class="w-12 h-12 bg-gradient-to-r from-warning-500 to-warning-600 rounded-xl flex items-center justify-center mb-3 group-hover:scale-110 transition-transform duration-200">
                    <i class="fas fa-quote-left text-white"></i>
                </div>
                <h4 class="font-semibold text-gray-900 mb-1">شهادة جديدة</h4>
                <p class="text-sm text-gray-600 text-center">إضافة شهادة جديدة</p>
            </a>
            
            <a href="{{ route('home') }}" 
               class="flex flex-col items-center p-6 bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl hover:from-gray-100 hover:to-gray-200 transition-all duration-200 hover:scale-105 group">
                <div class="w-12 h-12 bg-gradient-to-r from-gray-500 to-gray-600 rounded-xl flex items-center justify-center mb-3 group-hover:scale-110 transition-transform duration-200">
                    <i class="fas fa-external-link-alt text-white"></i>
                </div>
                <h4 class="font-semibold text-gray-900 mb-1">عرض الموقع</h4>
                <p class="text-sm text-gray-600 text-center">زيارة الموقع العام</p>
            </a>
        </div>
    </div>
</div>

@push('scripts')
<script>
    // Add some interactive animations
    document.addEventListener('DOMContentLoaded', function() {
        // Animate stats cards on load
        const statsCards = document.querySelectorAll('.glass-card');
        statsCards.forEach((card, index) => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(20px)';
            
            setTimeout(() => {
                card.style.transition = 'all 0.6s ease-out';
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            }, index * 100);
        });
        
        // Add hover effects to quick action cards
        const actionCards = document.querySelectorAll('.grid > a');
        actionCards.forEach(card => {
            card.addEventListener('mouseenter', function() {
                this.style.transform = 'translateY(-5px) scale(1.02)';
            });
            
            card.addEventListener('mouseleave', function() {
                this.style.transform = 'translateY(0) scale(1)';
            });
        });
    });
</script>
@endpush
@endsection
