@extends('dashboard.layout')

@section('title', 'عرض المشروع')
@section('page-title', 'عرض المشروع')
@section('page-description', 'تفاصيل المشروع المحدد')

@section('content')
<div class="space-y-10 animate-fade-in">
    <!-- Header -->
    <div class="glass-card rounded-3xl p-8 border border-gray-100 relative overflow-hidden">
        <!-- Animated Background -->
        <div class="absolute inset-0 bg-gradient-to-r from-info-500 via-blue-500 to-info-600 opacity-5"></div>
        
        <!-- Floating Elements -->
        <div class="absolute top-4 right-4 w-16 h-16 bg-white/10 rounded-full floating-element"></div>
        <div class="absolute bottom-4 left-4 w-12 h-12 bg-white/5 rounded-full floating-element" style="animation-delay: -2s;"></div>
        
        <div class="relative z-10">
            <div class="flex items-center justify-between">
                <div class="flex items-center space-x-6">
                    <a href="{{ route('admin.projects.index') }}" 
                       class="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center text-gray-600 hover:bg-white/30 hover:text-gray-800 transition-all duration-300 hover:scale-110 glow-on-hover">
                        <i class="fas fa-arrow-right text-lg"></i>
                    </a>
                    <div class="flex items-center space-x-6">
                        <div class="w-16 h-16 bg-gradient-to-r from-info-500 to-info-600 rounded-2xl flex items-center justify-center shadow-glow shimmer-effect">
                            <i class="fas fa-eye text-white text-2xl"></i>
                        </div>
                        <div>
                            <h1 class="text-3xl font-bold text-gray-900 gradient-text">{{ $project->title }}</h1>
                            <p class="text-sm text-gray-600 mt-2 flex items-center">
                                <i class="fas fa-info-circle mr-2 text-info-500"></i>
                                عرض تفاصيل المشروع
                            </p>
                        </div>
                    </div>
                </div>
                
                <!-- Status Badge -->
                <div class="flex items-center space-x-4">
                    <span class="px-4 py-2 rounded-xl text-sm font-bold {{ $project->status_class }}">
                        @switch($project->status)
                            @case('completed')
                                <i class="fas fa-check-circle mr-2"></i>مكتمل
                                @break
                            @case('in-progress')
                                <i class="fas fa-clock mr-2"></i>قيد التطوير
                                @break
                            @case('paused')
                                <i class="fas fa-pause-circle mr-2"></i>متوقف
                                @break
                        @endswitch
                    </span>
                    
                    @if($project->is_featured)
                    <span class="px-4 py-2 bg-gradient-to-r from-yellow-100 to-yellow-200 text-yellow-800 rounded-xl text-sm font-bold">
                        <i class="fas fa-star mr-2"></i>مشروع مميز
                    </span>
                    @endif
                </div>
            </div>
        </div>
    </div>

    <div class="grid grid-cols-1 gap-10 lg:grid-cols-3">
        <!-- Main Content -->
        <div class="lg:col-span-2 space-y-10">
            <!-- Project Description -->
            <div class="glass-card rounded-3xl p-10 border border-gray-100 card-glow shimmer-effect">
                <div class="flex items-center space-x-4 mb-8">
                    <div class="w-10 h-10 bg-gradient-to-r from-primary-500 to-primary-600 rounded-2xl flex items-center justify-center shadow-glow">
                        <i class="fas fa-file-alt text-white text-lg"></i>
                    </div>
                    <h3 class="text-2xl font-bold text-gray-900 gradient-text">وصف المشروع</h3>
                </div>
                
                <div class="space-y-6">
                    @if($project->short_description)
                    <div>
                        <h4 class="text-lg font-bold text-gray-700 mb-3 flex items-center">
                            <i class="fas fa-align-right mr-2 text-primary-500"></i>
                            الوصف المختصر
                        </h4>
                        <p class="text-gray-600 leading-relaxed">{{ $project->short_description }}</p>
                    </div>
                    @endif
                    
                    <div>
                        <h4 class="text-lg font-bold text-gray-700 mb-3 flex items-center">
                            <i class="fas fa-file-alt mr-2 text-primary-500"></i>
                            الوصف الكامل
                        </h4>
                        <div class="text-gray-600 leading-relaxed whitespace-pre-line">{{ $project->description }}</div>
                    </div>
                    
                    @if($project->additional_details)
                    <div>
                        <h4 class="text-lg font-bold text-gray-700 mb-3 flex items-center">
                            <i class="fas fa-info-circle mr-2 text-primary-500"></i>
                            تفاصيل إضافية
                        </h4>
                        <div class="text-gray-600 leading-relaxed whitespace-pre-line">{{ $project->additional_details }}</div>
                    </div>
                    @endif
                </div>
            </div>

            <!-- Technologies -->
            @if($project->technologies && count($project->technologies) > 0)
            <div class="glass-card rounded-3xl p-10 border border-gray-100 card-glow shimmer-effect">
                <div class="flex items-center space-x-4 mb-8">
                    <div class="w-10 h-10 bg-gradient-to-r from-purple-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-glow">
                        <i class="fas fa-code text-white text-lg"></i>
                    </div>
                    <h3 class="text-2xl font-bold text-gray-900 gradient-text">التقنيات المستخدمة</h3>
                </div>
                
                <div class="flex flex-wrap gap-3">
                    @foreach($project->technologies as $tech)
                    <span class="inline-flex items-center px-4 py-2 bg-gradient-to-r from-purple-100 to-purple-200 text-purple-800 rounded-xl shadow-sm hover:shadow-md transition-all duration-300 hover:scale-105">
                        <i class="fas fa-code mr-2 text-purple-600"></i>
                        <span class="text-sm font-medium">{{ $tech }}</span>
                    </span>
                    @endforeach
                </div>
            </div>
            @endif

            <!-- Gallery -->
            @if($project->gallery && count($project->gallery) > 0)
            <div class="glass-card rounded-3xl p-10 border border-gray-100 card-glow shimmer-effect">
                <div class="flex items-center space-x-4 mb-8">
                    <div class="w-10 h-10 bg-gradient-to-r from-green-500 to-green-600 rounded-2xl flex items-center justify-center shadow-glow">
                        <i class="fas fa-images text-white text-lg"></i>
                    </div>
                    <h3 class="text-2xl font-bold text-gray-900 gradient-text">معرض الصور</h3>
                </div>
                
                <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                    @foreach($project->gallery as $index => $image)
                    <div class="relative group cursor-pointer" onclick="openImageModal('{{ asset('storage/' . $image) }}')">
                        <img src="{{ asset('storage/' . $image) }}" 
                             alt="Gallery Image {{ $index + 1 }}"
                             class="w-full h-32 object-cover rounded-xl shadow-lg group-hover:shadow-xl transition-all duration-300 group-hover:scale-105">
                        <div class="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300 rounded-xl flex items-center justify-center">
                            <i class="fas fa-search-plus text-white text-2xl opacity-0 group-hover:opacity-100 transition-all duration-300"></i>
                        </div>
                    </div>
                    @endforeach
                </div>
            </div>
            @endif

            <!-- Video -->
            @if($project->video)
            <div class="glass-card rounded-3xl p-10 border border-gray-100 card-glow shimmer-effect">
                <div class="flex items-center space-x-4 mb-8">
                    <div class="w-10 h-10 bg-gradient-to-r from-red-500 to-red-600 rounded-2xl flex items-center justify-center shadow-glow">
                        <i class="fas fa-video text-white text-lg"></i>
                    </div>
                    <h3 class="text-2xl font-bold text-gray-900 gradient-text">فيديو المشروع</h3>
                </div>
                
                <div class="bg-gray-100 rounded-2xl p-4">
                    @if(str_contains($project->video, 'youtube.com') || str_contains($project->video, 'youtu.be'))
                        @php
                            $videoId = '';
                            if (str_contains($project->video, 'youtube.com/watch?v=')) {
                                $videoId = explode('v=', $project->video)[1];
                                $videoId = explode('&', $videoId)[0];
                            } elseif (str_contains($project->video, 'youtu.be/')) {
                                $videoId = explode('youtu.be/', $project->video)[1];
                                $videoId = explode('?', $videoId)[0];
                            }
                        @endphp
                        @if($videoId)
                        <div class="relative">
                            <iframe 
                                width="100%" 
                                height="315" 
                                src="https://www.youtube.com/embed/{{ $videoId }}" 
                                title="YouTube video player" 
                                frameborder="0" 
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                                allowfullscreen
                                class="rounded-xl shadow-lg">
                            </iframe>
                            <div class="mt-3 text-sm text-gray-600 text-center">
                                <i class="fab fa-youtube mr-2 text-red-500"></i>
                                فيديو من YouTube
                            </div>
                        </div>
                        @endif
                    @elseif(str_contains($project->video, 'vimeo.com'))
                        @php
                            $videoId = explode('vimeo.com/', $project->video)[1];
                            $videoId = explode('?', $videoId)[0];
                        @endphp
                        @if($videoId)
                        <div class="relative">
                            <iframe 
                                src="https://player.vimeo.com/video/{{ $videoId }}" 
                                width="100%" 
                                height="315" 
                                frameborder="0" 
                                allow="autoplay; fullscreen; picture-in-picture" 
                                allowfullscreen
                                class="rounded-xl shadow-lg">
                            </iframe>
                            <div class="mt-3 text-sm text-gray-600 text-center">
                                <i class="fab fa-vimeo mr-2 text-blue-500"></i>
                                فيديو من Vimeo
                            </div>
                        </div>
                        @endif
                    @else
                        <div class="bg-gray-200 rounded-xl p-8 text-center">
                            <i class="fas fa-video text-gray-400 text-4xl mb-4"></i>
                            <p class="text-gray-600 mb-4">رابط فيديو خارجي</p>
                            <a href="{{ $project->video }}" target="_blank" class="text-red-500 hover:text-red-600 inline-flex items-center">
                                <i class="fas fa-external-link-alt mr-2"></i>
                                فتح الفيديو
                            </a>
                        </div>
                    @endif
                </div>
            </div>
            @endif
        </div>

        <!-- Sidebar -->
        <div class="space-y-10">
            <!-- Project Info -->
            <div class="glass-card rounded-3xl p-10 border border-gray-100 card-glow shimmer-effect">
                <div class="flex items-center space-x-4 mb-8">
                    <div class="w-10 h-10 bg-gradient-to-r from-info-500 to-info-600 rounded-2xl flex items-center justify-center shadow-glow">
                        <i class="fas fa-info text-white text-lg"></i>
                    </div>
                    <h3 class="text-2xl font-bold text-gray-900 gradient-text">معلومات المشروع</h3>
                </div>
                
                <div class="space-y-6">
                    @if($project->duration)
                    <div class="flex items-center space-x-4 p-4 bg-gradient-to-r from-gray-50 to-gray-100 rounded-xl">
                        <div class="w-10 h-10 bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl flex items-center justify-center">
                            <i class="fas fa-clock text-white"></i>
                        </div>
                        <div>
                            <p class="text-sm text-gray-500">مدة المشروع</p>
                            <p class="font-bold text-gray-800">{{ $project->duration }}</p>
                        </div>
                    </div>
                    @endif
                    
                    @if($project->team_size)
                    <div class="flex items-center space-x-4 p-4 bg-gradient-to-r from-gray-50 to-gray-100 rounded-xl">
                        <div class="w-10 h-10 bg-gradient-to-r from-green-500 to-green-600 rounded-xl flex items-center justify-center">
                            <i class="fas fa-users text-white"></i>
                        </div>
                        <div>
                            <p class="text-sm text-gray-500">حجم الفريق</p>
                            <p class="font-bold text-gray-800">{{ $project->team_size }}</p>
                        </div>
                    </div>
                    @endif
                    
                    <div class="flex items-center space-x-4 p-4 bg-gradient-to-r from-gray-50 to-gray-100 rounded-xl">
                        <div class="w-10 h-10 bg-gradient-to-r from-purple-500 to-purple-600 rounded-xl flex items-center justify-center">
                            <i class="fas fa-sort text-white"></i>
                        </div>
                        <div>
                            <p class="text-sm text-gray-500">ترتيب العرض</p>
                            <p class="font-bold text-gray-800">{{ $project->sort_order }}</p>
                        </div>
                    </div>
                    
                    <div class="flex items-center space-x-4 p-4 bg-gradient-to-r from-gray-50 to-gray-100 rounded-xl">
                        <div class="w-10 h-10 bg-gradient-to-r from-orange-500 to-orange-600 rounded-xl flex items-center justify-center">
                            <i class="fas fa-calendar text-white"></i>
                        </div>
                        <div>
                            <p class="text-sm text-gray-500">تاريخ الإنشاء</p>
                            <p class="font-bold text-gray-800">{{ $project->created_at->format('Y-m-d') }}</p>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Links -->
            <div class="glass-card rounded-3xl p-10 border border-gray-100 card-glow shimmer-effect">
                <div class="flex items-center space-x-4 mb-8">
                    <div class="w-10 h-10 bg-gradient-to-r from-warning-500 to-warning-600 rounded-2xl flex items-center justify-center shadow-glow">
                        <i class="fas fa-link text-white text-lg"></i>
                    </div>
                    <h3 class="text-2xl font-bold text-gray-900 gradient-text">الروابط</h3>
                </div>
                
                <div class="space-y-4">
                    @if($project->link)
                    <a href="{{ $project->link }}" target="_blank" 
                       class="flex items-center space-x-4 p-4 bg-gradient-to-r from-blue-50 to-blue-100 rounded-xl hover:from-blue-100 hover:to-blue-200 transition-all duration-300 group">
                        <div class="w-10 h-10 bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                            <i class="fas fa-external-link-alt text-white"></i>
                        </div>
                        <div>
                            <p class="text-sm text-gray-500">رابط المشروع</p>
                            <p class="font-bold text-blue-600 group-hover:text-blue-700">{{ parse_url($project->link, PHP_URL_HOST) }}</p>
                        </div>
                    </a>
                    @endif
                    
                    @if($project->github)
                    <a href="{{ $project->github }}" target="_blank" 
                       class="flex items-center space-x-4 p-4 bg-gradient-to-r from-gray-50 to-gray-100 rounded-xl hover:from-gray-100 hover:to-gray-200 transition-all duration-300 group">
                        <div class="w-10 h-10 bg-gradient-to-r from-gray-800 to-gray-900 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                            <i class="fab fa-github text-white"></i>
                        </div>
                        <div>
                            <p class="text-sm text-gray-500">رابط GitHub</p>
                            <p class="font-bold text-gray-600 group-hover:text-gray-700">{{ parse_url($project->github, PHP_URL_HOST) }}</p>
                        </div>
                    </a>
                    @endif
                </div>
            </div>

            <!-- Actions -->
            <div class="glass-card rounded-3xl p-10 border border-gray-100 card-glow shimmer-effect">
                <div class="space-y-4">
                    <a href="{{ route('admin.projects.edit', $project) }}" 
                       class="w-full flex justify-center items-center py-4 px-6 border border-transparent rounded-2xl shadow-glow-lg text-lg font-bold text-white bg-gradient-to-r from-warning-500 to-warning-600 hover:from-warning-600 hover:to-warning-700 focus:outline-none focus:ring-4 focus:ring-offset-2 focus:ring-warning-500 transition-all duration-300 hover:scale-105 hover:shadow-glow-lg">
                        <i class="fas fa-edit mr-3 text-xl"></i>
                        تعديل المشروع
                    </a>

                    <form method="POST" action="{{ route('admin.projects.destroy', $project) }}" class="w-full" onsubmit="return confirm('هل أنت متأكد من حذف هذا المشروع؟')">
                        @csrf
                        @method('DELETE')
                        <button type="submit" 
                                class="w-full flex justify-center items-center py-4 px-6 border-2 border-red-300 rounded-2xl shadow-sm text-lg font-bold text-red-600 bg-white hover:bg-red-50 hover:border-red-400 hover:text-red-700 focus:outline-none focus:ring-4 focus:ring-offset-2 focus:ring-red-500 transition-all duration-300 hover:scale-105">
                            <i class="fas fa-trash mr-3 text-xl"></i>
                            حذف المشروع
                        </button>
                    </form>

                    <a href="{{ route('admin.projects.index') }}" 
                       class="w-full flex justify-center items-center py-4 px-6 border-2 border-gray-300 rounded-2xl shadow-sm text-lg font-bold text-gray-700 bg-white hover:bg-gray-50 hover:border-primary-400 hover:text-primary-600 focus:outline-none focus:ring-4 focus:ring-offset-2 focus:ring-primary-500 transition-all duration-300 hover:scale-105">
                        <i class="fas fa-arrow-right mr-3 text-xl"></i>
                        العودة للقائمة
                    </a>
                </div>
            </div>
        </div>
    </div>
</div>

<!-- Image Modal -->
<div id="imageModal" class="fixed inset-0 bg-black bg-opacity-75 z-50 hidden flex items-center justify-center p-4">
    <div class="relative max-w-4xl max-h-full">
        <button onclick="closeImageModal()" class="absolute top-4 right-4 text-white text-2xl hover:text-gray-300 z-10">
            <i class="fas fa-times"></i>
        </button>
        <img id="modalImage" src="" alt="Modal Image" class="max-w-full max-h-full rounded-lg shadow-2xl">
    </div>
</div>

@push('scripts')
<script>
function openImageModal(imageSrc) {
    document.getElementById('modalImage').src = imageSrc;
    document.getElementById('imageModal').classList.remove('hidden');
    document.body.style.overflow = 'hidden';
}

function closeImageModal() {
    document.getElementById('imageModal').classList.add('hidden');
    document.body.style.overflow = 'auto';
}

// Close modal when clicking outside
document.getElementById('imageModal').addEventListener('click', function(e) {
    if (e.target === this) {
        closeImageModal();
    }
});

// Close modal with Escape key
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        closeImageModal();
    }
});
</script>
@endpush
@endsection