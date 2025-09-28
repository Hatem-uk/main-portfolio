import React from 'react';
import { Head, Link } from '@inertiajs/react';
import DashboardLayout from '@/layouts/DashboardLayout';
import { 
    ArrowLeft, 
    Edit, 
    Trash2, 
    ExternalLink, 
    Github, 
    Calendar, 
    Users, 
    Clock,
    Star,
    CheckCircle,
    AlertCircle,
    Pause,
    Code,
    Video,
    Image as ImageIcon,
    Eye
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

interface ProjectShowProps {
    project: Project;
    auth: {
        user: {
            name: string;
            email: string;
        };
    };
}

export default function ProjectShow({ project, auth }: ProjectShowProps) {
    const getStatusIcon = (status: string) => {
        switch (status) {
            case 'Live':
                return <CheckCircle className="h-5 w-5 text-green-500" />;
            case 'Development':
                return <Clock className="h-5 w-5 text-blue-500" />;
            case 'Planning':
                return <AlertCircle className="h-5 w-5 text-yellow-500" />;
            case 'On Hold':
                return <Pause className="h-5 w-5 text-gray-500" />;
            default:
                return <Clock className="h-5 w-5 text-gray-500" />;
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

    return (
        <DashboardLayout title={`Project: ${project.title}`} user={auth.user}>
            <div className="space-y-6">
                {/* Header */}
                <div className="flex items-center justify-between">
                    <div className="flex items-center">
                        <Link
                            href="/dashboard/projects"
                            className="mr-4 text-gray-400 hover:text-gray-600"
                        >
                            <ArrowLeft className="h-5 w-5" />
                        </Link>
                        <div>
                            <div className="flex items-center">
                                <h1 className="text-2xl font-bold text-gray-900">{project.title}</h1>
                                {project.is_featured && (
                                    <Star className="ml-2 h-6 w-6 text-yellow-400 fill-current" />
                                )}
                            </div>
                            <p className="mt-1 text-sm text-gray-500">
                                Project details and information
                            </p>
                        </div>
                    </div>
                    <div className="flex items-center space-x-3">
                        <Link
                            href={`/dashboard/projects/${project.id}/edit`}
                            className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                        >
                            <Edit className="h-4 w-4 mr-2" />
                            Edit Project
                        </Link>
                        <button
                            onClick={() => {
                                if (confirm('Are you sure you want to delete this project?')) {
                                    // Handle delete
                                }
                            }}
                            className="inline-flex items-center px-4 py-2 border border-red-300 text-sm font-medium rounded-md shadow-sm text-red-700 bg-white hover:bg-red-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
                        >
                            <Trash2 className="h-4 w-4 mr-2" />
                            Delete
                        </button>
                    </div>
                </div>

                <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
                    {/* Main Content */}
                    <div className="lg:col-span-2 space-y-6">
                        {/* Project Overview */}
                        <div className="bg-white shadow rounded-lg p-6">
                            <h3 className="text-lg font-medium text-gray-900 mb-4">Project Overview</h3>
                            
                            <div className="space-y-4">
                                <div>
                                    <h4 className="text-sm font-medium text-gray-500">Description</h4>
                                    <p className="mt-1 text-sm text-gray-900 whitespace-pre-wrap">{project.description}</p>
                                </div>

                                {project.short_description && (
                                    <div>
                                        <h4 className="text-sm font-medium text-gray-500">Short Description</h4>
                                        <p className="mt-1 text-sm text-gray-900">{project.short_description}</p>
                                    </div>
                                )}

                                <div>
                                    <h4 className="text-sm font-medium text-gray-500">Technologies Used</h4>
                                    <div className="mt-2 flex flex-wrap gap-2">
                                        {project.technologies.map((tech) => (
                                            <span
                                                key={tech}
                                                className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-indigo-100 text-indigo-800"
                                            >
                                                {tech}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Project Details */}
                        <div className="bg-white shadow rounded-lg p-6">
                            <h3 className="text-lg font-medium text-gray-900 mb-4">Project Details</h3>
                            
                            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                                <div className="flex items-center">
                                    <Calendar className="h-5 w-5 text-gray-400 mr-3" />
                                    <div>
                                        <p className="text-sm font-medium text-gray-500">Duration</p>
                                        <p className="text-sm text-gray-900">{project.duration || 'Not specified'}</p>
                                    </div>
                                </div>

                                <div className="flex items-center">
                                    <Users className="h-5 w-5 text-gray-400 mr-3" />
                                    <div>
                                        <p className="text-sm font-medium text-gray-500">Team Size</p>
                                        <p className="text-sm text-gray-900">{project.team_size || 'Not specified'}</p>
                                    </div>
                                </div>

                                <div className="flex items-center">
                                    <Clock className="h-5 w-5 text-gray-400 mr-3" />
                                    <div>
                                        <p className="text-sm font-medium text-gray-500">Status</p>
                                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(project.status)}`}>
                                            {getStatusIcon(project.status)}
                                            <span className="ml-1">{project.status}</span>
                                        </span>
                                    </div>
                                </div>

                                <div className="flex items-center">
                                    <Star className="h-5 w-5 text-gray-400 mr-3" />
                                    <div>
                                        <p className="text-sm font-medium text-gray-500">Featured</p>
                                        <p className="text-sm text-gray-900">{project.is_featured ? 'Yes' : 'No'}</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Features */}
                        {project.features.length > 0 && (
                            <div className="bg-white shadow rounded-lg p-6">
                                <h3 className="text-lg font-medium text-gray-900 mb-4">Features</h3>
                                <ul className="space-y-2">
                                    {project.features.map((feature, index) => (
                                        <li key={index} className="flex items-start">
                                            <CheckCircle className="h-5 w-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                                            <span className="text-sm text-gray-900">{feature}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}

                        {/* Challenges & Solutions */}
                        {(project.challenges.length > 0 || project.solutions.length > 0) && (
                            <div className="bg-white shadow rounded-lg p-6">
                                <h3 className="text-lg font-medium text-gray-900 mb-4">Challenges & Solutions</h3>
                                
                                {project.challenges.length > 0 && (
                                    <div className="mb-6">
                                        <h4 className="text-sm font-medium text-gray-500 mb-2">Challenges</h4>
                                        <ul className="space-y-2">
                                            {project.challenges.map((challenge, index) => (
                                                <li key={index} className="flex items-start">
                                                    <AlertCircle className="h-5 w-5 text-yellow-500 mr-3 mt-0.5 flex-shrink-0" />
                                                    <span className="text-sm text-gray-900">{challenge}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                )}

                                {project.solutions.length > 0 && (
                                    <div>
                                        <h4 className="text-sm font-medium text-gray-500 mb-2">Solutions</h4>
                                        <ul className="space-y-2">
                                            {project.solutions.map((solution, index) => (
                                                <li key={index} className="flex items-start">
                                                    <CheckCircle className="h-5 w-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                                                    <span className="text-sm text-gray-900">{solution}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                )}
                            </div>
                        )}

                        {/* Results */}
                        {project.results.length > 0 && (
                            <div className="bg-white shadow rounded-lg p-6">
                                <h3 className="text-lg font-medium text-gray-900 mb-4">Results</h3>
                                <ul className="space-y-2">
                                    {project.results.map((result, index) => (
                                        <li key={index} className="flex items-start">
                                            <CheckCircle className="h-5 w-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                                            <span className="text-sm text-gray-900">{result}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}

                        {/* Code Examples */}
                        {project.code_examples.length > 0 && (
                            <div className="bg-white shadow rounded-lg p-6">
                                <h3 className="text-lg font-medium text-gray-900 mb-4">Code Examples</h3>
                                <div className="space-y-4">
                                    {project.code_examples.map((example, index) => (
                                        <div key={index} className="border border-gray-200 rounded-lg p-4">
                                            <div className="flex items-center justify-between mb-2">
                                                <h4 className="text-sm font-medium text-gray-900">{example.title}</h4>
                                                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                                                    {example.language}
                                                </span>
                                            </div>
                                            {example.description && (
                                                <p className="text-sm text-gray-600 mb-3">{example.description}</p>
                                            )}
                                            <pre className="bg-gray-50 rounded-md p-3 overflow-x-auto">
                                                <code className="text-sm text-gray-800">{example.code}</code>
                                            </pre>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Sidebar */}
                    <div className="space-y-6">
                        {/* Project Image */}
                        {project.gallery && project.gallery.length > 0 && (
                            <div className="bg-white shadow rounded-lg p-6">
                                <h3 className="text-lg font-medium text-gray-900 mb-4">Project Images</h3>
                                <div className="space-y-3">
                                    {project.gallery.slice(0, 3).map((image, index) => (
                                        <div key={index} className="relative">
                                            <img
                                                src={`/storage/${image}`}
                                                alt={`${project.title} - Image ${index + 1}`}
                                                className="w-full h-32 object-cover rounded-lg"
                                            />
                                        </div>
                                    ))}
                                    {project.gallery.length > 3 && (
                                        <p className="text-sm text-gray-500 text-center">
                                            +{project.gallery.length - 3} more images
                                        </p>
                                    )}
                                </div>
                            </div>
                        )}

                        {/* Links */}
                        <div className="bg-white shadow rounded-lg p-6">
                            <h3 className="text-lg font-medium text-gray-900 mb-4">Project Links</h3>
                            <div className="space-y-3">
                                {project.link && (
                                    <a
                                        href={project.link}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors duration-200"
                                    >
                                        <ExternalLink className="h-5 w-5 text-gray-400 mr-3" />
                                        <div>
                                            <p className="text-sm font-medium text-gray-900">Live Demo</p>
                                            <p className="text-xs text-gray-500">Visit the live project</p>
                                        </div>
                                    </a>
                                )}

                                {project.github && (
                                    <a
                                        href={project.github}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors duration-200"
                                    >
                                        <Github className="h-5 w-5 text-gray-400 mr-3" />
                                        <div>
                                            <p className="text-sm font-medium text-gray-900">GitHub Repository</p>
                                            <p className="text-xs text-gray-500">View source code</p>
                                        </div>
                                    </a>
                                )}

                                {project.video && (
                                    <a
                                        href={project.video}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors duration-200"
                                    >
                                        <Video className="h-5 w-5 text-gray-400 mr-3" />
                                        <div>
                                            <p className="text-sm font-medium text-gray-900">Project Video</p>
                                            <p className="text-xs text-gray-500">Watch demo video</p>
                                        </div>
                                    </a>
                                )}
                            </div>
                        </div>

                        {/* Project Info */}
                        <div className="bg-white shadow rounded-lg p-6">
                            <h3 className="text-lg font-medium text-gray-900 mb-4">Project Information</h3>
                            <dl className="space-y-3">
                                <div>
                                    <dt className="text-sm font-medium text-gray-500">Created</dt>
                                    <dd className="text-sm text-gray-900">
                                        {new Date(project.created_at).toLocaleDateString()}
                                    </dd>
                                </div>
                                <div>
                                    <dt className="text-sm font-medium text-gray-500">Last Updated</dt>
                                    <dd className="text-sm text-gray-900">
                                        {new Date(project.updated_at).toLocaleDateString()}
                                    </dd>
                                </div>
                                {project.published_at && (
                                    <div>
                                        <dt className="text-sm font-medium text-gray-500">Published</dt>
                                        <dd className="text-sm text-gray-900">
                                            {new Date(project.published_at).toLocaleDateString()}
                                        </dd>
                                    </div>
                                )}
                                <div>
                                    <dt className="text-sm font-medium text-gray-500">Sort Order</dt>
                                    <dd className="text-sm text-gray-900">{project.sort_order}</dd>
                                </div>
                            </dl>
                        </div>
                    </div>
                </div>
            </div>
        </DashboardLayout>
    );
}
