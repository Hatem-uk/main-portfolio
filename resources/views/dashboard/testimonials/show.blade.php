@extends('dashboard.layout')

@section('title', 'عرض الشهادة')
@section('page-title', 'عرض الشهادة')
@section('page-description', 'تفاصيل الشهادة')

@section('content')
<div class="space-y-8 animate-fade-in">
    <!-- Header -->
    <div class="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
        <div class="flex items-center justify-between">
            <div class="flex items-center space-x-4">
                <div class="w-12 h-12 bg-gradient-to-r from-success-500 to-success-600 rounded-xl flex items-center justify-center">
                    <i class="fas fa-quote-left text-white text-xl"></i>
                </div>
                <div>
                    <h1 class="text-2xl font-bold text-gray-900">عرض الشهادة</h1>
                    <p class="text-sm text-gray-600 mt-1">تفاصيل الشهادة</p>
                </div>
            </div>
            <div class="flex items-center space-x-3">
                <a href="{{ route('admin.testimonials.index') }}" 
                   class="px-4 py-2 text-gray-600 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors duration-200 flex items-center space-x-2">
                    <i class="fas fa-arrow-right"></i>
                    <span>العودة</span>
                </a>
                <a href="{{ route('admin.testimonials.edit', $testimonial) }}" 
                   class="px-4 py-2 text-white bg-primary-500 hover:bg-primary-600 rounded-lg transition-colors duration-200 flex items-center space-x-2">
                    <i class="fas fa-edit"></i>
                    <span>تعديل</span>
                </a>
            </div>
        </div>
    </div>

    <!-- Testimonial Details -->
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <!-- Main Content -->
        <div class="lg:col-span-2 space-y-6">
            <!-- Testimonial Card -->
            <div class="bg-white rounded-2xl shadow-lg p-8 border border-gray-100">
                <div class="flex items-start space-x-6">
                    @if($testimonial->client_logo)
                        <div class="w-16 h-16 rounded-xl overflow-hidden bg-gray-100 flex-shrink-0">
                            <img src="{{ asset('storage/' . $testimonial->client_logo) }}" 
                                 alt="{{ $testimonial->client_name }}" 
                                 class="w-full h-full object-cover">
                        </div>
                    @else
                        <div class="w-16 h-16 bg-gradient-to-r from-primary-500 to-primary-600 rounded-xl flex items-center justify-center flex-shrink-0">
                            <i class="fas fa-user text-white text-xl"></i>
                        </div>
                    @endif
                    
                    <div class="flex-1">
                        <div class="flex items-center justify-between mb-4">
                            <h3 class="text-xl font-bold text-gray-900">{{ $testimonial->client_name }}</h3>
                            <div class="flex items-center space-x-1">
                                @for($i = 1; $i <= 5; $i++)
                                    <i class="fas fa-star {{ $i <= $testimonial->rating ? 'text-yellow-400' : 'text-gray-300' }}"></i>
                                @endfor
                            </div>
                        </div>
                        
                        <div class="bg-gray-50 rounded-xl p-6 mb-4">
                            <p class="text-gray-700 leading-relaxed text-lg italic">
                                "{{ $testimonial->content }}"
                            </p>
                        </div>
                        
                        <div class="flex items-center justify-between text-sm text-gray-500">
                            <span>تم الإنشاء: {{ $testimonial->created_at->format('Y/m/d') }}</span>
                            <span>آخر تحديث: {{ $testimonial->updated_at->format('Y/m/d') }}</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <!-- Sidebar -->
        <div class="space-y-6">
            <!-- Status Card -->
            <div class="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
                <h3 class="text-lg font-semibold text-gray-900 mb-4">حالة الشهادة</h3>
                <div class="space-y-3">
                    <div class="flex items-center justify-between">
                        <span class="text-sm text-gray-600">الحالة:</span>
                        <span class="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium">
                            نشطة
                        </span>
                    </div>
                    <div class="flex items-center justify-between">
                        <span class="text-sm text-gray-600">التقييم:</span>
                        <span class="text-sm font-medium text-gray-900">{{ $testimonial->rating }}/5</span>
                    </div>
                    <div class="flex items-center justify-between">
                        <span class="text-sm text-gray-600">تاريخ الإنشاء:</span>
                        <span class="text-sm font-medium text-gray-900">{{ $testimonial->created_at->format('Y/m/d') }}</span>
                    </div>
                </div>
            </div>

            <!-- Actions -->
            <div class="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
                <h3 class="text-lg font-semibold text-gray-900 mb-4">الإجراءات</h3>
                <div class="space-y-3">
                    <a href="{{ route('admin.testimonials.edit', $testimonial) }}" 
                       class="w-full px-4 py-3 text-white bg-primary-500 hover:bg-primary-600 rounded-lg transition-colors duration-200 flex items-center justify-center space-x-2">
                        <i class="fas fa-edit"></i>
                        <span>تعديل الشهادة</span>
                    </a>
                    
                    <form action="{{ route('admin.testimonials.destroy', $testimonial) }}" method="POST" class="w-full">
                        @csrf
                        @method('DELETE')
                        <button type="submit" 
                                onclick="return confirm('هل أنت متأكد من حذف هذه الشهادة؟')"
                                class="w-full px-4 py-3 text-white bg-red-500 hover:bg-red-600 rounded-lg transition-colors duration-200 flex items-center justify-center space-x-2">
                            <i class="fas fa-trash"></i>
                            <span>حذف الشهادة</span>
                        </button>
                    </form>
                </div>
            </div>
        </div>
    </div>
</div>
@endsection
