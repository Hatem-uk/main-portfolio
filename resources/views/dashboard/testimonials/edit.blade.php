@extends('dashboard.layout')

@section('title', 'تعديل الشهادة')
@section('page-title', 'تعديل الشهادة')
@section('page-description', 'تعديل بيانات الشهادة المحددة')

@section('content')
<div class="space-y-10 animate-fade-in">
    <!-- Header -->
    <div class="glass-card rounded-3xl p-8 border border-gray-100 relative overflow-hidden">
        <!-- Animated Background -->
        <div class="absolute inset-0 bg-gradient-to-r from-warning-500 via-orange-500 to-warning-600 opacity-5"></div>
        
        <!-- Floating Elements -->
        <div class="absolute top-4 right-4 w-16 h-16 bg-white/10 rounded-full floating-element"></div>
        <div class="absolute bottom-4 left-4 w-12 h-12 bg-white/5 rounded-full floating-element" style="animation-delay: -2s;"></div>
        
        <div class="relative z-10">
            <div class="flex items-center space-x-6">
                <a href="{{ route('admin.testimonials.index') }}" 
                   class="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center text-gray-600 hover:bg-white/30 hover:text-gray-800 transition-all duration-300 hover:scale-110 glow-on-hover">
                    <i class="fas fa-arrow-right text-lg"></i>
                </a>
                <div class="flex items-center space-x-6">
                    <div class="w-16 h-16 bg-gradient-to-r from-warning-500 to-warning-600 rounded-2xl flex items-center justify-center shadow-glow shimmer-effect">
                        <i class="fas fa-edit text-white text-2xl"></i>
                    </div>
                    <div>
                        <h1 class="text-3xl font-bold text-gray-900 gradient-text">تعديل الشهادة</h1>
                        <p class="text-sm text-gray-600 mt-2 flex items-center">
                            <i class="fas fa-info-circle mr-2 text-warning-500"></i>
                            تعديل بيانات الشهادة: {{ $testimonial->client_name }}
                        </p>
                    </div>
                </div>
            </div>
        </div>
    </div>

    <!-- Form -->
    <form method="POST" action="{{ route('admin.testimonials.update', $testimonial) }}" enctype="multipart/form-data" class="space-y-10">
        @csrf
        @method('PUT')
        
        <div class="grid grid-cols-1 gap-10 lg:grid-cols-3">
            <!-- Main Content -->
            <div class="lg:col-span-2 space-y-10">
                <!-- Client Information -->
                <div class="glass-card rounded-3xl p-10 border border-gray-100 card-glow shimmer-effect">
                    <div class="flex items-center space-x-4 mb-8">
                        <div class="w-10 h-10 bg-gradient-to-r from-primary-500 to-primary-600 rounded-2xl flex items-center justify-center shadow-glow">
                            <i class="fas fa-user text-white text-lg"></i>
                        </div>
                        <h3 class="text-2xl font-bold text-gray-900 gradient-text">معلومات العميل</h3>
                    </div>
                    
                    <div class="space-y-8">
                        <!-- Client Name -->
                        <div class="group">
                            <label for="client_name" class="block text-sm font-bold text-gray-700 mb-3 flex items-center">
                                <i class="fas fa-user mr-2 text-primary-500"></i>
                                اسم العميل *
                            </label>
                            <input type="text" 
                                   name="client_name" 
                                   id="client_name" 
                                   value="{{ old('client_name', $testimonial->client_name) }}"
                                   class="w-full px-6 py-4 border-2 border-gray-200 rounded-2xl shadow-sm focus:ring-4 focus:ring-primary-500/20 focus:border-primary-500 transition-all duration-300 hover:border-primary-300 hover:shadow-lg @error('client_name') border-red-300 focus:ring-red-500/20 focus:border-red-500 @enderror"
                                   placeholder="أدخل اسم العميل أو الشركة"
                                   required>
                            @error('client_name')
                                <p class="mt-3 text-sm text-red-600 flex items-center animate-slide-in">
                                    <i class="fas fa-exclamation-circle mr-2"></i>
                                    {{ $message }}
                                </p>
                            @enderror
                        </div>

                        <!-- Testimonial Content -->
                        <div class="group">
                            <label for="content" class="block text-sm font-bold text-gray-700 mb-3 flex items-center">
                                <i class="fas fa-comment mr-2 text-primary-500"></i>
                                محتوى الشهادة *
                            </label>
                            <textarea name="content" 
                                      id="content" 
                                      rows="8"
                                      class="w-full px-6 py-4 border-2 border-gray-200 rounded-2xl shadow-sm focus:ring-4 focus:ring-primary-500/20 focus:border-primary-500 transition-all duration-300 hover:border-primary-300 hover:shadow-lg resize-none @error('content') border-red-300 focus:ring-red-500/20 focus:border-red-500 @enderror"
                                      placeholder="اكتب الشهادة هنا..."
                                      required>{{ old('content', $testimonial->content) }}</textarea>
                            <p class="mt-3 text-sm text-gray-500 flex items-center">
                                <i class="fas fa-info-circle mr-2 text-primary-500"></i>
                                يجب أن يكون المحتوى أكثر من 20 حرف
                            </p>
                            @error('content')
                                <p class="mt-3 text-sm text-red-600 flex items-center animate-slide-in">
                                    <i class="fas fa-exclamation-circle mr-2"></i>
                                    {{ $message }}
                                </p>
                            @enderror
                        </div>

                        <!-- Rating -->
                        <div class="group">
                            <label class="block text-sm font-bold text-gray-700 mb-3 flex items-center">
                                <i class="fas fa-star mr-2 text-primary-500"></i>
                                التقييم *
                            </label>
                            <div class="flex items-center space-x-4" x-data="{ rating: {{ old('rating', $testimonial->rating) }} }">
                                <div class="flex items-center space-x-2">
                                    @for($i = 1; $i <= 5; $i++)
                                        <button type="button" 
                                                @click="rating = {{ $i }}"
                                                class="p-2 transition-all duration-300 hover:scale-110"
                                                :class="rating >= {{ $i }} ? 'text-yellow-400' : 'text-gray-300'">
                                            <i class="fas fa-star text-2xl"></i>
                                        </button>
                                    @endfor
                                </div>
                                <input type="hidden" name="rating" x-model="rating">
                                <span class="text-lg font-bold text-gray-700" x-text="rating + ' من 5'"></span>
                            </div>
                            @error('rating')
                                <p class="mt-3 text-sm text-red-600 flex items-center animate-slide-in">
                                    <i class="fas fa-exclamation-circle mr-2"></i>
                                    {{ $message }}
                                </p>
                            @enderror
                        </div>
                    </div>
                </div>

                <!-- Current Logo -->
                @if($testimonial->client_logo)
                <div class="glass-card rounded-3xl p-10 border border-gray-100 card-glow shimmer-effect">
                    <div class="flex items-center space-x-4 mb-8">
                        <div class="w-10 h-10 bg-gradient-to-r from-green-500 to-green-600 rounded-2xl flex items-center justify-center shadow-glow">
                            <i class="fas fa-image text-white text-lg"></i>
                        </div>
                        <h3 class="text-2xl font-bold text-gray-900 gradient-text">الشعار الحالي</h3>
                    </div>
                    
                    <div class="flex items-center space-x-6">
                        <div class="w-24 h-24 rounded-2xl overflow-hidden border-4 border-green-200 shadow-lg">
                            <img src="{{ asset('storage/' . $testimonial->client_logo) }}" 
                                 alt="شعار العميل الحالي"
                                 class="w-full h-full object-cover">
                        </div>
                        <div class="flex-1">
                            <p class="text-lg font-bold text-gray-800">{{ $testimonial->client_name }}</p>
                            <p class="text-sm text-gray-500 mt-1">الشعار الحالي</p>
                            <button type="button" 
                                    onclick="removeCurrentLogo()"
                                    class="mt-3 px-4 py-2 bg-red-500 text-white rounded-xl hover:bg-red-600 transition-all duration-300 hover:scale-105">
                                <i class="fas fa-trash mr-2"></i>
                                حذف الشعار الحالي
                            </button>
                        </div>
                    </div>
                    
                    <!-- Hidden input to keep current logo -->
                    <input type="hidden" name="current_logo" value="{{ $testimonial->client_logo }}" id="current-logo">
                </div>
                @endif

                <!-- Client Logo Upload -->
                <div class="glass-card rounded-3xl p-10 border border-gray-100 card-glow shimmer-effect">
                    <div class="flex items-center space-x-4 mb-8">
                        <div class="w-10 h-10 bg-gradient-to-r from-purple-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-glow">
                            <i class="fas fa-upload text-white text-lg"></i>
                        </div>
                        <h3 class="text-2xl font-bold text-gray-900 gradient-text">{{ $testimonial->client_logo ? 'تغيير الشعار' : 'رفع شعار العميل' }}</h3>
                    </div>
                    
                    <div class="space-y-6">
                        <!-- Image Preview -->
                        <div id="logo-preview" class="hidden mb-6 p-6 bg-gradient-to-r from-green-50 to-blue-50 rounded-2xl border-2 border-green-200 shadow-lg">
                            <div class="flex items-center justify-between mb-4">
                                <div class="flex items-center space-x-3">
                                    <div class="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                                    <span class="text-lg font-bold text-gray-700">معاينة الصورة الجديدة:</span>
                                </div>
                                <button type="button" 
                                        onclick="removeLogo()"
                                        class="px-4 py-2 bg-red-500 text-white rounded-xl hover:bg-red-600 transition-all duration-300 hover:scale-105">
                                    <i class="fas fa-trash mr-2"></i>
                                    حذف الصورة
                                </button>
                            </div>
                            <div class="flex items-center space-x-6">
                                <div class="w-24 h-24 rounded-2xl overflow-hidden border-4 border-green-200 shadow-lg">
                                    <img id="preview-image" src="" alt="معاينة الصورة" class="w-full h-full object-cover">
                                </div>
                                <div class="flex-1">
                                    <p id="file-name" class="text-lg font-bold text-gray-800"></p>
                                    <p id="file-size" class="text-sm text-gray-500"></p>
                                    <div class="flex items-center mt-2">
                                        <div class="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
                                        <span class="text-sm text-green-600 font-bold">جاهز للرفع</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                        
                        <!-- Upload Area -->
                        <div class="border-2 border-dashed border-gray-300 rounded-3xl p-12 hover:border-primary-400 hover:bg-primary-50/50 transition-all duration-300 group">
                            <div class="text-center">
                                <div class="w-20 h-20 bg-gradient-to-r from-primary-100 to-primary-200 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                                    <i class="fas fa-upload text-primary-500 text-3xl"></i>
                                </div>
                                <div class="text-lg text-gray-600">
                                    <label for="client_logo" class="cursor-pointer group-hover:text-primary-600 transition-colors duration-300">
                                        <span class="font-bold text-primary-600 hover:text-primary-700">اضغط لرفع شعار جديد</span>
                                        <input id="client_logo" 
                                               name="client_logo" 
                                               type="file" 
                                               accept="image/*"
                                               class="sr-only"
                                               onchange="handleLogoChange(this)">
                                    </label>
                                    <p class="text-gray-500 mt-3">أو اسحب الصورة هنا</p>
                                </div>
                                <p class="text-sm text-gray-500 mt-4 flex items-center justify-center">
                                    <i class="fas fa-info-circle mr-2"></i>
                                    PNG, JPG, GIF حتى 2MB
                                </p>
                            </div>
                        </div>
                        @error('client_logo')
                            <p class="text-sm text-red-600 flex items-center animate-slide-in">
                                <i class="fas fa-exclamation-circle mr-2"></i>
                                {{ $message }}
                            </p>
                        @enderror
                    </div>
                </div>
            </div>

            <!-- Sidebar -->
            <div class="space-y-10">
                <!-- Preview -->
                <div class="glass-card rounded-3xl p-10 border border-gray-100 card-glow shimmer-effect">
                    <div class="flex items-center space-x-4 mb-8">
                        <div class="w-10 h-10 bg-gradient-to-r from-info-500 to-info-600 rounded-2xl flex items-center justify-center shadow-glow">
                            <i class="fas fa-eye text-white text-lg"></i>
                        </div>
                        <h3 class="text-2xl font-bold text-gray-900 gradient-text">معاينة الشهادة</h3>
                    </div>
                    
                    <div class="border-2 border-gray-200 rounded-2xl p-6 bg-gradient-to-r from-gray-50 to-gray-100">
                        <div class="flex items-center">
                            <div class="flex-shrink-0 h-16 w-16">
                                <div id="preview-avatar" class="h-16 w-16 rounded-full bg-gray-200 flex items-center justify-center border-4 border-white shadow-lg">
                                    @if($testimonial->client_logo)
                                        <img src="{{ asset('storage/' . $testimonial->client_logo) }}" alt="شعار العميل" class="h-16 w-16 rounded-full object-cover">
                                    @else
                                        <i class="fas fa-user text-gray-400 text-xl"></i>
                                    @endif
                                </div>
                            </div>
                            <div class="mr-4">
                                <p id="preview-name" class="text-lg font-bold text-gray-900">{{ $testimonial->client_name }}</p>
                                <div class="flex items-center mt-2">
                                    <div id="preview-stars" class="flex">
                                        @for($i = 1; $i <= 5; $i++)
                                            <i class="fas fa-star text-sm {{ $i <= $testimonial->rating ? 'text-yellow-400' : 'text-gray-300' }}"></i>
                                        @endfor
                                    </div>
                                </div>
                            </div>
                        </div>
                        <p id="preview-content" class="mt-4 text-sm text-gray-600 leading-relaxed">{{ $testimonial->content }}</p>
                    </div>
                </div>

                <!-- Actions -->
                <div class="glass-card rounded-3xl p-10 border border-gray-100 card-glow shimmer-effect">
                    <div class="space-y-6">
                        <button type="submit" 
                                class="w-full flex justify-center items-center py-6 px-8 border border-transparent rounded-2xl shadow-glow-lg text-lg font-bold text-white bg-gradient-to-r from-warning-500 to-warning-600 hover:from-warning-600 hover:to-warning-700 focus:outline-none focus:ring-4 focus:ring-offset-2 focus:ring-warning-500 transition-all duration-300 hover:scale-105 hover:shadow-glow-lg">
                            <i class="fas fa-save mr-4 text-xl"></i>
                            حفظ التعديلات
                        </button>

                        <a href="{{ route('admin.testimonials.index') }}" 
                           class="w-full flex justify-center items-center py-6 px-8 border-2 border-gray-300 rounded-2xl shadow-sm text-lg font-bold text-gray-700 bg-white hover:bg-gray-50 hover:border-primary-400 hover:text-primary-600 focus:outline-none focus:ring-4 focus:ring-offset-2 focus:ring-primary-500 transition-all duration-300 hover:scale-105">
                            <i class="fas fa-times mr-4 text-xl"></i>
                            إلغاء
                        </a>
                    </div>
                </div>

                <!-- Tips -->
                <div class="glass-card rounded-3xl p-8 border border-blue-200 bg-gradient-to-r from-blue-50 to-blue-100">
                    <div class="flex items-center space-x-4 mb-6">
                        <div class="w-10 h-10 bg-gradient-to-r from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center shadow-glow">
                            <i class="fas fa-lightbulb text-white text-lg"></i>
                        </div>
                        <h4 class="text-lg font-bold text-blue-900">نصائح للتعديل</h4>
                    </div>
                    <ul class="text-sm text-blue-700 space-y-3">
                        <li class="flex items-start">
                            <i class="fas fa-check-circle text-blue-500 mt-1 mr-3"></i>
                            يمكنك تغيير الشعار بالنقر على زر "تغيير الشعار"
                        </li>
                        <li class="flex items-start">
                            <i class="fas fa-check-circle text-blue-500 mt-1 mr-3"></i>
                            الشعار الجديد سيحل محل الشعار الحالي
                        </li>
                        <li class="flex items-start">
                            <i class="fas fa-check-circle text-blue-500 mt-1 mr-3"></i>
                            احفظ التعديلات قبل الانتقال لصفحة أخرى
                        </li>
                        <li class="flex items-start">
                            <i class="fas fa-check-circle text-blue-500 mt-1 mr-3"></i>
                            يمكنك تعديل التقييم في أي وقت
                        </li>
                    </ul>
                </div>
            </div>
        </div>
    </form>
