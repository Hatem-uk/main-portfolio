import React, { useState } from 'react';
import { Star, Upload, X, CheckCircle } from 'lucide-react';
import apiClient from '../lib/axios';

interface TestimonialFormProps {
    onClose: () => void;
    onSuccess: () => void;
}

const TestimonialForm: React.FC<TestimonialFormProps> = ({ onClose, onSuccess }) => {
    const [formData, setFormData] = useState({
        client_name: '',
        content: '',
        rating: 5,
        client_logo: null as File | null
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [success, setSuccess] = useState(false);
    const [errors, setErrors] = useState<any>({});

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: name === 'rating' ? parseInt(value) : value
        }));
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setFormData(prev => ({
                ...prev,
                client_logo: file
            }));
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        setErrors({});

        console.log('TestimonialForm: Starting form submission...');
        console.log('TestimonialForm: Form data:', formData);

        try {
            const formDataToSend = new FormData();
            formDataToSend.append('client_name', formData.client_name);
            formDataToSend.append('content', formData.content);
            formDataToSend.append('rating', formData.rating.toString());
            
            if (formData.client_logo) {
                formDataToSend.append('client_logo', formData.client_logo);
                console.log('TestimonialForm: Logo file added:', formData.client_logo.name);
            }

            console.log('TestimonialForm: Sending request to /api/testimonials...');
            const response = await apiClient.post('/api/testimonials', formDataToSend, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                },
            });

            console.log('TestimonialForm: Response received:', response.data);

            if (response.data.success) {
                console.log('TestimonialForm: Success! Testimonial created');
                setSuccess(true);
                setTimeout(() => {
                    onSuccess();
                    onClose();
                }, 2000);
            }
        } catch (error: any) {
            console.error('TestimonialForm: Error occurred:', error);
            console.error('TestimonialForm: Error response:', error.response?.data);
            if (error.response?.data?.errors) {
                setErrors(error.response.data.errors);
            }
        } finally {
            setIsSubmitting(false);
        }
    };

    if (success) {
        return (
            <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 max-w-md w-full text-center">
                    <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                        شكراً لك!
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400">
                        تم إضافة تقييمك بنجاح
                    </p>
                </div>
            </div>
        );
    }

    return (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[9999] flex items-center justify-center p-4">
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 max-w-lg w-full max-h-[90vh] overflow-y-auto shadow-2xl">
                {/* Header */}
                <div className="flex items-center justify-between mb-6">
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                        أضف تقييمك
                    </h3>
                    <button
                        onClick={onClose}
                        className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
                    >
                        <X className="w-5 h-5 text-gray-500" />
                    </button>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Client Name */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                            اسمك *
                        </label>
                        <input
                            type="text"
                            name="client_name"
                            value={formData.client_name}
                            onChange={handleInputChange}
                            className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                            placeholder="أدخل اسمك"
                            required
                        />
                        {errors.client_name && (
                            <p className="text-red-500 text-sm mt-1">{errors.client_name[0]}</p>
                        )}
                    </div>

                    {/* Rating */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                            التقييم *
                        </label>
                        <div className="flex items-center space-x-2">
                            {[1, 2, 3, 4, 5].map((star) => (
                                <button
                                    key={star}
                                    type="button"
                                    onClick={() => setFormData(prev => ({ ...prev, rating: star }))}
                                    className={`p-1 transition-colors ${
                                        star <= formData.rating
                                            ? 'text-yellow-400'
                                            : 'text-gray-300 dark:text-gray-600'
                                    }`}
                                >
                                    <Star className="w-6 h-6 fill-current" />
                                </button>
                            ))}
                            <span className="text-sm text-gray-600 dark:text-gray-400 ml-2">
                                {formData.rating} من 5
                            </span>
                        </div>
                        {errors.rating && (
                            <p className="text-red-500 text-sm mt-1">{errors.rating[0]}</p>
                        )}
                    </div>

                    {/* Content */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                            التقييم *
                        </label>
                        <textarea
                            name="content"
                            value={formData.content}
                            onChange={handleInputChange}
                            rows={4}
                            className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white resize-none"
                            placeholder="اكتب تقييمك هنا..."
                            required
                        />
                        <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                            {formData.content.length}/500 حرف
                        </p>
                        {errors.content && (
                            <p className="text-red-500 text-sm mt-1">{errors.content[0]}</p>
                        )}
                    </div>

                    {/* Logo Upload */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                            لوجو الشركة (اختياري)
                        </label>
                        
                        {/* Image Preview */}
                        {formData.client_logo && (
                            <div className="mb-4 p-4 bg-gradient-to-r from-green-50 to-blue-50 dark:from-green-900/20 dark:to-blue-900/20 rounded-lg border border-green-200 dark:border-green-700 shadow-sm">
                                <div className="flex items-center justify-between mb-3">
                                    <div className="flex items-center space-x-2">
                                        <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                                        <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                                            معاينة الصورة:
                                        </span>
                                    </div>
                                    <button
                                        type="button"
                                        onClick={() => setFormData(prev => ({ ...prev, client_logo: null }))}
                                        className="text-red-500 hover:text-red-700 text-sm font-medium px-2 py-1 rounded hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors duration-200"
                                    >
                                        حذف الصورة
                                    </button>
                                </div>
                                <div className="flex items-center space-x-4">
                                    <div className="w-20 h-20 rounded-lg overflow-hidden border-2 border-green-200 dark:border-green-600 shadow-sm">
                                        <img
                                            src={URL.createObjectURL(formData.client_logo)}
                                            alt="معاينة الصورة"
                                            className="w-full h-full object-cover"
                                        />
                                    </div>
                                    <div className="flex-1">
                                        <p className="text-sm text-gray-600 dark:text-gray-400 font-medium">
                                            {formData.client_logo.name}
                                        </p>
                                        <p className="text-xs text-gray-500 dark:text-gray-500">
                                            {(formData.client_logo.size / 1024 / 1024).toFixed(2)} MB
                                        </p>
                                        <div className="flex items-center mt-1">
                                            <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
                                            <span className="text-xs text-green-600 dark:text-green-400 font-medium">
                                                جاهز للرفع
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}
                        
                        {/* Upload Area */}
                        <div className={`border-2 border-dashed rounded-lg p-6 text-center transition-all duration-300 ${
                            formData.client_logo 
                                ? 'border-green-300 dark:border-green-600 bg-green-50 dark:bg-green-900/20' 
                                : 'border-gray-300 dark:border-gray-600 hover:border-blue-400 dark:hover:border-blue-500'
                        }`}>
                            <input
                                type="file"
                                accept="image/*"
                                onChange={handleFileChange}
                                className="hidden"
                                id="logo-upload"
                            />
                            <label
                                htmlFor="logo-upload"
                                className="cursor-pointer flex flex-col items-center"
                            >
                                <Upload className={`w-8 h-8 mb-2 transition-colors duration-300 ${
                                    formData.client_logo 
                                        ? 'text-green-500' 
                                        : 'text-gray-400'
                                }`} />
                                <span className={`text-sm font-medium transition-colors duration-300 ${
                                    formData.client_logo 
                                        ? 'text-green-600 dark:text-green-400' 
                                        : 'text-gray-600 dark:text-gray-400'
                                }`}>
                                    {formData.client_logo ? 'اضغط لتغيير الصورة' : 'اضغط لرفع صورة'}
                                </span>
                                <span className="text-xs text-gray-500 dark:text-gray-500 mt-1">
                                    PNG, JPG, GIF حتى 2MB
                                </span>
                            </label>
                        </div>
                        {errors.client_logo && (
                            <p className="text-red-500 text-sm mt-1">{errors.client_logo[0]}</p>
                        )}
                    </div>

                    {/* Submit Button */}
                    <div className="flex space-x-3">
                        <button
                            type="button"
                            onClick={onClose}
                            className="flex-1 px-6 py-3 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                        >
                            إلغاء
                        </button>
                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="flex-1 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                        >
                            {isSubmitting ? 'جاري الإرسال...' : 'إرسال التقييم'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default TestimonialForm;
