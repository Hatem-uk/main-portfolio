import React, { useState } from 'react';
import { Head, Link, router, usePage } from '@inertiajs/react';
import DashboardLayout from '@/layouts/DashboardLayout';
import { getStorageUrl, handleImageError } from '../../../lib/imageUtils';
import { 
    Plus, 
    Search, 
    Filter, 
    Eye, 
    Edit, 
    Trash2, 
    Star,
    MessageSquare,
    User,
    Calendar,
    CheckCircle,
    Clock,
    AlertCircle
} from 'lucide-react';

interface Testimonial {
    id: number;
    client_name: string;
    client_logo?: string;
    content: string;
    rating: number;
    created_at: string;
    updated_at: string;
}

interface TestimonialsIndexProps {
    testimonials: Testimonial[];
    auth: {
        user: {
            name: string;
            email: string;
        };
    };
}

export default function TestimonialsIndex({ testimonials, auth }: TestimonialsIndexProps) {
    const { flash } = usePage().props as any;
    const [searchTerm, setSearchTerm] = useState('');
    const [ratingFilter, setRatingFilter] = useState('all');

    const filteredTestimonials = testimonials.filter(testimonial => {
        const matchesSearch = testimonial.client_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            testimonial.content.toLowerCase().includes(searchTerm.toLowerCase());
        
        const matchesRating = ratingFilter === 'all' || testimonial.rating.toString() === ratingFilter;
        
        return matchesSearch && matchesRating;
    });

    const renderStars = (rating: number) => {
        return Array.from({ length: 5 }, (_, i) => (
            <Star
                key={i}
                className={`h-4 w-4 ${
                    i < rating ? 'text-yellow-400 fill-current' : 'text-gray-300'
                }`}
            />
        ));
    };

    const handleDelete = (testimonialId: number) => {
        if (confirm('Are you sure you want to delete this testimonial?')) {
            router.delete(`/dashboard/testimonials/${testimonialId}`);
        }
    };

    return (
        <DashboardLayout title="Testimonials Management" user={auth.user}>
            <div className="space-y-6">
                {/* Flash Messages */}
                {flash?.success && (
                    <div className="bg-green-50 border border-green-200 rounded-md p-4">
                        <div className="flex">
                            <div className="flex-shrink-0">
                                <CheckCircle className="h-5 w-5 text-green-400" />
                            </div>
                            <div className="ml-3">
                                <p className="text-sm font-medium text-green-800">
                                    {flash.success}
                                </p>
                            </div>
                        </div>
                    </div>
                )}

                {flash?.error && (
                    <div className="bg-red-50 border border-red-200 rounded-md p-4">
                        <div className="flex">
                            <div className="flex-shrink-0">
                                <AlertCircle className="h-5 w-5 text-red-400" />
                            </div>
                            <div className="ml-3">
                                <p className="text-sm font-medium text-red-800">
                                    {flash.error}
                                </p>
                            </div>
                        </div>
                    </div>
                )}

                {/* Header */}
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">Testimonials Management</h1>
                        <p className="mt-1 text-sm text-gray-500">
                            Manage client testimonials and reviews
                        </p>
                    </div>
                    <Link
                        href="/dashboard/testimonials/create"
                        className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors duration-200"
                    >
                        <Plus className="h-4 w-4 mr-2" />
                        Add New Testimonial
                    </Link>
                </div>

                {/* Stats Cards */}
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                    <div className="bg-white overflow-hidden shadow rounded-lg">
                        <div className="p-5">
                            <div className="flex items-center">
                                <div className="flex-shrink-0">
                                    <MessageSquare className="h-6 w-6 text-gray-400" />
                                </div>
                                <div className="ml-5 w-0 flex-1">
                                    <dl>
                                        <dt className="text-sm font-medium text-gray-500 truncate">Total Testimonials</dt>
                                        <dd className="text-lg font-medium text-gray-900">{testimonials.length}</dd>
                                    </dl>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white overflow-hidden shadow rounded-lg">
                        <div className="p-5">
                            <div className="flex items-center">
                                <div className="flex-shrink-0">
                                    <Star className="h-6 w-6 text-yellow-400" />
                                </div>
                                <div className="ml-5 w-0 flex-1">
                                    <dl>
                                        <dt className="text-sm font-medium text-gray-500 truncate">5-Star Reviews</dt>
                                        <dd className="text-lg font-medium text-gray-900">
                                            {testimonials.filter(t => t.rating === 5).length}
                                        </dd>
                                    </dl>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white overflow-hidden shadow rounded-lg">
                        <div className="p-5">
                            <div className="flex items-center">
                                <div className="flex-shrink-0">
                                    <CheckCircle className="h-6 w-6 text-green-400" />
                                </div>
                                <div className="ml-5 w-0 flex-1">
                                    <dl>
                                        <dt className="text-sm font-medium text-gray-500 truncate">High Rating (4+)</dt>
                                        <dd className="text-lg font-medium text-gray-900">
                                            {testimonials.filter(t => t.rating >= 4).length}
                                        </dd>
                                    </dl>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white overflow-hidden shadow rounded-lg">
                        <div className="p-5">
                            <div className="flex items-center">
                                <div className="flex-shrink-0">
                                    <User className="h-6 w-6 text-blue-400" />
                                </div>
                                <div className="ml-5 w-0 flex-1">
                                    <dl>
                                        <dt className="text-sm font-medium text-gray-500 truncate">Unique Clients</dt>
                                        <dd className="text-lg font-medium text-gray-900">
                                            {new Set(testimonials.map(t => t.client_name)).size}
                                        </dd>
                                    </dl>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Filters */}
                <div className="bg-white shadow rounded-lg p-6">
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div>
                            <label htmlFor="search" className="block text-sm font-medium text-gray-700">
                                Search Testimonials
                            </label>
                            <div className="mt-1 relative rounded-md shadow-sm">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <Search className="h-5 w-5 text-gray-400" />
                                </div>
                                <input
                                    type="text"
                                    name="search"
                                    id="search"
                                    className="focus:ring-indigo-500 focus:border-indigo-500 block w-full pl-10 sm:text-sm border-gray-300 rounded-md"
                                    placeholder="Search by client name or content..."
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                />
                            </div>
                        </div>

                        <div>
                            <label htmlFor="rating" className="block text-sm font-medium text-gray-700">
                                Filter by Rating
                            </label>
                            <select
                                id="rating"
                                name="rating"
                                className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md"
                                value={ratingFilter}
                                onChange={(e) => setRatingFilter(e.target.value)}
                            >
                                <option value="all">All Ratings</option>
                                <option value="5">5 Stars</option>
                                <option value="4">4 Stars</option>
                                <option value="3">3 Stars</option>
                                <option value="2">2 Stars</option>
                                <option value="1">1 Star</option>
                            </select>
                        </div>
                    </div>
                </div>

                {/* Testimonials Grid */}
                <div className="bg-white shadow overflow-hidden sm:rounded-md">
                    <div className="px-4 py-5 sm:px-6">
                        <h3 className="text-lg leading-6 font-medium text-gray-900">
                            Testimonials ({filteredTestimonials.length})
                        </h3>
                        <p className="mt-1 max-w-2xl text-sm text-gray-500">
                            Manage and organize client testimonials
                        </p>
                    </div>
                    <ul className="divide-y divide-gray-200">
                        {filteredTestimonials.map((testimonial) => (
                            <li key={testimonial.id}>
                                <div className="px-4 py-4 flex items-center justify-between hover:bg-gray-50">
                                    <div className="flex items-center">
                                        <div className="flex-shrink-0 h-12 w-12">
                                            {testimonial.client_logo ? (
                                                <img
                                                    className="h-12 w-12 rounded-full object-cover"
                                                    src={getStorageUrl(testimonial.client_logo)}
                                                    alt={testimonial.client_name}
                                                    onError={(e) => handleImageError(e)}
                                                />
                                            ) : (
                                                <div className="h-12 w-12 rounded-full bg-gray-200 flex items-center justify-center">
                                                    <User className="h-6 w-6 text-gray-400" />
                                                </div>
                                            )}
                                        </div>
                                        <div className="ml-4">
                                            <div className="flex items-center">
                                                <p className="text-sm font-medium text-gray-900">
                                                    {testimonial.client_name}
                                                </p>
                                                <div className="ml-2 flex items-center">
                                                    {renderStars(testimonial.rating)}
                                                </div>
                                            </div>
                                            <p className="text-sm text-gray-500 mt-1 line-clamp-2">
                                                {testimonial.content}
                                            </p>
                                            <div className="flex items-center mt-2">
                                                <Calendar className="h-4 w-4 text-gray-400 mr-1" />
                                                <span className="text-xs text-gray-500">
                                                    {new Date(testimonial.created_at).toLocaleDateString()}
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="flex items-center space-x-2">
                                        <Link
                                            href={`/dashboard/testimonials/${testimonial.id}`}
                                            className="text-gray-400 hover:text-gray-600"
                                        >
                                            <Eye className="h-4 w-4" />
                                        </Link>
                                        <Link
                                            href={`/dashboard/testimonials/${testimonial.id}/edit`}
                                            className="text-gray-400 hover:text-gray-600"
                                        >
                                            <Edit className="h-4 w-4" />
                                        </Link>
                                        <button
                                            onClick={() => handleDelete(testimonial.id)}
                                            className="text-gray-400 hover:text-red-600"
                                        >
                                            <Trash2 className="h-4 w-4" />
                                        </button>
                                    </div>
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>

                {filteredTestimonials.length === 0 && (
                    <div className="text-center py-12">
                        <MessageSquare className="mx-auto h-12 w-12 text-gray-400" />
                        <h3 className="mt-2 text-sm font-medium text-gray-900">No testimonials found</h3>
                        <p className="mt-1 text-sm text-gray-500">
                            {searchTerm || ratingFilter !== 'all'
                                ? 'Try adjusting your search or filter criteria.'
                                : 'Get started by adding a new testimonial.'}
                        </p>
                        {(!searchTerm && ratingFilter === 'all') && (
                            <div className="mt-6">
                                <Link
                                    href="/dashboard/testimonials/create"
                                    className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                                >
                                    <Plus className="h-4 w-4 mr-2" />
                                    Add New Testimonial
                                </Link>
                            </div>
                        )}
                    </div>
                )}
            </div>
        </DashboardLayout>
    );
}
