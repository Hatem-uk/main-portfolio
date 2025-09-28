@extends('dashboard.layout')

@section('title', 'تعديل المشروع')
@section('page-title', 'تعديل المشروع')
@section('page-description', 'تعديل بيانات المشروع المحدد')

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
                <a href="{{ route('admin.projects.index') }}" 
                   class="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center text-gray-600 hover:bg-white/30 hover:text-gray-800 transition-all duration-300 hover:scale-110 glow-on-hover">
                    <i class="fas fa-arrow-right text-lg"></i>
                </a>
                <div class="flex items-center space-x-6">
                    <div class="w-16 h-16 bg-gradient-to-r from-warning-500 to-warning-600 rounded-2xl flex items-center justify-center shadow-glow shimmer-effect">
                        <i class="fas fa-edit text-white text-2xl"></i>
                    </div>
                    <div>
                        <h1 class="text-3xl font-bold text-gray-900 gradient-text">تعديل المشروع</h1>
                        <p class="text-sm text-gray-600 mt-2 flex items-center">
                            <i class="fas fa-info-circle mr-2 text-warning-500"></i>
                            تعديل بيانات المشروع: {{ $project->title }}
                        </p>
                    </div>
                </div>
            </div>
        </div>
    </div>

    <!-- Form -->
    <form method="POST" action="{{ route('admin.projects.update', $project) }}" enctype="multipart/form-data" class="space-y-10">
        @csrf
        @method('PUT')
        
        <div class="grid grid-cols-1 gap-10 lg:grid-cols-3">
            <!-- Main Content -->
            <div class="lg:col-span-2 space-y-10">
                <!-- Basic Information -->
                <div class="glass-card rounded-3xl p-10 border border-gray-100 card-glow shimmer-effect">
                    <div class="flex items-center space-x-4 mb-8">
                        <div class="w-10 h-10 bg-gradient-to-r from-primary-500 to-primary-600 rounded-2xl flex items-center justify-center shadow-glow">
                            <i class="fas fa-info text-white text-lg"></i>
                        </div>
                        <h3 class="text-2xl font-bold text-gray-900 gradient-text">المعلومات الأساسية</h3>
                    </div>
                    
                    <div class="space-y-8">
                        <!-- Project Title -->
                        <div class="group">
                            <label for="title" class="block text-sm font-bold text-gray-700 mb-3 flex items-center">
                                <i class="fas fa-heading mr-2 text-primary-500"></i>
                                عنوان المشروع *
                            </label>
                            <input type="text" 
                                   name="title" 
                                   id="title" 
                                   value="{{ old('title', $project->title) }}"
                                   class="w-full px-6 py-4 border-2 border-gray-200 rounded-2xl shadow-sm focus:ring-4 focus:ring-primary-500/20 focus:border-primary-500 transition-all duration-300 hover:border-primary-300 hover:shadow-lg @error('title') border-red-300 focus:ring-red-500/20 focus:border-red-500 @enderror"
                                   placeholder="أدخل عنوان المشروع"
                                   required>
                            @error('title')
                                <p class="mt-3 text-sm text-red-600 flex items-center animate-slide-in">
                                    <i class="fas fa-exclamation-circle mr-2"></i>
                                    {{ $message }}
                                </p>
                            @enderror
                        </div>

                        <!-- Short Description -->
                        <div class="group">
                            <label for="short_description" class="block text-sm font-bold text-gray-700 mb-3 flex items-center">
                                <i class="fas fa-align-right mr-2 text-primary-500"></i>
                                وصف مختصر *
                            </label>
                            <textarea name="short_description" 
                                      id="short_description" 
                                      rows="4"
                                      class="w-full px-6 py-4 border-2 border-gray-200 rounded-2xl shadow-sm focus:ring-4 focus:ring-primary-500/20 focus:border-primary-500 transition-all duration-300 hover:border-primary-300 hover:shadow-lg resize-none @error('short_description') border-red-300 focus:ring-red-500/20 focus:border-red-500 @enderror"
                                      placeholder="وصف مختصر للمشروع">{{ old('short_description', $project->short_description) }}</textarea>
                            @error('short_description')
                                <p class="mt-3 text-sm text-red-600 flex items-center animate-slide-in">
                                    <i class="fas fa-exclamation-circle mr-2"></i>
                                    {{ $message }}
                                </p>
                            @enderror
                        </div>

                        <!-- Full Description -->
                        <div class="group">
                            <label for="description" class="block text-sm font-bold text-gray-700 mb-3 flex items-center">
                                <i class="fas fa-file-alt mr-2 text-primary-500"></i>
                                الوصف الكامل *
                            </label>
                            <textarea name="description" 
                                      id="description" 
                                      rows="8"
                                      class="w-full px-6 py-4 border-2 border-gray-200 rounded-2xl shadow-sm focus:ring-4 focus:ring-primary-500/20 focus:border-primary-500 transition-all duration-300 hover:border-primary-300 hover:shadow-lg resize-none @error('description') border-red-300 focus:ring-red-500/20 focus:border-red-500 @enderror"
                                      placeholder="وصف مفصل للمشروع">{{ old('description', $project->description) }}</textarea>
                            @error('description')
                                <p class="mt-3 text-sm text-red-600 flex items-center animate-slide-in">
                                    <i class="fas fa-exclamation-circle mr-2"></i>
                                    {{ $message }}
                                </p>
                            @enderror
                        </div>

                        <!-- Technologies -->
                        <div class="group">
                            <label for="technologies" class="block text-sm font-bold text-gray-700 mb-3 flex items-center">
                                <i class="fas fa-code mr-2 text-primary-500"></i>
                                التقنيات المستخدمة
                            </label>
                            <div class="space-y-4">
                                <!-- Technology Input -->
                                <div class="flex space-x-3">
                                    <input type="text" 
                                           id="tech-input"
                                           class="flex-1 px-6 py-4 border-2 border-gray-200 rounded-2xl shadow-sm focus:ring-4 focus:ring-primary-500/20 focus:border-primary-500 transition-all duration-300 hover:border-primary-300 hover:shadow-lg"
                                           placeholder="أدخل تقنية جديدة">
                                    <button type="button" 
                                            id="add-tech"
                                            class="px-6 py-4 bg-gradient-to-r from-primary-500 to-primary-600 text-white rounded-2xl hover:from-primary-600 hover:to-primary-700 transition-all duration-300 hover:scale-105 shadow-lg">
                                        <i class="fas fa-plus"></i>
                                    </button>
                                </div>
                                
                                <!-- Technologies Display -->
                                <div id="technologies-display" class="flex flex-wrap gap-3 min-h-[60px] p-4 bg-gray-50 rounded-2xl border-2 border-dashed border-gray-200">
                                    <div class="text-gray-500 text-sm flex items-center">
                                        <i class="fas fa-info-circle mr-2"></i>
                                        لا توجد تقنيات مضافة بعد
                                    </div>
                                </div>
                                
                                <!-- Hidden Input for Form Submission -->
                                <input type="hidden" 
                                       name="technologies" 
                                       id="technologies-hidden"
                                       value="{{ is_array(old('technologies')) ? json_encode(old('technologies')) : (old('technologies') ?: json_encode($project->technologies ?? [])) }}">
                            </div>
                            @error('technologies')
                                <p class="mt-3 text-sm text-red-600 flex items-center animate-slide-in">
                                    <i class="fas fa-exclamation-circle mr-2"></i>
                                    {{ $message }}
                                </p>
                            @enderror
                        </div>
                    </div>
                </div>

                <!-- Project Details -->
                <div class="glass-card rounded-3xl p-10 border border-gray-100 card-glow shimmer-effect">
                    <div class="flex items-center space-x-4 mb-8">
                        <div class="w-10 h-10 bg-gradient-to-r from-warning-500 to-warning-600 rounded-2xl flex items-center justify-center shadow-glow">
                            <i class="fas fa-cog text-white text-lg"></i>
                        </div>
                        <h3 class="text-2xl font-bold text-gray-900 gradient-text">تفاصيل المشروع</h3>
                    </div>
                    
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <!-- Project Link -->
                        <div class="group">
                            <label for="link" class="block text-sm font-bold text-gray-700 mb-3 flex items-center">
                                <i class="fas fa-link mr-2 text-warning-500"></i>
                                رابط المشروع
                            </label>
                            <input type="url" 
                                   name="link" 
                                   id="link"
                                   value="{{ old('link', $project->link) }}"
                                   class="w-full px-6 py-4 border-2 border-gray-200 rounded-2xl shadow-sm focus:ring-4 focus:ring-warning-500/20 focus:border-warning-500 transition-all duration-300 hover:border-warning-300 hover:shadow-lg @error('link') border-red-300 focus:ring-red-500/20 focus:border-red-500 @enderror"
                                   placeholder="https://example.com">
                            @error('link')
                                <p class="mt-3 text-sm text-red-600 flex items-center animate-slide-in">
                                    <i class="fas fa-exclamation-circle mr-2"></i>
                                    {{ $message }}
                                </p>
                            @enderror
                        </div>

                        <!-- GitHub Link -->
                        <div class="group">
                            <label for="github" class="block text-sm font-bold text-gray-700 mb-3 flex items-center">
                                <i class="fab fa-github mr-2 text-warning-500"></i>
                                رابط GitHub
                            </label>
                            <input type="url" 
                                   name="github" 
                                   id="github"
                                   value="{{ old('github', $project->github) }}"
                                   class="w-full px-6 py-4 border-2 border-gray-200 rounded-2xl shadow-sm focus:ring-4 focus:ring-warning-500/20 focus:border-warning-500 transition-all duration-300 hover:border-warning-300 hover:shadow-lg @error('github') border-red-300 focus:ring-red-500/20 focus:border-red-500 @enderror"
                                   placeholder="https://github.com/username/repo">
                            @error('github')
                                <p class="mt-3 text-sm text-red-600 flex items-center animate-slide-in">
                                    <i class="fas fa-exclamation-circle mr-2"></i>
                                    {{ $message }}
                                </p>
                            @enderror
                        </div>

                        <!-- Status -->
                        <div class="group">
                            <label for="status" class="block text-sm font-bold text-gray-700 mb-3 flex items-center">
                                <i class="fas fa-flag mr-2 text-warning-500"></i>
                                حالة المشروع
                            </label>
                            <select name="status" 
                                    id="status"
                                    class="w-full px-6 py-4 border-2 border-gray-200 rounded-2xl shadow-sm focus:ring-4 focus:ring-warning-500/20 focus:border-warning-500 transition-all duration-300 hover:border-warning-300 hover:shadow-lg @error('status') border-red-300 focus:ring-red-500/20 focus:border-red-500 @enderror">
                                <option value="completed" {{ old('status', $project->status) === 'completed' ? 'selected' : '' }}>مكتمل</option>
                                <option value="in-progress" {{ old('status', $project->status) === 'in-progress' ? 'selected' : '' }}>قيد التطوير</option>
                                <option value="paused" {{ old('status', $project->status) === 'paused' ? 'selected' : '' }}>متوقف</option>
                            </select>
                            @error('status')
                                <p class="mt-3 text-sm text-red-600 flex items-center animate-slide-in">
                                    <i class="fas fa-exclamation-circle mr-2"></i>
                                    {{ $message }}
                                </p>
                            @enderror
                        </div>

                        <!-- Duration -->
                        <div class="group">
                            <label for="duration" class="block text-sm font-bold text-gray-700 mb-3 flex items-center">
                                <i class="fas fa-clock mr-2 text-warning-500"></i>
                                مدة المشروع
                            </label>
                            <input type="text" 
                                   name="duration" 
                                   id="duration"
                                   value="{{ old('duration', $project->duration) }}"
                                   class="w-full px-6 py-4 border-2 border-gray-200 rounded-2xl shadow-sm focus:ring-4 focus:ring-warning-500/20 focus:border-warning-500 transition-all duration-300 hover:border-warning-300 hover:shadow-lg @error('duration') border-red-300 focus:ring-red-500/20 focus:border-red-500 @enderror"
                                   placeholder="3 أشهر">
                            @error('duration')
                                <p class="mt-3 text-sm text-red-600 flex items-center animate-slide-in">
                                    <i class="fas fa-exclamation-circle mr-2"></i>
                                    {{ $message }}
                                </p>
                            @enderror
                        </div>

                        <!-- Team Size -->
                        <div class="group">
                            <label for="team_size" class="block text-sm font-bold text-gray-700 mb-3 flex items-center">
                                <i class="fas fa-users mr-2 text-warning-500"></i>
                                حجم الفريق
                            </label>
                            <input type="text" 
                                   name="team_size" 
                                   id="team_size"
                                   value="{{ old('team_size', $project->team_size) }}"
                                   class="w-full px-6 py-4 border-2 border-gray-200 rounded-2xl shadow-sm focus:ring-4 focus:ring-warning-500/20 focus:border-warning-500 transition-all duration-300 hover:border-warning-300 hover:shadow-lg @error('team_size') border-red-300 focus:ring-red-500/20 focus:border-red-500 @enderror"
                                   placeholder="5 أشخاص">
                            @error('team_size')
                                <p class="mt-3 text-sm text-red-600 flex items-center animate-slide-in">
                                    <i class="fas fa-exclamation-circle mr-2"></i>
                                    {{ $message }}
                                </p>
                            @enderror
                        </div>
                    </div>
                </div>

                <!-- Project Details Extended -->
                <div class="glass-card rounded-3xl p-10 border border-gray-100 card-glow shimmer-effect">
                    <div class="flex items-center space-x-4 mb-8">
                        <div class="w-10 h-10 bg-gradient-to-r from-indigo-500 to-indigo-600 rounded-2xl flex items-center justify-center shadow-glow">
                            <i class="fas fa-list text-white text-lg"></i>
                        </div>
                        <h3 class="text-2xl font-bold text-gray-900 gradient-text">تفاصيل إضافية</h3>
                    </div>
                    
                    <div class="space-y-8">
                        <!-- Features -->
                        <div class="group">
                            <label for="features" class="block text-sm font-bold text-gray-700 mb-3 flex items-center">
                                <i class="fas fa-star mr-2 text-indigo-500"></i>
                                المميزات الرئيسية
                            </label>
                            <div class="space-y-4">
                                <div class="flex space-x-3">
                                    <input type="text" 
                                           id="feature-input"
                                           class="flex-1 px-6 py-4 border-2 border-gray-200 rounded-2xl shadow-sm focus:ring-4 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all duration-300 hover:border-indigo-300 hover:shadow-lg"
                                           placeholder="أدخل ميزة جديدة">
                                    <button type="button" 
                                            id="add-feature"
                                            class="px-6 py-4 bg-gradient-to-r from-indigo-500 to-indigo-600 text-white rounded-2xl hover:from-indigo-600 hover:to-indigo-700 transition-all duration-300 hover:scale-105 shadow-lg">
                                        <i class="fas fa-plus"></i>
                                    </button>
                                </div>
                                
                                <div id="features-display" class="flex flex-wrap gap-3 min-h-[60px] p-4 bg-gray-50 rounded-2xl border-2 border-dashed border-gray-200">
                                    <div class="text-gray-500 text-sm flex items-center">
                                        <i class="fas fa-info-circle mr-2"></i>
                                        لا توجد مميزات مضافة بعد
                                    </div>
                                </div>
                                
                                <input type="hidden" 
                                       name="features" 
                                       id="features-hidden"
                                       value="{{ is_array(old('features')) ? json_encode(old('features')) : (old('features') ?: json_encode($project->features ?? [])) }}">
                            </div>
                            @error('features')
                                <p class="mt-3 text-sm text-red-600 flex items-center animate-slide-in">
                                    <i class="fas fa-exclamation-circle mr-2"></i>
                                    {{ $message }}
                                </p>
                            @enderror
                        </div>

                        <!-- Challenges -->
                        <div class="group">
                            <label for="challenges" class="block text-sm font-bold text-gray-700 mb-3 flex items-center">
                                <i class="fas fa-exclamation-triangle mr-2 text-indigo-500"></i>
                                التحديات
                            </label>
                            <div class="space-y-4">
                                <div class="flex space-x-3">
                                    <input type="text" 
                                           id="challenge-input"
                                           class="flex-1 px-6 py-4 border-2 border-gray-200 rounded-2xl shadow-sm focus:ring-4 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all duration-300 hover:border-indigo-300 hover:shadow-lg"
                                           placeholder="أدخل تحدياً جديداً">
                                    <button type="button" 
                                            id="add-challenge"
                                            class="px-6 py-4 bg-gradient-to-r from-indigo-500 to-indigo-600 text-white rounded-2xl hover:from-indigo-600 hover:to-indigo-700 transition-all duration-300 hover:scale-105 shadow-lg">
                                        <i class="fas fa-plus"></i>
                                    </button>
                                </div>
                                
                                <div id="challenges-display" class="flex flex-wrap gap-3 min-h-[60px] p-4 bg-gray-50 rounded-2xl border-2 border-dashed border-gray-200">
                                    <div class="text-gray-500 text-sm flex items-center">
                                        <i class="fas fa-info-circle mr-2"></i>
                                        لا توجد تحديات مضافة بعد
                                    </div>
                                </div>
                                
                                <input type="hidden" 
                                       name="challenges" 
                                       id="challenges-hidden"
                                       value="{{ is_array(old('challenges')) ? json_encode(old('challenges')) : (old('challenges') ?: json_encode($project->challenges ?? [])) }}">
                            </div>
                            @error('challenges')
                                <p class="mt-3 text-sm text-red-600 flex items-center animate-slide-in">
                                    <i class="fas fa-exclamation-circle mr-2"></i>
                                    {{ $message }}
                                </p>
                            @enderror
                        </div>

                        <!-- Solutions -->
                        <div class="group">
                            <label for="solutions" class="block text-sm font-bold text-gray-700 mb-3 flex items-center">
                                <i class="fas fa-lightbulb mr-2 text-indigo-500"></i>
                                الحلول
                            </label>
                            <div class="space-y-4">
                                <div class="flex space-x-3">
                                    <input type="text" 
                                           id="solution-input"
                                           class="flex-1 px-6 py-4 border-2 border-gray-200 rounded-2xl shadow-sm focus:ring-4 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all duration-300 hover:border-indigo-300 hover:shadow-lg"
                                           placeholder="أدخل حلاً جديداً">
                                    <button type="button" 
                                            id="add-solution"
                                            class="px-6 py-4 bg-gradient-to-r from-indigo-500 to-indigo-600 text-white rounded-2xl hover:from-indigo-600 hover:to-indigo-700 transition-all duration-300 hover:scale-105 shadow-lg">
                                        <i class="fas fa-plus"></i>
                                    </button>
                                </div>
                                
                                <div id="solutions-display" class="flex flex-wrap gap-3 min-h-[60px] p-4 bg-gray-50 rounded-2xl border-2 border-dashed border-gray-200">
                                    <div class="text-gray-500 text-sm flex items-center">
                                        <i class="fas fa-info-circle mr-2"></i>
                                        لا توجد حلول مضافة بعد
                                    </div>
                                </div>
                                
                                <input type="hidden" 
                                       name="solutions" 
                                       id="solutions-hidden"
                                       value="{{ is_array(old('solutions')) ? json_encode(old('solutions')) : (old('solutions') ?: json_encode($project->solutions ?? [])) }}">
                            </div>
                            @error('solutions')
                                <p class="mt-3 text-sm text-red-600 flex items-center animate-slide-in">
                                    <i class="fas fa-exclamation-circle mr-2"></i>
                                    {{ $message }}
                                </p>
                            @enderror
                        </div>

                        <!-- Results -->
                        <div class="group">
                            <label for="results" class="block text-sm font-bold text-gray-700 mb-3 flex items-center">
                                <i class="fas fa-trophy mr-2 text-indigo-500"></i>
                                النتائج
                            </label>
                            <div class="space-y-4">
                                <div class="flex space-x-3">
                                    <input type="text" 
                                           id="result-input"
                                           class="flex-1 px-6 py-4 border-2 border-gray-200 rounded-2xl shadow-sm focus:ring-4 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all duration-300 hover:border-indigo-300 hover:shadow-lg"
                                           placeholder="أدخل نتيجة جديدة">
                                    <button type="button" 
                                            id="add-result"
                                            class="px-6 py-4 bg-gradient-to-r from-indigo-500 to-indigo-600 text-white rounded-2xl hover:from-indigo-600 hover:to-indigo-700 transition-all duration-300 hover:scale-105 shadow-lg">
                                        <i class="fas fa-plus"></i>
                                    </button>
                                </div>
                                
                                <div id="results-display" class="flex flex-wrap gap-3 min-h-[60px] p-4 bg-gray-50 rounded-2xl border-2 border-dashed border-gray-200">
                                    <div class="text-gray-500 text-sm flex items-center">
                                        <i class="fas fa-info-circle mr-2"></i>
                                        لا توجد نتائج مضافة بعد
                                    </div>
                                </div>
                                
                                <input type="hidden" 
                                       name="results" 
                                       id="results-hidden"
                                       value="{{ is_array(old('results')) ? json_encode(old('results')) : (old('results') ?: json_encode($project->results ?? [])) }}">
                            </div>
                            @error('results')
                                <p class="mt-3 text-sm text-red-600 flex items-center animate-slide-in">
                                    <i class="fas fa-exclamation-circle mr-2"></i>
                                    {{ $message }}
                                </p>
                            @enderror
                        </div>

                        <!-- Code Examples -->
                        <div class="group">
                            <label for="code_examples" class="block text-sm font-bold text-gray-700 mb-3 flex items-center">
                                <i class="fas fa-code mr-2 text-indigo-500"></i>
                                أمثلة الكود
                            </label>
                            <div class="space-y-4">
                                <div class="flex space-x-3">
                                    <input type="text" 
                                           id="code-input"
                                           class="flex-1 px-6 py-4 border-2 border-gray-200 rounded-2xl shadow-sm focus:ring-4 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all duration-300 hover:border-indigo-300 hover:shadow-lg"
                                           placeholder="أدخل مثال كود جديد">
                                    <button type="button" 
                                            id="add-code"
                                            class="px-6 py-4 bg-gradient-to-r from-indigo-500 to-indigo-600 text-white rounded-2xl hover:from-indigo-600 hover:to-indigo-700 transition-all duration-300 hover:scale-105 shadow-lg">
                                        <i class="fas fa-plus"></i>
                                    </button>
                                </div>
                                
                                <div id="code-display" class="flex flex-wrap gap-3 min-h-[60px] p-4 bg-gray-50 rounded-2xl border-2 border-dashed border-gray-200">
                                    <div class="text-gray-500 text-sm flex items-center">
                                        <i class="fas fa-info-circle mr-2"></i>
                                        لا توجد أمثلة كود مضافة بعد
                                    </div>
                                </div>
                                
                                <input type="hidden" 
                                       name="code_examples" 
                                       id="code-hidden"
                                       value="{{ is_array(old('code_examples')) ? json_encode(old('code_examples')) : (old('code_examples') ?: json_encode($project->code_examples ?? [])) }}">
                            </div>
                            @error('code_examples')
                                <p class="mt-3 text-sm text-red-600 flex items-center animate-slide-in">
                                    <i class="fas fa-exclamation-circle mr-2"></i>
                                    {{ $message }}
                                </p>
                            @enderror
                        </div>
                    </div>
                </div>

                <!-- Current Gallery -->
                @if($project->gallery && count($project->gallery) > 0)
                <div class="glass-card rounded-3xl p-10 border border-gray-100 card-glow shimmer-effect">
                    <div class="flex items-center space-x-4 mb-8">
                        <div class="w-10 h-10 bg-gradient-to-r from-green-500 to-green-600 rounded-2xl flex items-center justify-center shadow-glow">
                            <i class="fas fa-images text-white text-lg"></i>
                        </div>
                        <h3 class="text-2xl font-bold text-gray-900 gradient-text">الصور الحالية</h3>
                    </div>
                    
                    <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                        @foreach($project->gallery as $index => $image)
                        <div class="relative group">
                            <img src="{{ asset('storage/' . $image) }}" 
                                 alt="Gallery Image {{ $index + 1 }}"
                                 class="w-full h-32 object-cover rounded-xl shadow-lg group-hover:shadow-xl transition-all duration-300">
                            <div class="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-all duration-300 rounded-xl flex items-center justify-center">
                                <button type="button" 
                                        onclick="removeExistingImage({{ $index }})"
                                        class="opacity-0 group-hover:opacity-100 bg-red-500 text-white rounded-full w-8 h-8 flex items-center justify-center hover:bg-red-600 transition-all duration-300 hover:scale-110">
                                    <i class="fas fa-times text-sm"></i>
                                </button>
                            </div>
                        </div>
                        @endforeach
                    </div>
                    
                    <!-- Hidden inputs for existing images to keep -->
                    @foreach($project->gallery as $index => $image)
                    <input type="hidden" name="existing_gallery[]" value="{{ $image }}" id="existing-gallery-{{ $index }}">
                    @endforeach
                </div>
                @endif

                <!-- Gallery Upload -->
                <div class="glass-card rounded-3xl p-10 border border-gray-100 card-glow shimmer-effect">
                    <div class="flex items-center space-x-4 mb-8">
                        <div class="w-10 h-10 bg-gradient-to-r from-purple-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-glow">
                            <i class="fas fa-images text-white text-lg"></i>
                        </div>
                        <h3 class="text-2xl font-bold text-gray-900 gradient-text">إضافة صور جديدة</h3>
                    </div>
                    
                    <div class="space-y-6">
                        <!-- Upload Area -->
                        <div class="border-2 border-dashed border-gray-300 rounded-3xl p-12 hover:border-primary-400 hover:bg-primary-50/50 transition-all duration-300 group">
                            <div class="text-center">
                                <div class="w-20 h-20 bg-gradient-to-r from-primary-100 to-primary-200 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                                    <i class="fas fa-images text-primary-500 text-3xl"></i>
                                </div>
                                <div class="text-lg text-gray-600">
                                    <label for="gallery" class="cursor-pointer group-hover:text-primary-600 transition-colors duration-300">
                                        <span class="font-bold text-primary-600 hover:text-primary-700">اضغط لرفع الصور</span>
                                        <input id="gallery" 
                                               name="gallery[]" 
                                               type="file" 
                                               multiple 
                                               accept="image/*"
                                               class="sr-only">
                                    </label>
                                    <p class="text-gray-500 mt-3">أو اسحب الصور هنا</p>
                                </div>
                                <p class="text-sm text-gray-500 mt-4 flex items-center justify-center">
                                    <i class="fas fa-info-circle mr-2"></i>
                                    PNG, JPG, GIF حتى 2MB لكل صورة
                                </p>
                            </div>
                        </div>

                        <!-- Image Preview -->
                        <div id="image-preview" class="hidden">
                            <div class="flex items-center justify-between mb-4">
                                <h4 class="text-lg font-bold text-gray-700 flex items-center">
                                    <i class="fas fa-images mr-2 text-purple-500"></i>
                                    معاينة الصور الجديدة
                                </h4>
                                <button type="button" 
                                        id="clear-images"
                                        class="px-4 py-2 bg-red-500 text-white rounded-xl hover:bg-red-600 transition-all duration-300 hover:scale-105">
                                    <i class="fas fa-trash mr-2"></i>
                                    مسح الكل
                                </button>
                            </div>
                            <div id="preview-container" class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                                <!-- Images will be added here dynamically -->
                            </div>
                        </div>

                        @error('gallery')
                            <p class="text-sm text-red-600 flex items-center animate-slide-in">
                                <i class="fas fa-exclamation-circle mr-2"></i>
                                {{ $message }}
                            </p>
                        @enderror
                    </div>
                </div>

                <!-- Video Upload -->
                <div class="glass-card rounded-3xl p-10 border border-gray-100 card-glow shimmer-effect">
                    <div class="flex items-center space-x-4 mb-8">
                        <div class="w-10 h-10 bg-gradient-to-r from-red-500 to-red-600 rounded-2xl flex items-center justify-center shadow-glow">
                            <i class="fas fa-video text-white text-lg"></i>
                        </div>
                        <h3 class="text-2xl font-bold text-gray-900 gradient-text">الفيديو</h3>
                    </div>
                    
                    <div class="space-y-6">
                        <!-- Video URL -->
                        <div class="group">
                            <label for="video" class="block text-lg font-bold text-gray-700 mb-3 flex items-center">
                                <i class="fas fa-link mr-2 text-red-500"></i>
                                رابط الفيديو
                            </label>
                            <input type="url" 
                                   name="video" 
                                   id="video"
                                   value="{{ old('video', $project->video) }}"
                                   class="w-full px-6 py-4 border-2 border-gray-200 rounded-2xl shadow-sm focus:ring-4 focus:ring-red-500/20 focus:border-red-500 transition-all duration-300 hover:border-red-300 hover:shadow-lg @error('video') border-red-300 focus:ring-red-500/20 focus:border-red-500 @enderror"
                                   placeholder="https://www.youtube.com/watch?v=... أو https://vimeo.com/...">
                            <p class="mt-3 text-sm text-gray-500 flex items-center">
                                <i class="fas fa-info-circle mr-2 text-red-500"></i>
                                يمكنك إضافة رابط من YouTube أو Vimeo أو أي منصة فيديو أخرى
                            </p>
                            @error('video')
                                <p class="mt-3 text-sm text-red-600 flex items-center animate-slide-in">
                                    <i class="fas fa-exclamation-circle mr-2"></i>
                                    {{ $message }}
                                </p>
                            @enderror
                        </div>

                        <!-- Video Preview -->
                        <div id="video-preview" class="hidden">
                            <div class="flex items-center justify-between mb-4">
                                <h4 class="text-lg font-bold text-gray-700 flex items-center">
                                    <i class="fas fa-video mr-2 text-red-500"></i>
                                    معاينة الفيديو
                                </h4>
                                <button type="button" 
                                        id="clear-video"
                                        class="px-4 py-2 bg-red-500 text-white rounded-xl hover:bg-red-600 transition-all duration-300 hover:scale-105">
                                    <i class="fas fa-trash mr-2"></i>
                                    مسح الفيديو
                                </button>
                            </div>
                            <div id="video-preview-container" class="bg-gray-100 rounded-2xl p-4">
                                <!-- Video preview will be added here -->
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Sidebar -->
            <div class="space-y-10">
                <!-- Project Settings -->
                <div class="glass-card rounded-3xl p-10 border border-gray-100 card-glow shimmer-effect">
                    <div class="flex items-center space-x-4 mb-8">
                        <div class="w-10 h-10 bg-gradient-to-r from-success-500 to-success-600 rounded-2xl flex items-center justify-center shadow-glow">
                            <i class="fas fa-cog text-white text-lg"></i>
                        </div>
                        <h3 class="text-2xl font-bold text-gray-900 gradient-text">إعدادات المشروع</h3>
                    </div>
                    
                    <div class="space-y-8">
                        <!-- Featured Project -->
                        <div class="flex items-center justify-between p-6 bg-gradient-to-r from-gray-50 to-gray-100 rounded-2xl hover:from-primary-50 hover:to-primary-100 transition-all duration-300 group">
                            <div>
                                <label for="is_featured" class="text-lg font-bold text-gray-700 group-hover:text-primary-600 transition-colors">مشروع مميز</label>
                                <p class="text-sm text-gray-500 mt-1">عرض المشروع في المقدمة</p>
                            </div>
                            <input type="checkbox" 
                                   name="is_featured" 
                                   id="is_featured"
                                   value="1"
                                   {{ old('is_featured', $project->is_featured) ? 'checked' : '' }}
                                   class="h-6 w-6 text-primary-600 focus:ring-primary-500 border-gray-300 rounded-lg transition-all duration-300 hover:scale-110">
                        </div>

                        <!-- Sort Order -->
                        <div class="group">
                            <label for="sort_order" class="block text-lg font-bold text-gray-700 mb-3 flex items-center">
                                <i class="fas fa-sort mr-2 text-success-500"></i>
                                ترتيب العرض
                            </label>
                            <input type="number" 
                                   name="sort_order" 
                                   id="sort_order"
                                   value="{{ old('sort_order', $project->sort_order) }}"
                                   class="w-full px-6 py-4 border-2 border-gray-200 rounded-2xl shadow-sm focus:ring-4 focus:ring-success-500/20 focus:border-success-500 transition-all duration-300 hover:border-success-300 hover:shadow-lg @error('sort_order') border-red-300 focus:ring-red-500/20 focus:border-red-500 @enderror">
                            @error('sort_order')
                                <p class="mt-3 text-sm text-red-600 flex items-center animate-slide-in">
                                    <i class="fas fa-exclamation-circle mr-2"></i>
                                    {{ $message }}
                                </p>
                            @enderror
                        </div>

                        <!-- Published Date -->
                        <div class="group">
                            <label for="published_at" class="block text-lg font-bold text-gray-700 mb-3 flex items-center">
                                <i class="fas fa-calendar mr-2 text-success-500"></i>
                                تاريخ النشر
                            </label>
                            <input type="datetime-local" 
                                   name="published_at" 
                                   id="published_at"
                                   value="{{ old('published_at', $project->published_at ? $project->published_at->format('Y-m-d\TH:i') : '') }}"
                                   class="w-full px-6 py-4 border-2 border-gray-200 rounded-2xl shadow-sm focus:ring-4 focus:ring-success-500/20 focus:border-success-500 transition-all duration-300 hover:border-success-300 hover:shadow-lg @error('published_at') border-red-300 focus:ring-red-500/20 focus:border-red-500 @enderror">
                            <p class="mt-2 text-sm text-gray-500 flex items-center">
                                <i class="fas fa-info-circle mr-2 text-success-500"></i>
                                اتركه فارغاً للنشر فوراً
                            </p>
                            @error('published_at')
                                <p class="mt-3 text-sm text-red-600 flex items-center animate-slide-in">
                                    <i class="fas fa-exclamation-circle mr-2"></i>
                                    {{ $message }}
                                </p>
                            @enderror
                        </div>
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

                        <a href="{{ route('admin.projects.index') }}" 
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
                            يمكنك حذف الصور الحالية بالنقر على أيقونة الحذف
                        </li>
                        <li class="flex items-start">
                            <i class="fas fa-check-circle text-blue-500 mt-1 mr-3"></i>
                            الصور الجديدة ستضاف للصور الموجودة
                        </li>
                        <li class="flex items-start">
                            <i class="fas fa-check-circle text-blue-500 mt-1 mr-3"></i>
                            احفظ التعديلات قبل الانتقال لصفحة أخرى
                        </li>
                        <li class="flex items-start">
                            <i class="fas fa-check-circle text-blue-500 mt-1 mr-3"></i>
                            يمكنك تغيير حالة المشروع في أي وقت
                        </li>
                    </ul>
                </div>
            </div>
        </div>
    </form>
