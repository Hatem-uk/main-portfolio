@extends('dashboard.layout')

@section('title', 'إدارة الشهادات')
@section('page-title', 'إدارة الشهادات')
@section('page-description', 'عرض وإدارة جميع شهادات العملاء')

@section('content')
<div class="space-y-8 animate-fade-in">
    <!-- Header Actions -->
    <div class="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
        <div class="flex flex-col md:flex-row justify-between items-start md:items-center space-y-4 md:space-y-0">
            <div class="flex items-center space-x-4">
                <div class="w-12 h-12 bg-gradient-to-r from-success-500 to-success-600 rounded-xl flex items-center justify-center">
                    <i class="fas fa-quote-left text-white text-xl"></i>
                </div>
                <div>
                    <h1 class="text-2xl font-bold text-gray-900">الشهادات</h1>
                    <p class="text-sm text-gray-600 mt-1">إدارة جميع شهادات العملاء</p>
                </div>
            </div>
            <a href="{{ route('admin.testimonials.create') }}" 
               class="inline-flex items-center px-6 py-3 border border-transparent text-sm font-medium rounded-xl text-white bg-gradient-to-r from-success-500 to-success-600 hover:from-success-600 hover:to-success-700 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
                <i class="fas fa-plus mr-2"></i>
                إضافة شهادة جديدة
            </a>
        </div>
    </div>

    <!-- Testimonials List -->
    @if($testimonials->count() > 0)
        <div class="bg-white shadow-xl rounded-2xl overflow-hidden border border-gray-100">
            <ul class="divide-y divide-gray-100">
                @foreach($testimonials as $testimonial)
                    <li class="hover:bg-gray-50 transition-colors duration-200">
                        <div class="px-6 py-6 flex items-center justify-between">
                            <div class="flex items-center space-x-4">
                                <!-- Client Logo/Avatar -->
                                <div class="flex-shrink-0">
                                    @if($testimonial->client_logo)
                                        <img class="h-16 w-16 rounded-full object-cover shadow-lg border-2 border-white" 
                                             src="{{ asset('storage/' . $testimonial->client_logo) }}" 
                                             alt="{{ $testimonial->client_name }}">
                                    @else
                                        <div class="h-16 w-16 rounded-full bg-gradient-to-r from-gray-200 to-gray-300 flex items-center justify-center shadow-lg border-2 border-white">
                                            <i class="fas fa-user text-gray-500 text-xl"></i>
                                        </div>
                                    @endif
                                </div>

                                <!-- Testimonial Info -->
                                <div class="min-w-0 flex-1">
                                    <div class="flex items-center justify-between mb-2">
                                        <h3 class="text-lg font-bold text-gray-900 truncate">
                                            {{ $testimonial->client_name }}
                                        </h3>
                                        <div class="flex items-center space-x-1">
                                            @for($i = 1; $i <= 5; $i++)
                                                <i class="fas fa-star {{ $i <= $testimonial->rating ? 'text-yellow-400' : 'text-gray-300' }} text-sm"></i>
                                            @endfor
                                            <span class="text-sm text-gray-500 mr-2">({{ $testimonial->rating }})</span>
                                        </div>
                                    </div>
                                    <p class="text-gray-600 leading-relaxed mb-3">
                                        {{ Str::limit($testimonial->content, 120) }}
                                    </p>
                                    <div class="flex items-center text-sm text-gray-500">
                                        <i class="fas fa-calendar mr-2"></i>
                                        {{ $testimonial->created_at->diffForHumans() }}
                                    </div>
                                </div>
                            </div>

                            <!-- Actions -->
                            <div class="flex items-center space-x-2">
                                <a href="{{ route('admin.testimonials.show', $testimonial) }}" 
                                   class="inline-flex items-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-xl text-gray-700 bg-white hover:bg-gray-50 hover:border-primary-300 hover:text-primary-600 transition-all duration-200">
                                    <i class="fas fa-eye mr-2"></i>
                                    عرض
                                </a>
                                <a href="{{ route('admin.testimonials.edit', $testimonial) }}" 
                                   class="inline-flex items-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-xl text-gray-700 bg-white hover:bg-gray-50 hover:border-warning-300 hover:text-warning-600 transition-all duration-200">
                                    <i class="fas fa-edit mr-2"></i>
                                    تعديل
                                </a>
                                <form method="POST" action="{{ route('admin.testimonials.destroy', $testimonial) }}" 
                                      class="inline-block" 
                                      onsubmit="return confirm('هل أنت متأكد من حذف هذه الشهادة؟')">
                                    @csrf
                                    @method('DELETE')
                                    <button type="submit" 
                                            class="inline-flex items-center px-4 py-2 border border-red-300 shadow-sm text-sm font-medium rounded-xl text-red-700 bg-white hover:bg-red-50 hover:border-red-400 transition-all duration-200">
                                        <i class="fas fa-trash mr-2"></i>
                                        حذف
                                    </button>
                                </form>
                            </div>
                        </div>
                    </li>
                @endforeach
            </ul>
        </div>

    @else
        <!-- Empty State -->
        <div class="text-center py-16">
            <div class="w-24 h-24 bg-gradient-to-r from-success-100 to-success-200 rounded-full flex items-center justify-center mx-auto mb-6">
                <i class="fas fa-quote-left text-success-500 text-3xl"></i>
            </div>
            <h3 class="text-2xl font-bold text-gray-900 mb-4">لا توجد شهادات</h3>
            <p class="text-gray-600 mb-8 max-w-md mx-auto">ابدأ بإضافة شهادة جديدة من عملائك لبناء الثقة وجذب المزيد من العملاء</p>
            <a href="{{ route('admin.testimonials.create') }}" 
               class="inline-flex items-center px-8 py-4 border border-transparent text-base font-medium rounded-xl text-white bg-gradient-to-r from-success-500 to-success-600 hover:from-success-600 hover:to-success-700 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
                <i class="fas fa-plus mr-3"></i>
                إضافة شهادة جديدة
            </a>
        </div>
    @endif
</div>
@endsection
