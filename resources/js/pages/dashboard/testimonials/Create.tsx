import React, { useState } from 'react';
import { Head, Link } from '@inertiajs/react';
import DashboardLayout from '@/layouts/DashboardLayout';
import { 
    ArrowLeft, 
    Save, 
    Upload,
    User,
    Star,
    X
} from 'lucide-react';
import apiClient from '../../../lib/axios';

interface CreateTestimonialProps {
    auth: {
        user: {
            name: string;
            email: string;
        };
    };
}

export default function CreateTestimonial({ auth }: CreateTestimonialProps) {
    const [formData, setFormData] = useState({
        client_name: '',
        content: '',
        rating: 5,
        client_logo: null as File | null
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [errors, setErrors] = useState<any>({});
    const [logoPreview, setLogoPreview] = useState<string | null>(null);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: name === 'rating' ? parseInt(value) : value
        }));
    };

    const handleLogoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];
            setFormData(prev => ({
                ...prev,
                client_logo: file
            }));
            
            // Create preview
            const reader = new FileReader();
            reader.onload = (e) => {
                setLogoPreview(e.target?.result as string);
            };
            reader.readAsDataURL(file);
        }
    };

    const removeLogo = () => {
        setFormData(prev => ({ ...prev, client_logo: null }));
        setLogoPreview(null);
    };

    const renderStars = (rating: number) => {
        return Array.from({ length: 5 }, (_, i) => (
            <button
                key={i}
                type="button"
                onClick={() => setFormData(prev => ({ ...prev, rating: i + 1 }))}
                className={`h-8 w-8 ${
                    i < rating ? 'text-yellow-400 fill-current' : 'text-gray-300'
                } hover:text-yellow-400 transition-colors duration-200`}
            >
                <Star className="h-full w-full" />
            </button>
        ));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        setErrors({});

        try {
            const formDataToSend = new FormData();
            formDataToSend.append('client_name', formData.client_name);
            formDataToSend.append('content', formData.content);
            formDataToSend.append('rating', formData.rating.toString());
            
            if (formData.client_logo) {
                formDataToSend.append('client_logo', formData.client_logo);
            }

            const response = await apiClient.post('/api/testimonials', formDataToSend, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                },
            });

            if (response.data.success) {
                // Redirect to testimonials index
                window.location.href = '/admin/testimonials';
            }
        } catch (error: any) {
            if (error.response?.data?.errors) {
                setErrors(error.response.data.errors);
            }
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <DashboardLayout title="Create New Testimonial" user={auth.user}>
            <div className="space-y-6">
                {/* Header */}
                <div className="flex items-center justify-between">
                    <div className="flex items-center">
                        <Link
                            href="/admin/testimonials"
                            className="mr-4 text-gray-400 hover:text-gray-600"
                        >
                            <ArrowLeft className="h-5 w-5" />
                        </Link>
                        <div>
                            <h1 className="text-2xl font-bold text-gray-900">Create New Testimonial</h1>
                            <p className="mt-1 text-sm text-gray-500">
                                Add a new client testimonial
                            </p>
                        </div>
                    </div>
                </div>

                <form onSubmit={handleSubmit} className="space-y-8">
                    <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
                        {/* Main Content */}
                        <div className="lg:col-span-2 space-y-6">
                            {/* Basic Information */}
                            <div className="bg-white shadow rounded-lg p-6">
                                <h3 className="text-lg font-medium text-gray-900 mb-4">Client Information</h3>
                                
                                <div className="space-y-6">
                                    <div>
                                        <label htmlFor="client_name" className="block text-sm font-medium text-gray-700">
                                            Client Name *
                                        </label>
                                        <input
                                            type="text"
                                            name="client_name"
                                            id="client_name"
                                            required
                                            className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                                            value={formData.client_name}
                                            onChange={handleInputChange}
                                            placeholder="Enter client or company name"
                                        />
                                        {errors.client_name && <p className="mt-1 text-sm text-red-600">{errors.client_name[0]}</p>}
                                    </div>

                                    <div>
                                        <label htmlFor="content" className="block text-sm font-medium text-gray-700">
                                            Testimonial Content *
                                        </label>
                                        <textarea
                                            name="content"
                                            id="content"
                                            rows={6}
                                            required
                                            className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                                            value={formData.content}
                                            onChange={handleInputChange}
                                            placeholder="Enter the testimonial content..."
                                        />
                                        {errors.content && <p className="mt-1 text-sm text-red-600">{errors.content[0]}</p>}
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            Rating *
                                        </label>
                                        <div className="flex items-center space-x-1">
                                            {renderStars(formData.rating)}
                                            <span className="ml-2 text-sm text-gray-500">
                                                {formData.rating} out of 5 stars
                                            </span>
                                        </div>
                                        {errors.rating && <p className="mt-1 text-sm text-red-600">{errors.rating[0]}</p>}
                                    </div>
                                </div>
                            </div>

                            {/* Client Logo Upload */}
                            <div className="bg-white shadow rounded-lg p-6">
                                <h3 className="text-lg font-medium text-gray-900 mb-4">Client Logo</h3>
                                
                                <div className="space-y-4">
                                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-6">
                                        <div className="text-center">
                                            <User className="mx-auto h-12 w-12 text-gray-400" />
                                            <div className="mt-4">
                                                <label htmlFor="client_logo" className="cursor-pointer">
                                                    <span className="mt-2 block text-sm font-medium text-gray-900">
                                                        Upload client logo
                                                    </span>
                                                    <input
                                                        id="client_logo"
                                                        name="client_logo"
                                                        type="file"
                                                        accept="image/*"
                                                        className="sr-only"
                                                        onChange={handleLogoChange}
                                                    />
                                                </label>
                                                <p className="mt-1 text-sm text-gray-500">
                                                    PNG, JPG, GIF up to 2MB
                                                </p>
                                            </div>
                                        </div>
                                    </div>

                                    {logoPreview && (
                                        <div className="flex items-center justify-center">
                                            <div className="relative">
                                                <img
                                                    src={logoPreview}
                                                    alt="Logo preview"
                                                    className="h-20 w-20 rounded-full object-cover"
                                                />
                                                <button
                                                    type="button"
                                                    onClick={removeLogo}
                                                    className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 hover:bg-red-600"
                                                >
                                                    <X className="h-3 w-3" />
                                                </button>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>

                        {/* Sidebar */}
                        <div className="space-y-6">
                            {/* Preview */}
                            <div className="bg-white shadow rounded-lg p-6">
                                <h3 className="text-lg font-medium text-gray-900 mb-4">Preview</h3>
                                
                                <div className="border border-gray-200 rounded-lg p-4">
                                    <div className="flex items-center">
                                        <div className="flex-shrink-0 h-12 w-12">
                                            {logoPreview ? (
                                                <img
                                                    className="h-12 w-12 rounded-full object-cover"
                                                    src={logoPreview}
                                                    alt={formData.client_name}
                                                />
                                            ) : (
                                                <div className="h-12 w-12 rounded-full bg-gray-200 flex items-center justify-center">
                                                    <User className="h-6 w-6 text-gray-400" />
                                                </div>
                                            )}
                                        </div>
                                        <div className="ml-4">
                                            <p className="text-sm font-medium text-gray-900">
                                                {formData.client_name || 'Client Name'}
                                            </p>
                                            <div className="flex items-center mt-1">
                                                {Array.from({ length: 5 }, (_, i) => (
                                                    <Star
                                                        key={i}
                                                        className={`h-4 w-4 ${
                                                            i < formData.rating ? 'text-yellow-400 fill-current' : 'text-gray-300'
                                                        }`}
                                                    />
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                    <p className="mt-3 text-sm text-gray-600">
                                        {formData.content || 'Testimonial content will appear here...'}
                                    </p>
                                </div>
                            </div>

                            {/* Actions */}
                            <div className="bg-white shadow rounded-lg p-6">
                                <div className="space-y-4">
                                    <button
                                        type="submit"
                                        disabled={isSubmitting}
                                        className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50"
                                    >
                                        <Save className="h-4 w-4 mr-2" />
                                        {isSubmitting ? 'Creating...' : 'Create Testimonial'}
                                    </button>

                                    <Link
                                        href="/admin/testimonials"
                                        className="w-full flex justify-center py-2 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                                    >
                                        Cancel
                                    </Link>
                                </div>
                            </div>

                            {/* Tips */}
                            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                                <h4 className="text-sm font-medium text-blue-900 mb-2">Tips for Great Testimonials</h4>
                                <ul className="text-sm text-blue-700 space-y-1">
                                    <li>• Keep testimonials concise and specific</li>
                                    <li>• Include measurable results when possible</li>
                                    <li>• Use authentic client language</li>
                                    <li>• High-quality logos improve credibility</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </form>
            </div>
        </DashboardLayout>
    );
}