</div>

@push('scripts')
<script>
function handleLogoChange(input) {
    if (input.files && input.files[0]) {
        const file = input.files[0];
        const reader = new FileReader();
        
        reader.onload = function(e) {
            // Show preview
            document.getElementById('logo-preview').classList.remove('hidden');
            document.getElementById('preview-image').src = e.target.result;
            document.getElementById('file-name').textContent = file.name;
            document.getElementById('file-size').textContent = (file.size / 1024 / 1024).toFixed(2) + ' MB';
            
            // Update preview avatar
            document.getElementById('preview-avatar').innerHTML = '<img src="' + e.target.result + '" alt="شعار العميل" class="h-16 w-16 rounded-full object-cover border-4 border-white shadow-lg">';
        };
        
        reader.readAsDataURL(file);
    }
}

function removeLogo() {
    document.getElementById('client_logo').value = '';
    document.getElementById('logo-preview').classList.add('hidden');
    
    // Reset to current logo or default
    const currentLogo = document.getElementById('current-logo');
    if (currentLogo && currentLogo.value) {
        document.getElementById('preview-avatar').innerHTML = '<img src="{{ asset("storage/" . $testimonial->client_logo) }}" alt="شعار العميل" class="h-16 w-16 rounded-full object-cover border-4 border-white shadow-lg">';
    } else {
        document.getElementById('preview-avatar').innerHTML = '<i class="fas fa-user text-gray-400 text-xl"></i>';
    }
}