</div>

@push('scripts')
<script>
document.addEventListener('DOMContentLoaded', function() {
    // Technologies Management
    const techInput = document.getElementById('tech-input');
    const addTechBtn = document.getElementById('add-tech');
    const technologiesDisplay = document.getElementById('technologies-display');
    const technologiesHidden = document.getElementById('technologies-hidden');
    let technologies = [];

    // Load existing technologies from old input or project data
    if (technologiesHidden.value) {
        try {
            technologies = JSON.parse(technologiesHidden.value);
            updateTechnologiesDisplay();
        } catch (e) {
            // If it's a string, split by comma
            technologies = technologiesHidden.value.split(',').map(tech => tech.trim()).filter(tech => tech);
            updateTechnologiesDisplay();
        }
    }

    function updateTechnologiesDisplay() {
        if (technologies.length === 0) {
            technologiesDisplay.innerHTML = `
                <div class="text-gray-500 text-sm flex items-center">
                    <i class="fas fa-info-circle mr-2"></i>
                    لا توجد تقنيات مضافة بعد
                </div>
            `;
        } else {
            technologiesDisplay.innerHTML = technologies.map((tech, index) => `
                <div class="inline-flex items-center px-4 py-2 bg-gradient-to-r from-primary-100 to-primary-200 text-primary-800 rounded-xl shadow-sm hover:shadow-md transition-all duration-300 hover:scale-105">
                    <span class="text-sm font-medium">${tech}</span>
                    <button type="button" 
                            onclick="removeTechnology(${index})"
                            class="mr-2 text-primary-600 hover:text-red-500 transition-colors duration-200">
                        <i class="fas fa-times text-xs"></i>
                    </button>
                </div>
            `).join('');
        }
        technologiesHidden.value = JSON.stringify(technologies);
        console.log('Technologies updated:', technologies);
        console.log('Hidden input value:', technologiesHidden.value);
    }

    function addTechnology() {
        const tech = techInput.value.trim();
        if (tech && !technologies.includes(tech)) {
            technologies.push(tech);
            techInput.value = '';
            updateTechnologiesDisplay();
        }
    }

    function removeTechnology(index) {
        technologies.splice(index, 1);
        updateTechnologiesDisplay();
    }

    // Make functions global
    window.removeTechnology = removeTechnology;

    addTechBtn.addEventListener('click', addTechnology);
    techInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            e.preventDefault();
            addTechnology();
        }
    });

    // Image Preview Management
    const galleryInput = document.getElementById('gallery');
    const imagePreview = document.getElementById('image-preview');
    const previewContainer = document.getElementById('preview-container');
    const clearImagesBtn = document.getElementById('clear-images');
    let selectedFiles = [];

    function updateImagePreview() {
        if (selectedFiles.length === 0) {
            imagePreview.classList.add('hidden');
            return;
        }

        imagePreview.classList.remove('hidden');
        previewContainer.innerHTML = selectedFiles.map((file, index) => `
            <div class="relative group">
                <img src="${URL.createObjectURL(file)}" 
                     alt="Preview ${index + 1}"
                     class="w-full h-32 object-cover rounded-xl shadow-lg group-hover:shadow-xl transition-all duration-300">
                <div class="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-all duration-300 rounded-xl flex items-center justify-center">
                    <button type="button" 
                            onclick="removeImage(${index})"
                            class="opacity-0 group-hover:opacity-100 bg-red-500 text-white rounded-full w-8 h-8 flex items-center justify-center hover:bg-red-600 transition-all duration-300 hover:scale-110">
                        <i class="fas fa-times text-sm"></i>
                    </button>
                </div>
                <div class="mt-2 text-xs text-gray-600 text-center truncate">
                    ${file.name}
                </div>
            </div>
        `).join('');
    }

    function removeImage(index) {
        selectedFiles.splice(index, 1);
        updateImagePreview();
        updateFileInput();
    }

    function updateFileInput() {
        const dt = new DataTransfer();
        selectedFiles.forEach(file => dt.items.add(file));
        galleryInput.files = dt.files;
    }

    // Make functions global
    window.removeImage = removeImage;

    galleryInput.addEventListener('change', function(e) {
        selectedFiles = Array.from(e.target.files);
        updateImagePreview();
    });

    clearImagesBtn.addEventListener('click', function() {
        selectedFiles = [];
        updateImagePreview();
        updateFileInput();
    });

    // Drag and Drop functionality for images
    const uploadArea = document.querySelector('.border-dashed');
    
    uploadArea.addEventListener('dragover', function(e) {
        e.preventDefault();
        uploadArea.classList.add('border-primary-400', 'bg-primary-50');
    });

    uploadArea.addEventListener('dragleave', function(e) {
        e.preventDefault();
        uploadArea.classList.remove('border-primary-400', 'bg-primary-50');
    });

    uploadArea.addEventListener('drop', function(e) {
        e.preventDefault();
        uploadArea.classList.remove('border-primary-400', 'bg-primary-50');
        
        const files = Array.from(e.dataTransfer.files).filter(file => file.type.startsWith('image/'));
        selectedFiles = [...selectedFiles, ...files];
        updateImagePreview();
        updateFileInput();
    });

    // Remove existing image functionality
    function removeExistingImage(index) {
        const input = document.getElementById(`existing-gallery-${index}`);
        if (input) {
            input.remove();
        }
        
        // Hide the image container
        const imageContainer = input.closest('.relative');
        if (imageContainer) {
            imageContainer.style.display = 'none';
        }
    }

    // Make function global
    window.removeExistingImage = removeExistingImage;

    // Video URL Management
    const videoInput = document.getElementById('video');
    const videoPreview = document.getElementById('video-preview');
    const videoPreviewContainer = document.getElementById('video-preview-container');
    const clearVideoBtn = document.getElementById('clear-video');

    function updateVideoPreview() {
        const videoUrl = videoInput.value.trim();
        if (!videoUrl) {
            videoPreview.classList.add('hidden');
            return;
        }

        videoPreview.classList.remove('hidden');
        
        // Check if it's a YouTube URL
        if (videoUrl.includes('youtube.com') || videoUrl.includes('youtu.be')) {
            let videoId = '';
            if (videoUrl.includes('youtube.com/watch?v=')) {
                videoId = videoUrl.split('v=')[1].split('&')[0];
            } else if (videoUrl.includes('youtu.be/')) {
                videoId = videoUrl.split('youtu.be/')[1].split('?')[0];
            }
            
            if (videoId) {
                videoPreviewContainer.innerHTML = `
                    <div class="relative">
                        <iframe 
                            width="100%" 
                            height="315" 
                            src="https://www.youtube.com/embed/${videoId}" 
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
                `;
            }
        } else if (videoUrl.includes('vimeo.com')) {
            // Handle Vimeo URLs
            const videoId = videoUrl.split('vimeo.com/')[1].split('?')[0];
            if (videoId) {
                videoPreviewContainer.innerHTML = `
                    <div class="relative">
                        <iframe 
                            src="https://player.vimeo.com/video/${videoId}" 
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
                `;
            }
        } else {
            // Generic video URL
            videoPreviewContainer.innerHTML = `
                <div class="bg-gray-200 rounded-xl p-8 text-center">
                    <i class="fas fa-video text-gray-400 text-4xl mb-4"></i>
                    <p class="text-gray-600">رابط فيديو خارجي</p>
                    <a href="${videoUrl}" target="_blank" class="text-red-500 hover:text-red-600 mt-2 inline-block">
                        <i class="fas fa-external-link-alt mr-2"></i>
                        فتح الفيديو
                    </a>
                </div>
            `;
        }
    }

    function clearVideo() {
        videoInput.value = '';
        updateVideoPreview();
    }

    // Make function global
    window.clearVideo = clearVideo;

    videoInput.addEventListener('input', updateVideoPreview);
    clearVideoBtn.addEventListener('click', clearVideo);

    // Initialize video preview if there's an existing video
    if (videoInput.value) {
        updateVideoPreview();
    }

    // Form submission debug
    const form = document.querySelector('form');
    form.addEventListener('submit', function(e) {
        console.log('Form submitting with technologies:', technologiesHidden.value);
        console.log('Technologies array:', technologies);
    });

    // Features Management
    const featureInput = document.getElementById('feature-input');
    const addFeatureBtn = document.getElementById('add-feature');
    const featuresDisplay = document.getElementById('features-display');
    const featuresHidden = document.getElementById('features-hidden');
    let features = [];

    if (featuresHidden.value) {
        try {
            features = JSON.parse(featuresHidden.value);
            updateFeaturesDisplay();
        } catch (e) {
            features = featuresHidden.value.split(',').map(feature => feature.trim()).filter(feature => feature);
            updateFeaturesDisplay();
        }
    }

    function updateFeaturesDisplay() {
        if (features.length === 0) {
            featuresDisplay.innerHTML = `
                <div class="text-gray-500 text-sm flex items-center">
                    <i class="fas fa-info-circle mr-2"></i>
                    لا توجد مميزات مضافة بعد
                </div>
            `;
        } else {
            featuresDisplay.innerHTML = features.map((feature, index) => `
                <div class="inline-flex items-center px-4 py-2 bg-gradient-to-r from-indigo-100 to-indigo-200 text-indigo-800 rounded-xl shadow-sm hover:shadow-md transition-all duration-300 hover:scale-105">
                    <span class="text-sm font-medium">${feature}</span>
                    <button type="button" 
                            onclick="removeFeature(${index})"
                            class="mr-2 text-indigo-600 hover:text-red-500 transition-colors duration-200">
                        <i class="fas fa-times text-xs"></i>
                    </button>
                </div>
            `).join('');
        }
        featuresHidden.value = JSON.stringify(features);
    }

    function addFeature() {
        const feature = featureInput.value.trim();
        if (feature && !features.includes(feature)) {
            features.push(feature);
            featureInput.value = '';
            updateFeaturesDisplay();
        }
    }

    function removeFeature(index) {
        features.splice(index, 1);
        updateFeaturesDisplay();
    }

    window.removeFeature = removeFeature;
    addFeatureBtn.addEventListener('click', addFeature);
    featureInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            e.preventDefault();
            addFeature();
        }
    });

    // Similar functions for challenges, solutions, results, and code examples
    // Challenges
    const challengeInput = document.getElementById('challenge-input');
    const addChallengeBtn = document.getElementById('add-challenge');
    const challengesDisplay = document.getElementById('challenges-display');
    const challengesHidden = document.getElementById('challenges-hidden');
    let challenges = [];

    if (challengesHidden.value) {
        try {
            challenges = JSON.parse(challengesHidden.value);
            updateChallengesDisplay();
        } catch (e) {
            challenges = challengesHidden.value.split(',').map(challenge => challenge.trim()).filter(challenge => challenge);
            updateChallengesDisplay();
        }
    }

    function updateChallengesDisplay() {
        if (challenges.length === 0) {
            challengesDisplay.innerHTML = `
                <div class="text-gray-500 text-sm flex items-center">
                    <i class="fas fa-info-circle mr-2"></i>
                    لا توجد تحديات مضافة بعد
                </div>
            `;
        } else {
            challengesDisplay.innerHTML = challenges.map((challenge, index) => `
                <div class="inline-flex items-center px-4 py-2 bg-gradient-to-r from-indigo-100 to-indigo-200 text-indigo-800 rounded-xl shadow-sm hover:shadow-md transition-all duration-300 hover:scale-105">
                    <span class="text-sm font-medium">${challenge}</span>
                    <button type="button" 
                            onclick="removeChallenge(${index})"
                            class="mr-2 text-indigo-600 hover:text-red-500 transition-colors duration-200">
                        <i class="fas fa-times text-xs"></i>
                    </button>
                </div>
            `).join('');
        }
        challengesHidden.value = JSON.stringify(challenges);
    }

    function addChallenge() {
        const challenge = challengeInput.value.trim();
        if (challenge && !challenges.includes(challenge)) {
            challenges.push(challenge);
            challengeInput.value = '';
            updateChallengesDisplay();
        }
    }

    function removeChallenge(index) {
        challenges.splice(index, 1);
        updateChallengesDisplay();
    }

    window.removeChallenge = removeChallenge;
    addChallengeBtn.addEventListener('click', addChallenge);
    challengeInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            e.preventDefault();
            addChallenge();
        }
    });

    // Solutions
    const solutionInput = document.getElementById('solution-input');
    const addSolutionBtn = document.getElementById('add-solution');
    const solutionsDisplay = document.getElementById('solutions-display');
    const solutionsHidden = document.getElementById('solutions-hidden');
    let solutions = [];

    if (solutionsHidden.value) {
        try {
            solutions = JSON.parse(solutionsHidden.value);
            updateSolutionsDisplay();
        } catch (e) {
            solutions = solutionsHidden.value.split(',').map(solution => solution.trim()).filter(solution => solution);
            updateSolutionsDisplay();
        }
    }

    function updateSolutionsDisplay() {
        if (solutions.length === 0) {
            solutionsDisplay.innerHTML = `
                <div class="text-gray-500 text-sm flex items-center">
                    <i class="fas fa-info-circle mr-2"></i>
                    لا توجد حلول مضافة بعد
                </div>
            `;
        } else {
            solutionsDisplay.innerHTML = solutions.map((solution, index) => `
                <div class="inline-flex items-center px-4 py-2 bg-gradient-to-r from-indigo-100 to-indigo-200 text-indigo-800 rounded-xl shadow-sm hover:shadow-md transition-all duration-300 hover:scale-105">
                    <span class="text-sm font-medium">${solution}</span>
                    <button type="button" 
                            onclick="removeSolution(${index})"
                            class="mr-2 text-indigo-600 hover:text-red-500 transition-colors duration-200">
                        <i class="fas fa-times text-xs"></i>
                    </button>
                </div>
            `).join('');
        }
        solutionsHidden.value = JSON.stringify(solutions);
    }

    function addSolution() {
        const solution = solutionInput.value.trim();
        if (solution && !solutions.includes(solution)) {
            solutions.push(solution);
            solutionInput.value = '';
            updateSolutionsDisplay();
        }
    }

    function removeSolution(index) {
        solutions.splice(index, 1);
        updateSolutionsDisplay();
    }

    window.removeSolution = removeSolution;
    addSolutionBtn.addEventListener('click', addSolution);
    solutionInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            e.preventDefault();
            addSolution();
        }
    });

    // Results
    const resultInput = document.getElementById('result-input');
    const addResultBtn = document.getElementById('add-result');
    const resultsDisplay = document.getElementById('results-display');
    const resultsHidden = document.getElementById('results-hidden');
    let results = [];

    if (resultsHidden.value) {
        try {
            results = JSON.parse(resultsHidden.value);
            updateResultsDisplay();
        } catch (e) {
            results = resultsHidden.value.split(',').map(result => result.trim()).filter(result => result);
            updateResultsDisplay();
        }
    }

    function updateResultsDisplay() {
        if (results.length === 0) {
            resultsDisplay.innerHTML = `
                <div class="text-gray-500 text-sm flex items-center">
                    <i class="fas fa-info-circle mr-2"></i>
                    لا توجد نتائج مضافة بعد
                </div>
            `;
        } else {
            resultsDisplay.innerHTML = results.map((result, index) => `
                <div class="inline-flex items-center px-4 py-2 bg-gradient-to-r from-indigo-100 to-indigo-200 text-indigo-800 rounded-xl shadow-sm hover:shadow-md transition-all duration-300 hover:scale-105">
                    <span class="text-sm font-medium">${result}</span>
                    <button type="button" 
                            onclick="removeResult(${index})"
                            class="mr-2 text-indigo-600 hover:text-red-500 transition-colors duration-200">
                        <i class="fas fa-times text-xs"></i>
                    </button>
                </div>
            `).join('');
        }
        resultsHidden.value = JSON.stringify(results);
    }

    function addResult() {
        const result = resultInput.value.trim();
        if (result && !results.includes(result)) {
            results.push(result);
            resultInput.value = '';
            updateResultsDisplay();
        }
    }

    function removeResult(index) {
        results.splice(index, 1);
        updateResultsDisplay();
    }

    window.removeResult = removeResult;
    addResultBtn.addEventListener('click', addResult);
    resultInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            e.preventDefault();
            addResult();
        }
    });

    // Code Examples
    const codeInput = document.getElementById('code-input');
    const addCodeBtn = document.getElementById('add-code');
    const codeDisplay = document.getElementById('code-display');
    const codeHidden = document.getElementById('code-hidden');
    let codeExamples = [];

    if (codeHidden.value) {
        try {
            codeExamples = JSON.parse(codeHidden.value);
            updateCodeDisplay();
        } catch (e) {
            codeExamples = codeHidden.value.split(',').map(code => code.trim()).filter(code => code);
            updateCodeDisplay();
        }
    }

    function updateCodeDisplay() {
        if (codeExamples.length === 0) {
            codeDisplay.innerHTML = `
                <div class="text-gray-500 text-sm flex items-center">
                    <i class="fas fa-info-circle mr-2"></i>
                    لا توجد أمثلة كود مضافة بعد
                </div>
            `;
        } else {
            codeDisplay.innerHTML = codeExamples.map((code, index) => `
                <div class="inline-flex items-center px-4 py-2 bg-gradient-to-r from-indigo-100 to-indigo-200 text-indigo-800 rounded-xl shadow-sm hover:shadow-md transition-all duration-300 hover:scale-105">
                    <span class="text-sm font-medium">${code}</span>
                    <button type="button" 
                            onclick="removeCode(${index})"
                            class="mr-2 text-indigo-600 hover:text-red-500 transition-colors duration-200">
                        <i class="fas fa-times text-xs"></i>
                    </button>
                </div>
            `).join('');
        }
        codeHidden.value = JSON.stringify(codeExamples);
    }

    function addCode() {
        const code = codeInput.value.trim();
        if (code && !codeExamples.includes(code)) {
            codeExamples.push(code);
            codeInput.value = '';
            updateCodeDisplay();
        }
    }

    function removeCode(index) {
        codeExamples.splice(index, 1);
        updateCodeDisplay();
    }

    window.removeCode = removeCode;
    addCodeBtn.addEventListener('click', addCode);
    codeInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            e.preventDefault();
            addCode();
        }
    });
});
</script>
@endpush
@endsection
