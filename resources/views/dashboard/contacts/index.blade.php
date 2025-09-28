@extends('dashboard.layout')

@section('title', 'إدارة الرسائل')
@section('page-title', 'إدارة الرسائل')
@section('page-description', 'عرض وإدارة جميع الرسائل الواردة')

@section('content')
<div class="space-y-8">
    <!-- Stats Cards -->
    <div class="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div class="glass-card p-6 rounded-2xl hover-lift card-glow">
            <div class="flex items-center justify-between">
                <div>
                    <p class="text-sm font-medium text-gray-600">إجمالي الرسائل</p>
                    <p class="text-3xl font-bold text-gray-900">{{ $contacts->total() }}</p>
                </div>
                <div class="w-12 h-12 bg-gradient-to-r from-primary-500 to-primary-600 rounded-2xl flex items-center justify-center">
                    <i class="fas fa-envelope text-white text-xl"></i>
                </div>
            </div>
        </div>
        
        <div class="glass-card p-6 rounded-2xl hover-lift card-glow">
            <div class="flex items-center justify-between">
                <div>
                    <p class="text-sm font-medium text-gray-600">رسائل جديدة</p>
                    <p class="text-3xl font-bold text-warning-600">{{ $contacts->where('status', 'new')->count() }}</p>
                </div>
                <div class="w-12 h-12 bg-gradient-to-r from-warning-500 to-warning-600 rounded-2xl flex items-center justify-center">
                    <i class="fas fa-bell text-white text-xl"></i>
                </div>
            </div>
        </div>
        
        <div class="glass-card p-6 rounded-2xl hover-lift card-glow">
            <div class="flex items-center justify-between">
                <div>
                    <p class="text-sm font-medium text-gray-600">تم الرد عليها</p>
                    <p class="text-3xl font-bold text-success-600">{{ $contacts->where('status', 'replied')->count() }}</p>
                </div>
                <div class="w-12 h-12 bg-gradient-to-r from-success-500 to-success-600 rounded-2xl flex items-center justify-center">
                    <i class="fas fa-check-circle text-white text-xl"></i>
                </div>
            </div>
        </div>
        
        <div class="glass-card p-6 rounded-2xl hover-lift card-glow">
            <div class="flex items-center justify-between">
                <div>
                    <p class="text-sm font-medium text-gray-600">مقروءة</p>
                    <p class="text-3xl font-bold text-primary-600">{{ $contacts->where('status', 'read')->count() }}</p>
                </div>
                <div class="w-12 h-12 bg-gradient-to-r from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center">
                    <i class="fas fa-eye text-white text-xl"></i>
                </div>
            </div>
        </div>
    </div>

    <!-- Filters and Search -->
    <div class="glass-card p-6 rounded-2xl">
        <div class="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div class="flex flex-col sm:flex-row gap-4">
                <div class="relative">
                    <input type="text" 
                           placeholder="البحث في الرسائل..." 
                           class="w-full sm:w-64 px-4 py-3 bg-white/80 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-200">
                    <i class="fas fa-search absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400"></i>
                </div>
                
                <select class="px-4 py-3 bg-white/80 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-200">
                    <option value="">جميع الحالات</option>
                    <option value="new">جديدة</option>
                    <option value="read">مقروءة</option>
                    <option value="replied">تم الرد عليها</option>
                </select>
            </div>
            
            <div class="flex items-center gap-3">
                <button class="px-4 py-2 bg-primary-500 hover:bg-primary-600 text-white rounded-xl transition-all duration-200 hover:scale-105 glow-on-hover">
                    <i class="fas fa-filter mr-2"></i>
                    تصفية
                </button>
                <button class="px-4 py-2 bg-gray-500 hover:bg-gray-600 text-white rounded-xl transition-all duration-200 hover:scale-105">
                    <i class="fas fa-download mr-2"></i>
                    تصدير
                </button>
            </div>
        </div>
    </div>

    <!-- Contacts Table -->
    <div class="glass-card rounded-2xl overflow-hidden">
        <div class="overflow-x-auto">
            <table class="w-full">
                <thead class="bg-gradient-to-r from-gray-50 to-gray-100">
                    <tr>
                        <th class="px-6 py-4 text-right text-xs font-semibold text-gray-600 uppercase tracking-wider">المرسل</th>
                        <th class="px-6 py-4 text-right text-xs font-semibold text-gray-600 uppercase tracking-wider">البريد الإلكتروني</th>
                        <th class="px-6 py-4 text-right text-xs font-semibold text-gray-600 uppercase tracking-wider">الموضوع</th>
                        <th class="px-6 py-4 text-right text-xs font-semibold text-gray-600 uppercase tracking-wider">الحالة</th>
                        <th class="px-6 py-4 text-right text-xs font-semibold text-gray-600 uppercase tracking-wider">التاريخ</th>
                        <th class="px-6 py-4 text-right text-xs font-semibold text-gray-600 uppercase tracking-wider">الإجراءات</th>
                    </tr>
                </thead>
                <tbody class="bg-white divide-y divide-gray-200">
                    @forelse($contacts as $contact)
                    <tr class="hover:bg-gray-50 transition-colors duration-200">
                        <td class="px-6 py-4 whitespace-nowrap">
                            <div class="flex items-center">
                                <div class="w-10 h-10 bg-gradient-to-r from-primary-500 to-primary-600 rounded-xl flex items-center justify-center text-white font-bold text-sm">
                                    {{ substr($contact->name, 0, 1) }}
                                </div>
                                <div class="mr-3">
                                    <div class="text-sm font-medium text-gray-900">{{ $contact->name }}</div>
                                    @if($contact->phone)
                                        <div class="text-sm text-gray-500">{{ $contact->phone }}</div>
                                    @endif
                                </div>
                            </div>
                        </td>
                        <td class="px-6 py-4 whitespace-nowrap">
                            <div class="text-sm text-gray-900">{{ $contact->email }}</div>
                        </td>
                        <td class="px-6 py-4">
                            <div class="text-sm text-gray-900 font-medium">{{ Str::limit($contact->subject, 50) }}</div>
                            <div class="text-sm text-gray-500">{{ Str::limit($contact->message, 60) }}</div>
                        </td>
                        <td class="px-6 py-4 whitespace-nowrap">
                            @if($contact->status === 'new')
                                <span class="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-warning-100 text-warning-800">
                                    <i class="fas fa-circle text-warning-500 ml-2 text-xs"></i>
                                    جديدة
                                </span>
                            @elseif($contact->status === 'read')
                                <span class="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-primary-100 text-primary-800">
                                    <i class="fas fa-eye text-primary-500 ml-2 text-xs"></i>
                                    مقروءة
                                </span>
                            @elseif($contact->status === 'replied')
                                <span class="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-success-100 text-success-800">
                                    <i class="fas fa-check text-success-500 ml-2 text-xs"></i>
                                    تم الرد عليها
                                </span>
                            @endif
                        </td>
                        <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                            {{ $contact->created_at->diffForHumans() }}
                            <div class="text-xs text-gray-400">
                                {{ $contact->created_at->format('Y-m-d H:i') }}
                            </div>
                        </td>
                        <td class="px-6 py-4 whitespace-nowrap text-sm font-medium">
                            <div class="flex items-center gap-2">
                                <a href="{{ route('admin.contacts.show', $contact) }}" 
                                   class="text-primary-600 hover:text-primary-900 transition-colors duration-200 hover:scale-110">
                                    <i class="fas fa-eye text-lg"></i>
                                </a>
                                
                                @if($contact->status === 'read')
                                <form method="POST" action="{{ route('admin.contacts.mark-replied', $contact) }}" class="inline">
                                    @csrf
                                    <button type="submit" 
                                            class="text-success-600 hover:text-success-900 transition-colors duration-200 hover:scale-110"
                                            onclick="return confirm('هل تريد تمييز هذه الرسالة كتم الرد عليها؟')">
                                        <i class="fas fa-reply text-lg"></i>
                                    </button>
                                </form>
                                @endif
                                
                                <form method="POST" action="{{ route('admin.contacts.destroy', $contact) }}" class="inline">
                                    @csrf
                                    @method('DELETE')
                                    <button type="submit" 
                                            class="text-danger-600 hover:text-danger-900 transition-colors duration-200 hover:scale-110"
                                            onclick="return confirm('هل أنت متأكد من حذف هذه الرسالة؟')">
                                        <i class="fas fa-trash text-lg"></i>
                                    </button>
                                </form>
                            </div>
                        </td>
                    </tr>
                    @empty
                    <tr>
                        <td colspan="6" class="px-6 py-12 text-center">
                            <div class="flex flex-col items-center">
                                <div class="w-16 h-16 bg-gray-100 rounded-2xl flex items-center justify-center mb-4">
                                    <i class="fas fa-inbox text-gray-400 text-2xl"></i>
                                </div>
                                <h3 class="text-lg font-medium text-gray-900 mb-2">لا توجد رسائل</h3>
                                <p class="text-gray-500">لم يتم استلام أي رسائل بعد.</p>
                            </div>
                        </td>
                    </tr>
                    @endforelse
                </tbody>
            </table>
        </div>
        
        @if($contacts->hasPages())
        <div class="bg-gray-50 px-6 py-4 border-t border-gray-200">
            {{ $contacts->links() }}
        </div>
        @endif
    </div>
</div>

@push('scripts')
<script>
    // Add interactive functionality
    document.addEventListener('DOMContentLoaded', function() {
        // Add hover effects to table rows
        const rows = document.querySelectorAll('tbody tr');
        rows.forEach(row => {
            row.addEventListener('mouseenter', function() {
                this.style.transform = 'translateY(-2px)';
                this.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.1)';
            });
            
            row.addEventListener('mouseleave', function() {
                this.style.transform = 'translateY(0)';
                this.style.boxShadow = 'none';
            });
        });
    });
</script>
@endpush
@endsection
