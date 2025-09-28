import React from 'react';
import { Head, Link } from '@inertiajs/react';
import DashboardLayout from '@/layouts/DashboardLayout';
import { getStorageUrl, handleImageError } from '../../lib/imageUtils';
import { 
    FolderOpen, 
    MessageSquare, 
    TrendingUp, 
    Users, 
    Star,
    Eye,
    Plus,
    Calendar,
    Clock,
    CheckCircle,
    AlertCircle,
    Pause
} from 'lucide-react';

interface DashboardProps {
    projects: any[];
    testimonials: any[];
    auth: {
        user: {
            name: string;
            email: string;
        };
    };
}

export default function Dashboard({ projects, testimonials, auth }: DashboardProps) {
    const recentProjects = projects.slice(0, 5);
    const recentTestimonials = testimonials.slice(0, 5);
    
    const getStatusIcon = (status: string) => {
        switch (status) {
            case 'Live':
                return <CheckCircle className="h-4 w-4 text-green-500" />;
            case 'Development':
                return <Clock className="h-4 w-4 text-blue-500" />;
            case 'Planning':
                return <AlertCircle className="h-4 w-4 text-yellow-500" />;
            case 'On Hold':
                return <Pause className="h-4 w-4 text-gray-500" />;
            default:
                return <Clock className="h-4 w-4 text-gray-500" />;
        }
    };

    const renderStars = (rating: number) => {
        return Array.from({ length: 5 }, (_, i) => (
            <Star
                key={i}
                className={`h-3 w-3 ${
                    i < rating ? 'text-yellow-400 fill-current' : 'text-gray-300'
                }`}
            />
        ));
    };

    return (
        <DashboardLayout title="Dashboard" user={auth.user}>
            <div className="space-y-6">
                {/* Welcome Section */}
                <div className="bg-gradient-to-r from-indigo-500 to-purple-600 rounded-lg shadow-lg p-6 text-white">
                    <div className="flex items-center justify-between">
                        <div>
                            <h1 className="text-2xl font-bold">Welcome back, {auth.user.name}!</h1>
                            <p className="mt-1 text-indigo-100">
                                Here's what's happening with your portfolio today.
                            </p>
                        </div>
                        <div className="hidden sm:block">
                            <div className="text-right">
                                <p className="text-sm text-indigo-100">Last updated</p>
                                <p className="text-lg font-semibold">{new Date().toLocaleDateString()}</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                    {/* Projects Stats */}
                    <div className="bg-white overflow-hidden shadow rounded-lg">
                        <div className="p-5">
                            <div className="flex items-center">
                                <div className="flex-shrink-0">
                                    <FolderOpen className="h-6 w-6 text-gray-400" />
                                </div>
                                <div className="ml-5 w-0 flex-1">
                                    <dl>
                                        <dt className="text-sm font-medium text-gray-500 truncate">Total Projects</dt>
                                        <dd className="text-lg font-medium text-gray-900">{projects.length}</dd>
                                    </dl>
                                </div>
                            </div>
                        </div>
                        <div className="bg-gray-50 px-5 py-3">
                            <div className="text-sm">
                                <Link href="/dashboard/projects" className="font-medium text-indigo-600 hover:text-indigo-500">
                                    View all projects
                                </Link>
                            </div>
                        </div>
                    </div>

                    {/* Featured Projects */}
                    <div className="bg-white overflow-hidden shadow rounded-lg">
                        <div className="p-5">
                            <div className="flex items-center">
                                <div className="flex-shrink-0">
                                    <Star className="h-6 w-6 text-yellow-400" />
                                </div>
                                <div className="ml-5 w-0 flex-1">
                                    <dl>
                                        <dt className="text-sm font-medium text-gray-500 truncate">Featured Projects</dt>
                                        <dd className="text-lg font-medium text-gray-900">
                                            {projects.filter(p => p.is_featured).length}
                                        </dd>
                                    </dl>
                                </div>
                            </div>
                        </div>
                        <div className="bg-gray-50 px-5 py-3">
                            <div className="text-sm">
                                <Link href="/dashboard/projects/featured" className="font-medium text-indigo-600 hover:text-indigo-500">
                                    Manage featured
                                </Link>
                            </div>
                        </div>
                    </div>

                    {/* Testimonials Stats */}
                    <div className="bg-white overflow-hidden shadow rounded-lg">
                        <div className="p-5">
                            <div className="flex items-center">
                                <div className="flex-shrink-0">
                                    <MessageSquare className="h-6 w-6 text-gray-400" />
                                </div>
                                <div className="ml-5 w-0 flex-1">
                                    <dl>
                                        <dt className="text-sm font-medium text-gray-500 truncate">Testimonials</dt>
                                        <dd className="text-lg font-medium text-gray-900">{testimonials.length}</dd>
                                    </dl>
                                </div>
                            </div>
                        </div>
                        <div className="bg-gray-50 px-5 py-3">
                            <div className="text-sm">
                                <Link href="/dashboard/testimonials" className="font-medium text-indigo-600 hover:text-indigo-500">
                                    View all testimonials
                                </Link>
                            </div>
                        </div>
                    </div>

                    {/* Average Rating */}
                    <div className="bg-white overflow-hidden shadow rounded-lg">
                        <div className="p-5">
                            <div className="flex items-center">
                                <div className="flex-shrink-0">
                                    <TrendingUp className="h-6 w-6 text-green-400" />
                                </div>
                                <div className="ml-5 w-0 flex-1">
                                    <dl>
                                        <dt className="text-sm font-medium text-gray-500 truncate">Avg Rating</dt>
                                        <dd className="text-lg font-medium text-gray-900">
                                            {testimonials.length > 0 
                                                ? (testimonials.reduce((sum, t) => sum + t.rating, 0) / testimonials.length).toFixed(1)
                                                : '0.0'
                                            }
                                        </dd>
                                    </dl>
                                </div>
                            </div>
                        </div>
                        <div className="bg-gray-50 px-5 py-3">
                            <div className="text-sm">
                                <span className="font-medium text-gray-900">
                                    {testimonials.length > 0 && (
                                        <div className="flex items-center">
                                            {renderStars(Math.round(testimonials.reduce((sum, t) => sum + t.rating, 0) / testimonials.length))}
                                        </div>
                                    )}
                                </span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Quick Actions */}
                <div className="bg-white shadow rounded-lg p-6">
                    <h3 className="text-lg font-medium text-gray-900 mb-4">Quick Actions</h3>
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                        <Link
                            href="/dashboard/projects/create"
                            className="relative group bg-white p-6 focus-within:ring-2 focus-within:ring-inset focus-within:ring-indigo-500 rounded-lg border border-gray-200 hover:border-indigo-300 transition-colors duration-200"
                        >
                            <div>
                                <span className="rounded-lg inline-flex p-3 bg-indigo-50 text-indigo-700 ring-4 ring-white">
                                    <Plus className="h-6 w-6" />
                                </span>
                            </div>
                            <div className="mt-4">
                                <h3 className="text-lg font-medium">
                                    <span className="absolute inset-0" />
                                    Add Project
                                </h3>
                                <p className="mt-2 text-sm text-gray-500">
                                    Create a new portfolio project
                                </p>
                            </div>
                        </Link>

                        <Link
                            href="/dashboard/testimonials/create"
                            className="relative group bg-white p-6 focus-within:ring-2 focus-within:ring-inset focus-within:ring-indigo-500 rounded-lg border border-gray-200 hover:border-indigo-300 transition-colors duration-200"
                        >
                            <div>
                                <span className="rounded-lg inline-flex p-3 bg-green-50 text-green-700 ring-4 ring-white">
                                    <MessageSquare className="h-6 w-6" />
                                </span>
                            </div>
                            <div className="mt-4">
                                <h3 className="text-lg font-medium">
                                    <span className="absolute inset-0" />
                                    Add Testimonial
                                </h3>
                                <p className="mt-2 text-sm text-gray-500">
                                    Add a new client testimonial
                                </p>
                            </div>
                        </Link>

                        <Link
                            href="/dashboard/projects"
                            className="relative group bg-white p-6 focus-within:ring-2 focus-within:ring-inset focus-within:ring-indigo-500 rounded-lg border border-gray-200 hover:border-indigo-300 transition-colors duration-200"
                        >
                            <div>
                                <span className="rounded-lg inline-flex p-3 bg-blue-50 text-blue-700 ring-4 ring-white">
                                    <Eye className="h-6 w-6" />
                                </span>
                            </div>
                            <div className="mt-4">
                                <h3 className="text-lg font-medium">
                                    <span className="absolute inset-0" />
                                    View Projects
                                </h3>
                                <p className="mt-2 text-sm text-gray-500">
                                    Manage all your projects
                                </p>
                            </div>
                        </Link>

                        <Link
                            href="/dashboard/testimonials"
                            className="relative group bg-white p-6 focus-within:ring-2 focus-within:ring-inset focus-within:ring-indigo-500 rounded-lg border border-gray-200 hover:border-indigo-300 transition-colors duration-200"
                        >
                            <div>
                                <span className="rounded-lg inline-flex p-3 bg-purple-50 text-purple-700 ring-4 ring-white">
                                    <Users className="h-6 w-6" />
                                </span>
                            </div>
                            <div className="mt-4">
                                <h3 className="text-lg font-medium">
                                    <span className="absolute inset-0" />
                                    View Testimonials
                                </h3>
                                <p className="mt-2 text-sm text-gray-500">
                                    Manage client testimonials
                                </p>
                            </div>
                        </Link>
                    </div>
                </div>

                {/* Recent Activity */}
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                    {/* Recent Projects */}
                    <div className="bg-white shadow rounded-lg">
                        <div className="px-4 py-5 sm:px-6">
                            <div className="flex items-center justify-between">
                                <h3 className="text-lg leading-6 font-medium text-gray-900">Recent Projects</h3>
                                <Link
                                    href="/dashboard/projects"
                                    className="text-sm font-medium text-indigo-600 hover:text-indigo-500"
                                >
                                    View all
                                </Link>
                            </div>
                            <p className="mt-1 max-w-2xl text-sm text-gray-500">
                                Your latest portfolio projects
                            </p>
                        </div>
                        <div className="border-t border-gray-200">
                            <ul className="divide-y divide-gray-200">
                                {recentProjects.map((project) => (
                                    <li key={project.id} className="px-4 py-4">
                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center">
                                                <div className="flex-shrink-0 h-10 w-10">
                                                    {project.gallery && project.gallery.length > 0 ? (
                                                        <img
                                                            className="h-10 w-10 rounded-lg object-cover"
                                                            src={`/storage/${project.gallery[0]}`}
                                                            alt={project.title}
                                                        />
                                                    ) : (
                                                        <div className="h-10 w-10 rounded-lg bg-gray-200 flex items-center justify-center">
                                                            <FolderOpen className="h-5 w-5 text-gray-400" />
                                                        </div>
                                                    )}
                                                </div>
                                                <div className="ml-4">
                                                    <p className="text-sm font-medium text-gray-900">
                                                        {project.title}
                                                    </p>
                                                    <div className="flex items-center mt-1">
                                                        {getStatusIcon(project.status)}
                                                        <span className="ml-1 text-xs text-gray-500">{project.status}</span>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="flex items-center text-sm text-gray-500">
                                                <Calendar className="h-4 w-4 mr-1" />
                                                {new Date(project.created_at).toLocaleDateString()}
                                            </div>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>

                    {/* Recent Testimonials */}
                    <div className="bg-white shadow rounded-lg">
                        <div className="px-4 py-5 sm:px-6">
                            <div className="flex items-center justify-between">
                                <h3 className="text-lg leading-6 font-medium text-gray-900">Recent Testimonials</h3>
                                <Link
                                    href="/dashboard/testimonials"
                                    className="text-sm font-medium text-indigo-600 hover:text-indigo-500"
                                >
                                    View all
                                </Link>
                            </div>
                            <p className="mt-1 max-w-2xl text-sm text-gray-500">
                                Latest client feedback
                            </p>
                        </div>
                        <div className="border-t border-gray-200">
                            <ul className="divide-y divide-gray-200">
                                {recentTestimonials.map((testimonial) => (
                                    <li key={testimonial.id} className="px-4 py-4">
                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center">
                                                <div className="flex-shrink-0 h-10 w-10">
                                                    {testimonial.client_logo ? (
                                                        <img
                                                            className="h-10 w-10 rounded-full object-cover"
                                                            src={getStorageUrl(testimonial.client_logo)}
                                                            alt={testimonial.client_name}
                                                            onError={(e) => handleImageError(e)}
                                                        />
                                                    ) : (
                                                        <div className="h-10 w-10 rounded-full bg-gray-200 flex items-center justify-center">
                                                            <Users className="h-5 w-5 text-gray-400" />
                                                        </div>
                                                    )}
                                                </div>
                                                <div className="ml-4">
                                                    <p className="text-sm font-medium text-gray-900">
                                                        {testimonial.client_name}
                                                    </p>
                                                    <div className="flex items-center mt-1">
                                                        {renderStars(testimonial.rating)}
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="flex items-center text-sm text-gray-500">
                                                <Calendar className="h-4 w-4 mr-1" />
                                                {new Date(testimonial.created_at).toLocaleDateString()}
                                            </div>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </DashboardLayout>
    );
}
