@extends('dashboard.layout')

@section('title', 'إدارة المشاريع')
@section('page-title', 'إدارة المشاريع')
@section('page-description', 'عرض وإدارة جميع المشاريع')

@section('content')
<div class="space-y-8 animate-fade-in">
    <!-- Header Actions -->
    <div class="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
        <div class="flex flex-col md:flex-row justify-between items-start md:items-center space-y-4 md:space-y-0">
            <div class="flex items-center space-x-4">
                <div class="w-12 h-12 bg-gradient-to-r from-primary-500 to-primary-600 rounded-xl flex items-center justify-center">
                    <i class="fas fa-folder text-white text-xl"></i>
                </div>
                <div>
                    <h1 class="text-2xl font-bold text-gray-900">المشاريع</h1>
                    <p class="text-sm text-gray-600 mt-1">إدارة جميع مشاريعك بسهولة</p>
                </div>
            </div>
            <a href="{{ route('admin.projects.create') }}" 
               class="inline-flex items-center px-6 py-3 border border-transparent text-sm font-medium rounded-xl text-white bg-gradient-to-r from-primary-500 to-primary-600 hover:from-primary-600 hover:to-primary-700 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
                <i class="fas fa-plus mr-2"></i>
                إضافة مشروع جديد
            </a>
        </div>
    </div>

    <!-- Projects Grid -->
    @if($projects->count() > 0)
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            @foreach($projects as $project)
                <div class="bg-white overflow-hidden shadow-xl rounded-2xl hover-lift border border-gray-100 group">
                    <!-- Project Image -->
                    <div class="h-56 bg-gradient-to-br from-gray-100 to-gray-200 relative overflow-hidden">
                        @if($project->gallery && count($project->gallery) > 0)
                            <img class="h-full w-full object-cover group-hover:scale-110 transition-transform duration-500" 
                                 src="{{ asset('storage/' . $project->gallery[0]) }}" 
                                 alt="{{ $project->title }}">
                            <div class="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                        @else
                            <div class="h-full w-full flex items-center justify-center">
                                <div class="w-20 h-20 bg-gradient-to-r from-primary-500 to-primary-600 rounded-full flex items-center justify-center">
                                    <i class="fas fa-folder text-white text-2xl"></i>
                                </div>
                            </div>
                        @endif
                        
                        <!-- Featured Badge -->
                        @if($project->is_featured)
                            <div class="absolute top-4 right-4">
                                <span class="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-gradient-to-r from-yellow-400 to-yellow-500 text-white shadow-lg">
                                    <i class="fas fa-star mr-1"></i>
                                    مميز
                                </span>
                            </div>
                        @endif
                        
                        <!-- Status Badge -->
                        <div class="absolute top-4 left-4">
                            <span class="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium {{ $project->status === 'completed' ? 'bg-gradient-to-r from-success-400 to-success-500 text-white' : ($project->status === 'in-progress' ? 'bg-gradient-to-r from-blue-400 to-blue-500 text-white' : 'bg-gradient-to-r from-gray-400 to-gray-500 text-white') }} shadow-lg">
                                @if($project->status === 'completed')
                                    <i class="fas fa-check-circle mr-1"></i>
                                    مكتمل
                                @elseif($project->status === 'in-progress')
                                    <i class="fas fa-clock mr-1"></i>
                                    قيد التطوير
                                @else
                                    <i class="fas fa-pause-circle mr-1"></i>
                                    متوقف
                                @endif
                            </span>
                        </div>
                    </div>

                    <!-- Project Content -->
                    <div class="p-6">
                        <div class="mb-4">
                            <h3 class="text-xl font-bold text-gray-900 mb-2 group-hover:text-primary-600 transition-colors">{{ $project->title }}</h3>
                            <p class="text-gray-600 text-sm leading-relaxed">{{ $project->short_description }}</p>
                        </div>

                        <!-- Technologies -->
                        @if($project->technologies && count($project->technologies) > 0)
                            <div class="mb-4">
                                <div class="flex flex-wrap gap-2">
                                    @foreach(array_slice($project->technologies, 0, 3) as $tech)
                                        <span class="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-gradient-to-r from-primary-100 to-primary-200 text-primary-800">
                                            {{ $tech }}
                                        </span>
                                    @endforeach
                                    @if(count($project->technologies) > 3)
                                        <span class="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-gradient-to-r from-gray-100 to-gray-200 text-gray-800">
                                            +{{ count($project->technologies) - 3 }}
                                        </span>
                                    @endif
                                </div>
                            </div>
                        @endif

                        <!-- Project Meta -->
                        <div class="flex items-center justify-between mb-6 text-sm text-gray-500">
                            <div class="flex items-center">
                                <i class="fas fa-calendar mr-1"></i>
                                {{ $project->created_at->diffForHumans() }}
                            </div>
                            @if($project->duration)
                                <div class="flex items-center">
                                    <i class="fas fa-clock mr-1"></i>
                                    {{ $project->duration }}
                                </div>
                            @endif
                        </div>

                        <!-- Actions -->
                        <div class="flex space-x-2">
                            <a href="{{ route('admin.projects.show', $project) }}" 
                               class="flex-1 inline-flex justify-center items-center px-4 py-2 border border-gray-300 shadow-sm text-sm leading-4 font-medium rounded-xl text-gray-700 bg-white hover:bg-gray-50 hover:border-primary-300 hover:text-primary-600 transition-all duration-200">
                                <i class="fas fa-eye mr-2"></i>
                                عرض
                            </a>
                            <a href="{{ route('admin.projects.edit', $project) }}" 
                               class="flex-1 inline-flex justify-center items-center px-4 py-2 border border-gray-300 shadow-sm text-sm leading-4 font-medium rounded-xl text-gray-700 bg-white hover:bg-gray-50 hover:border-warning-300 hover:text-warning-600 transition-all duration-200">
                                <i class="fas fa-edit mr-2"></i>
                                تعديل
                            </a>
                            <form method="POST" action="{{ route('admin.projects.destroy', $project) }}" 
                                  class="inline-block" 
                                  onsubmit="return confirm('هل أنت متأكد من حذف هذا المشروع؟')">
                                @csrf
                                @method('DELETE')
                                <button type="submit" 
                                        class="inline-flex justify-center items-center px-4 py-2 border border-red-300 shadow-sm text-sm leading-4 font-medium rounded-xl text-red-700 bg-white hover:bg-red-50 hover:border-red-400 transition-all duration-200">
                                    <i class="fas fa-trash mr-2"></i>
                                    حذف
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            @endforeach
        </div>
    @else
        <!-- Empty State -->
        <div class="text-center py-16">
            <div class="w-24 h-24 bg-gradient-to-r from-primary-100 to-primary-200 rounded-full flex items-center justify-center mx-auto mb-6">
                <i class="fas fa-folder text-primary-500 text-3xl"></i>
            </div>
            <h3 class="text-2xl font-bold text-gray-900 mb-4">لا توجد مشاريع</h3>
            <p class="text-gray-600 mb-8 max-w-md mx-auto">ابدأ بإنشاء مشروعك الأول لعرضه في معرض أعمالك وجذب المزيد من العملاء</p>
            <a href="{{ route('admin.projects.create') }}" 
               class="inline-flex items-center px-8 py-4 border border-transparent text-base font-medium rounded-xl text-white bg-gradient-to-r from-primary-500 to-primary-600 hover:from-primary-600 hover:to-primary-700 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
                <i class="fas fa-plus mr-3"></i>
                إضافة مشروع جديد
            </a>
        </div>
    @endif
</div>
@endsection