function removeCurrentLogo() {
    if (confirm('هل أنت متأكد من حذف الشعار الحالي؟')) {
        document.getElementById('current-logo').remove();
        document.querySelector('.glass-card:has(#current-logo)').style.display = 'none';
    }
}

// Update preview on input change
document.addEventListener('DOMContentLoaded', function() {
    const clientNameInput = document.getElementById('client_name');
    const contentInput = document.getElementById('content');
    const ratingInputs = document.querySelectorAll('button[type="button"]');
    
    clientNameInput.addEventListener('input', function() {
        document.getElementById('preview-name').textContent = this.value || 'اسم العميل';
    });
    
    contentInput.addEventListener('input', function() {
        document.getElementById('preview-content').textContent = this.value || 'محتوى الشهادة سيظهر هنا...';
    });
    
    ratingInputs.forEach((button, index) => {
        button.addEventListener('click', function() {
            const rating = index + 1;
            const stars = document.getElementById('preview-stars');
            stars.innerHTML = '';
            
            for (let i = 1; i <= 5; i++) {
                const star = document.createElement('i');
                star.className = 'fas fa-star text-sm';
                star.classList.add(i <= rating ? 'text-yellow-400' : 'text-gray-300');
                stars.appendChild(star);
            }
        });
    });
});
</script>
@endpush
@endsection
