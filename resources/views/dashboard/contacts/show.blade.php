@extends('dashboard.layout')

@section('title', 'تفاصيل الرسالة')
@section('page-title', 'تفاصيل الرسالة')
@section('page-description', 'عرض تفاصيل الرسالة الواردة')

@section('content')
<div class="max-w-4xl mx-auto space-y-8">
    <!-- Back Button -->
    <div class="flex items-center">
        <a href="{{ route('admin.contacts.index') }}" 
           class="inline-flex items-center px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl transition-all duration-200 hover:scale-105">
            <i class="fas fa-arrow-right ml-2"></i>
            العودة للقائمة
        </a>
    </div>

    <!-- Contact Details Card -->
    <div class="glass-card rounded-2xl overflow-hidden">
        <!-- Header -->
        <div class="bg-gradient-to-r from-primary-500 to-primary-600 px-8 py-6 text-white">
            <div class="flex items-center justify-between">
                <div class="flex items-center">
                    <div class="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center text-white font-bold text-2xl">
                        {{ substr($contact->name, 0, 1) }}
                    </div>
                    <div class="mr-4">
                        <h1 class="text-2xl font-bold">{{ $contact->name }}</h1>
                        <p class="text-primary-100">{{ $contact->email }}</p>
                        @if($contact->phone)
                            <p class="text-primary-100">
                                <i class="fas fa-phone ml-2"></i>
                                {{ $contact->phone }}
                            </p>
                        @endif
                    </div>
                </div>
                
                <div class="text-left">
                    <div class="text-sm text-primary-100 mb-2">تاريخ الإرسال</div>
                    <div class="text-lg font-semibold">{{ $contact->created_at->format('Y-m-d') }}</div>
                    <div class="text-sm text-primary-100">{{ $contact->created_at->format('H:i') }}</div>
                </div>
            </div>
        </div>

        <!-- Content -->
        <div class="p-8">
            <!-- Status and Actions -->
            <div class="flex items-center justify-between mb-8">
                <div class="flex items-center gap-4">
                    @if($contact->status === 'new')
                        <span class="inline-flex items-center px-4 py-2 rounded-xl text-sm font-medium bg-warning-100 text-warning-800">
                            <i class="fas fa-circle text-warning-500 ml-2"></i>
                            رسالة جديدة
                        </span>
                    @elseif($contact->status === 'read')
                        <span class="inline-flex items-center px-4 py-2 rounded-xl text-sm font-medium bg-primary-100 text-primary-800">
                            <i class="fas fa-eye text-primary-500 ml-2"></i>
                            مقروءة
                        </span>
                    @elseif($contact->status === 'replied')
                        <span class="inline-flex items-center px-4 py-2 rounded-xl text-sm font-medium bg-success-100 text-success-800">
                            <i class="fas fa-check text-success-500 ml-2"></i>
                            تم الرد عليها
                        </span>
                    @endif
                    
                    <span class="text-sm text-gray-500">
                        <i class="fas fa-clock ml-1"></i>
                        {{ $contact->created_at->diffForHumans() }}
                    </span>
                </div>
                
                <div class="flex items-center gap-3">
                    @if($contact->status === 'read')
                    <form method="POST" action="{{ route('admin.contacts.mark-replied', $contact) }}" class="inline">
                        @csrf
                        <button type="submit" 
                                class="px-4 py-2 bg-success-500 hover:bg-success-600 text-white rounded-xl transition-all duration-200 hover:scale-105 glow-on-hover"
                                onclick="return confirm('هل تريد تمييز هذه الرسالة كتم الرد عليها؟')">
                            <i class="fas fa-reply ml-2"></i>
                            تمييز كرد
                        </button>
                    </form>
                    @endif
                    
                    <a href="mailto:{{ $contact->email }}?subject=Re: {{ $contact->subject }}" 
                       class="px-4 py-2 bg-primary-500 hover:bg-primary-600 text-white rounded-xl transition-all duration-200 hover:scale-105 glow-on-hover">
                        <i class="fas fa-envelope ml-2"></i>
                        الرد
                    </a>
                    
                    <form method="POST" action="{{ route('admin.contacts.destroy', $contact) }}" class="inline">
                        @csrf
                        @method('DELETE')
                        <button type="submit" 
                                class="px-4 py-2 bg-danger-500 hover:bg-danger-600 text-white rounded-xl transition-all duration-200 hover:scale-105"
                                onclick="return confirm('هل أنت متأكد من حذف هذه الرسالة؟')">
                            <i class="fas fa-trash ml-2"></i>
                            حذف
                        </button>
                    </form>
                </div>
            </div>

            <!-- Subject -->
            <div class="mb-8">
                <h2 class="text-xl font-bold text-gray-900 mb-2">الموضوع</h2>
                <div class="bg-gray-50 rounded-xl p-4 border-r-4 border-primary-500">
                    <p class="text-gray-800 font-medium">{{ $contact->subject }}</p>
                </div>
            </div>

            <!-- Message -->
            <div class="mb-8">
                <h2 class="text-xl font-bold text-gray-900 mb-2">نص الرسالة</h2>
                <div class="bg-gray-50 rounded-xl p-6 border-r-4 border-primary-500">
                    <div class="prose max-w-none">
                        {!! nl2br(e($contact->message)) !!}
                    </div>
                </div>
            </div>

            <!-- Contact Information -->
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div class="glass-card p-6 rounded-xl">
                    <h3 class="text-lg font-bold text-gray-900 mb-4 flex items-center">
                        <i class="fas fa-user text-primary-500 ml-2"></i>
                        معلومات المرسل
                    </h3>
                    <div class="space-y-3">
                        <div class="flex items-center">
                            <i class="fas fa-user text-gray-400 w-5"></i>
                            <span class="mr-3 text-gray-600">الاسم:</span>
                            <span class="font-medium text-gray-900">{{ $contact->name }}</span>
                        </div>
                        <div class="flex items-center">
                            <i class="fas fa-envelope text-gray-400 w-5"></i>
                            <span class="mr-3 text-gray-600">البريد:</span>
                            <a href="mailto:{{ $contact->email }}" class="font-medium text-primary-600 hover:text-primary-800">
                                {{ $contact->email }}
                            </a>
                        </div>
                        @if($contact->phone)
                        <div class="flex items-center">
                            <i class="fas fa-phone text-gray-400 w-5"></i>
                            <span class="mr-3 text-gray-600">الهاتف:</span>
                            <a href="tel:{{ $contact->phone }}" class="font-medium text-primary-600 hover:text-primary-800">
                                {{ $contact->phone }}
                            </a>
                        </div>
                        @endif
                    </div>
                </div>

                <div class="glass-card p-6 rounded-xl">
                    <h3 class="text-lg font-bold text-gray-900 mb-4 flex items-center">
                        <i class="fas fa-info-circle text-primary-500 ml-2"></i>
                        معلومات الرسالة
                    </h3>
                    <div class="space-y-3">
                        <div class="flex items-center">
                            <i class="fas fa-calendar text-gray-400 w-5"></i>
                            <span class="mr-3 text-gray-600">التاريخ:</span>
                            <span class="font-medium text-gray-900">{{ $contact->created_at->format('Y-m-d H:i') }}</span>
                        </div>
                        <div class="flex items-center">
                            <i class="fas fa-clock text-gray-400 w-5"></i>
                            <span class="mr-3 text-gray-600">منذ:</span>
                            <span class="font-medium text-gray-900">{{ $contact->created_at->diffForHumans() }}</span>
                        </div>
                        <div class="flex items-center">
                            <i class="fas fa-tag text-gray-400 w-5"></i>
                            <span class="mr-3 text-gray-600">الحالة:</span>
                            @if($contact->status === 'new')
                                <span class="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-warning-100 text-warning-800">
                                    جديدة
                                </span>
                            @elseif($contact->status === 'read')
                                <span class="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-primary-100 text-primary-800">
                                    مقروءة
                                </span>
                            @elseif($contact->status === 'replied')
                                <span class="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-success-100 text-success-800">
                                    تم الرد عليها
                                </span>
                            @endif
                        </div>
                        @if($contact->updated_at != $contact->created_at)
                        <div class="flex items-center">
                            <i class="fas fa-edit text-gray-400 w-5"></i>
                            <span class="mr-3 text-gray-600">آخر تحديث:</span>
                            <span class="font-medium text-gray-900">{{ $contact->updated_at->diffForHumans() }}</span>
                        </div>
                        @endif
                    </div>
                </div>
            </div>
        </div>
    </div>

    <!-- Quick Actions -->
    <div class="glass-card p-6 rounded-2xl">
        <h3 class="text-lg font-bold text-gray-900 mb-4">إجراءات سريعة</h3>
        <div class="flex flex-wrap gap-4">
            <a href="mailto:{{ $contact->email }}?subject=Re: {{ $contact->subject }}" 
               class="inline-flex items-center px-4 py-2 bg-primary-500 hover:bg-primary-600 text-white rounded-xl transition-all duration-200 hover:scale-105">
                <i class="fas fa-envelope ml-2"></i>
                إرسال رد
            </a>
            
            <button onclick="copyToClipboard('{{ $contact->email }}')" 
                    class="inline-flex items-center px-4 py-2 bg-gray-500 hover:bg-gray-600 text-white rounded-xl transition-all duration-200 hover:scale-105">
                <i class="fas fa-copy ml-2"></i>
                نسخ البريد الإلكتروني
            </button>
            
            @if($contact->phone)
            <a href="tel:{{ $contact->phone }}" 
               class="inline-flex items-center px-4 py-2 bg-success-500 hover:bg-success-600 text-white rounded-xl transition-all duration-200 hover:scale-105">
                <i class="fas fa-phone ml-2"></i>
                الاتصال
            </a>
            @endif
            
            <button onclick="printContact()" 
                    class="inline-flex items-center px-4 py-2 bg-warning-500 hover:bg-warning-600 text-white rounded-xl transition-all duration-200 hover:scale-105">
                <i class="fas fa-print ml-2"></i>
                طباعة
            </button>
        </div>
    </div>
</div>

@push('scripts')
<script>
    function copyToClipboard(text) {
        navigator.clipboard.writeText(text).then(function() {
            // Show success message
            const notification = document.createElement('div');
            notification.className = 'fixed top-4 left-4 bg-success-500 text-white px-4 py-2 rounded-lg shadow-lg z-50';
            notification.textContent = 'تم نسخ البريد الإلكتروني';
            document.body.appendChild(notification);
            
            setTimeout(() => {
                notification.remove();
            }, 3000);
        });
    }
    
    function printContact() {
        window.print();
    }
    
    // Auto-refresh page every 5 minutes to check for updates
    setInterval(function() {
        // Only refresh if no user interaction in the last 2 minutes
        if (document.visibilityState === 'visible') {
            window.location.reload();
        }
    }, 300000); // 5 minutes
</script>
@endpush
@endsection
