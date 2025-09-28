import React, { useState } from 'react';
import { Head, Link, router } from '@inertiajs/react';
import DashboardLayout from '@/layouts/DashboardLayout';
import { 
    Plus, 
    Search, 
    Filter, 
    Eye, 
    Edit, 
    Trash2, 
    MoreVertical,
    Calendar,
    Users,
    Globe,
    Github,
    Star,
    Clock,
    CheckCircle,
    AlertCircle,
    Pause
} from 'lucide-react';

interface Project {
    id: number;
    title: string;
    slug: string;
    description: string;
    short_description: string;
    technologies: string[];
    link?: string;
    github?: string;
    status: 'Live' | 'Development' | 'Planning' | 'On Hold';
    duration: string;
    team_size: string;
    features: string[];
    challenges: string[];
    solutions: string[];
    results: string[];
    gallery: string[];
    video?: string;
    code_examples: any[];
    is_featured: boolean;
    sort_order: number;
    published_at: string;
    created_at: string;
    updated_at: string;
}

interface ProjectsIndexProps {
    projects: Project[];
    auth: {
        user: {
            name: string;
            email: string;
        };
    };
}

export default function ProjectsIndex({ projects, auth }: ProjectsIndexProps) {
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState('all');
    const [featuredFilter, setFeaturedFilter] = useState('all');

    const filteredProjects = projects.filter(project => {
        const matchesSearch = project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            project.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            project.technologies.some(tech => tech.toLowerCase().includes(searchTerm.toLowerCase()));
        
        const matchesStatus = statusFilter === 'all' || project.status === statusFilter;
        const matchesFeatured = featuredFilter === 'all' || 
                              (featuredFilter === 'featured' && project.is_featured) ||
                              (featuredFilter === 'not-featured' && !project.is_featured);
        
        return matchesSearch && matchesStatus && matchesFeatured;
    });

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

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'Live':
                return 'bg-green-100 text-green-800';
            case 'Development':
                return 'bg-blue-100 text-blue-800';
            case 'Planning':
                return 'bg-yellow-100 text-yellow-800';
            case 'On Hold':
                return 'bg-gray-100 text-gray-800';
            default:
                return 'bg-gray-100 text-gray-800';
        }
    };

    const handleDelete = (projectId: number) => {
        if (confirm('Are you sure you want to delete this project?')) {
            router.delete(`/api/projects/${projectId}`);
        }
    };

    return (
        <DashboardLayout title="Projects Management" user={auth.user}>
            <div className="space-y-6">
                {/* Header */}
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">Projects Management</h1>
                        <p className="mt-1 text-sm text-gray-500">
                            Manage your portfolio projects
                        </p>
                    </div>
                    <Link
                        href="/dashboard/projects/create"
                        className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors duration-200"
                    >
                        <Plus className="h-4 w-4 mr-2" />
                        Add New Project
                    </Link>
                </div>

                {/* Stats Cards */}
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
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
                    </div>

                    <div className="bg-white overflow-hidden shadow rounded-lg">
                        <div className="p-5">
                            <div className="flex items-center">
                                <div className="flex-shrink-0">
                                    <Star className="h-6 w-6 text-yellow-400" />
                                </div>
                                <div className="ml-5 w-0 flex-1">
                                    <dl>
                                        <dt className="text-sm font-medium text-gray-500 truncate">Featured</dt>
                                        <dd className="text-lg font-medium text-gray-900">
                                            {projects.filter(p => p.is_featured).length}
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
                                        <dt className="text-sm font-medium text-gray-500 truncate">Live Projects</dt>
                                        <dd className="text-lg font-medium text-gray-900">
                                            {projects.filter(p => p.status === 'Live').length}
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
                                    <Clock className="h-6 w-6 text-blue-400" />
                                </div>
                                <div className="ml-5 w-0 flex-1">
                                    <dl>
                                        <dt className="text-sm font-medium text-gray-500 truncate">In Development</dt>
                                        <dd className="text-lg font-medium text-gray-900">
                                            {projects.filter(p => p.status === 'Development').length}
                                        </dd>
                                    </dl>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Filters */}
                <div className="bg-white shadow rounded-lg p-6">
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                        <div>
                            <label htmlFor="search" className="block text-sm font-medium text-gray-700">
                                Search Projects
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
                                    placeholder="Search by title, description, or technology..."
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                />
                            </div>
                        </div>

                        <div>
                            <label htmlFor="status" className="block text-sm font-medium text-gray-700">
                                Filter by Status
                            </label>
                            <select
                                id="status"
                                name="status"
                                className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md"
                                value={statusFilter}
                                onChange={(e) => setStatusFilter(e.target.value)}
                            >
                                <option value="all">All Statuses</option>
                                <option value="Live">Live</option>
                                <option value="Development">Development</option>
                                <option value="Planning">Planning</option>
                                <option value="On Hold">On Hold</option>
                            </select>
                        </div>

                        <div>
                            <label htmlFor="featured" className="block text-sm font-medium text-gray-700">
                                Filter by Featured
                            </label>
                            <select
                                id="featured"
                                name="featured"
                                className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md"
                                value={featuredFilter}
                                onChange={(e) => setFeaturedFilter(e.target.value)}
                            >
                                <option value="all">All Projects</option>
                                <option value="featured">Featured Only</option>
                                <option value="not-featured">Not Featured</option>
                            </select>
                        </div>
                    </div>
                </div>

                {/* Projects Grid */}
                <div className="bg-white shadow overflow-hidden sm:rounded-md">
                    <div className="px-4 py-5 sm:px-6">
                        <h3 className="text-lg leading-6 font-medium text-gray-900">
                            Projects ({filteredProjects.length})
                        </h3>
                        <p className="mt-1 max-w-2xl text-sm text-gray-500">
                            Manage and organize your portfolio projects
                        </p>
                    </div>
                    <ul className="divide-y divide-gray-200">
                        {filteredProjects.map((project) => (
                            <li key={project.id}>
                                <div className="px-4 py-4 flex items-center justify-between hover:bg-gray-50">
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
                                            <div className="flex items-center">
                                                <p className="text-sm font-medium text-gray-900">
                                                    {project.title}
                                                </p>
                                                {project.is_featured && (
                                                    <Star className="ml-2 h-4 w-4 text-yellow-400 fill-current" />
                                                )}
                                            </div>
                                            <div className="flex items-center mt-1">
                                                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(project.status)}`}>
                                                    {getStatusIcon(project.status)}
                                                    <span className="ml-1">{project.status}</span>
                                                </span>
                                                <span className="ml-2 text-sm text-gray-500">
                                                    {project.duration} • {project.team_size}
                                                </span>
                                            </div>
                                            <p className="text-sm text-gray-500 mt-1 line-clamp-2">
                                                {project.short_description}
                                            </p>
                                            <div className="flex items-center mt-2">
                                                <div className="flex flex-wrap gap-1">
                                                    {project.technologies.slice(0, 3).map((tech) => (
                                                        <span
                                                            key={tech}
                                                            className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800"
                                                        >
                                                            {tech}
                                                        </span>
                                                    ))}
                                                    {project.technologies.length > 3 && (
                                                        <span className="text-xs text-gray-500">
                                                            +{project.technologies.length - 3} more
                                                        </span>
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="flex items-center space-x-2">
                                        {project.link && (
                                            <a
                                                href={project.link}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="text-gray-400 hover:text-gray-600"
                                            >
                                                <Globe className="h-4 w-4" />
                                            </a>
                                        )}
                                        {project.github && (
                                            <a
                                                href={project.github}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="text-gray-400 hover:text-gray-600"
                                            >
                                                <Github className="h-4 w-4" />
                                            </a>
                                        )}
                                        <Link
                                            href={`/dashboard/projects/${project.id}`}
                                            className="text-gray-400 hover:text-gray-600"
                                        >
                                            <Eye className="h-4 w-4" />
                                        </Link>
                                        <Link
                                            href={`/dashboard/projects/${project.id}/edit`}
                                            className="text-gray-400 hover:text-gray-600"
                                        >
                                            <Edit className="h-4 w-4" />
                                        </Link>
                                        <button
                                            onClick={() => handleDelete(project.id)}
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

                {filteredProjects.length === 0 && (
                    <div className="text-center py-12">
                        <FolderOpen className="mx-auto h-12 w-12 text-gray-400" />
                        <h3 className="mt-2 text-sm font-medium text-gray-900">No projects found</h3>
                        <p className="mt-1 text-sm text-gray-500">
                            {searchTerm || statusFilter !== 'all' || featuredFilter !== 'all'
                                ? 'Try adjusting your search or filter criteria.'
                                : 'Get started by creating a new project.'}
                        </p>
                        {(!searchTerm && statusFilter === 'all' && featuredFilter === 'all') && (
                            <div className="mt-6">
                                <Link
                                    href="/dashboard/projects/create"
                                    className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                                >
                                    <Plus className="h-4 w-4 mr-2" />
                                    Add New Project
                                </Link>
                            </div>
                        )}
                    </div>
                )}
            </div>
        </DashboardLayout>
    );
}
