import React, { useState } from 'react';
import { Head, Link, useForm } from '@inertiajs/react';
import DashboardLayout from '@/layouts/DashboardLayout';
import { 
    ArrowLeft, 
    Save, 
    Plus, 
    X, 
    Upload,
    Eye,
    Code,
    Video,
    Image as ImageIcon
} from 'lucide-react';

interface CreateProjectProps {
    auth: {
        user: {
            name: string;
            email: string;
        };
    };
}

export default function CreateProject({ auth }: CreateProjectProps) {
    const { data, setData, post, processing, errors } = useForm({
        title: '',
        description: '',
        short_description: '',
        technologies: [] as string[],
        link: '',
        github: '',
        status: 'Development' as 'Live' | 'Development' | 'Planning' | 'On Hold',
        duration: '',
        team_size: '',
        features: [] as string[],
        challenges: [] as string[],
        solutions: [] as string[],
        results: [] as string[],
        gallery: [] as File[],
        video: '',
        code_examples: [] as any[],
        is_featured: false,
        sort_order: 0,
        published_at: ''
    });

    const [newTech, setNewTech] = useState('');
    const [newFeature, setNewFeature] = useState('');
    const [newChallenge, setNewChallenge] = useState('');
    const [newSolution, setNewSolution] = useState('');
    const [newResult, setNewResult] = useState('');
    const [newCodeExample, setNewCodeExample] = useState({
        title: '',
        language: '',
        description: '',
        code: ''
    });

    const addTechnology = () => {
        if (newTech.trim() && !data.technologies.includes(newTech.trim())) {
            setData('technologies', [...data.technologies, newTech.trim()]);
            setNewTech('');
        }
    };

    const removeTechnology = (tech: string) => {
        setData('technologies', data.technologies.filter(t => t !== tech));
    };

    const addFeature = () => {
        if (newFeature.trim() && !data.features.includes(newFeature.trim())) {
            setData('features', [...data.features, newFeature.trim()]);
            setNewFeature('');
        }
    };

    const removeFeature = (feature: string) => {
        setData('features', data.features.filter(f => f !== feature));
    };

    const addChallenge = () => {
        if (newChallenge.trim() && !data.challenges.includes(newChallenge.trim())) {
            setData('challenges', [...data.challenges, newChallenge.trim()]);
            setNewChallenge('');
        }
    };

    const removeChallenge = (challenge: string) => {
        setData('challenges', data.challenges.filter(c => c !== challenge));
    };

    const addSolution = () => {
        if (newSolution.trim() && !data.solutions.includes(newSolution.trim())) {
            setData('solutions', [...data.solutions, newSolution.trim()]);
            setNewSolution('');
        }
    };

    const removeSolution = (solution: string) => {
        setData('solutions', data.solutions.filter(s => s !== solution));
    };

    const addResult = () => {
        if (newResult.trim() && !data.results.includes(newResult.trim())) {
            setData('results', [...data.results, newResult.trim()]);
            setNewResult('');
        }
    };

    const removeResult = (result: string) => {
        setData('results', data.results.filter(r => r !== result));
    };

    const addCodeExample = () => {
        if (newCodeExample.title.trim() && newCodeExample.code.trim()) {
            setData('code_examples', [...data.code_examples, { ...newCodeExample }]);
            setNewCodeExample({ title: '', language: '', description: '', code: '' });
        }
    };

    const removeCodeExample = (index: number) => {
        setData('code_examples', data.code_examples.filter((_, i) => i !== index));
    };

    const handleGalleryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files) {
            setData('gallery', Array.from(e.target.files));
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post('/api/projects');
    };

    return (
        <DashboardLayout title="Create New Project" user={auth.user}>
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
                            <h1 className="text-2xl font-bold text-gray-900">Create New Project</h1>
                            <p className="mt-1 text-sm text-gray-500">
                                Add a new project to your portfolio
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
                                <h3 className="text-lg font-medium text-gray-900 mb-4">Basic Information</h3>
                                
                                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                                    <div className="sm:col-span-2">
                                        <label htmlFor="title" className="block text-sm font-medium text-gray-700">
                                            Project Title *
                                        </label>
                                        <input
                                            type="text"
                                            name="title"
                                            id="title"
                                            required
                                            className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                                            value={data.title}
                                            onChange={(e) => setData('title', e.target.value)}
                                        />
                                        {errors.title && <p className="mt-1 text-sm text-red-600">{errors.title}</p>}
                                    </div>

                                    <div className="sm:col-span-2">
                                        <label htmlFor="short_description" className="block text-sm font-medium text-gray-700">
                                            Short Description
                                        </label>
                                        <textarea
                                            name="short_description"
                                            id="short_description"
                                            rows={3}
                                            className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                                            value={data.short_description}
                                            onChange={(e) => setData('short_description', e.target.value)}
                                        />
                                    </div>

                                    <div className="sm:col-span-2">
                                        <label htmlFor="description" className="block text-sm font-medium text-gray-700">
                                            Full Description *
                                        </label>
                                        <textarea
                                            name="description"
                                            id="description"
                                            rows={6}
                                            required
                                            className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                                            value={data.description}
                                            onChange={(e) => setData('description', e.target.value)}
                                        />
                                        {errors.description && <p className="mt-1 text-sm text-red-600">{errors.description}</p>}
                                    </div>

                                    <div>
                                        <label htmlFor="link" className="block text-sm font-medium text-gray-700">
                                            Live Link
                                        </label>
                                        <input
                                            type="url"
                                            name="link"
                                            id="link"
                                            className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                                            value={data.link}
                                            onChange={(e) => setData('link', e.target.value)}
                                        />
                                    </div>

                                    <div>
                                        <label htmlFor="github" className="block text-sm font-medium text-gray-700">
                                            GitHub Repository
                                        </label>
                                        <input
                                            type="url"
                                            name="github"
                                            id="github"
                                            className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                                            value={data.github}
                                            onChange={(e) => setData('github', e.target.value)}
                                        />
                                    </div>

                                    <div>
                                        <label htmlFor="video" className="block text-sm font-medium text-gray-700">
                                            Video URL
                                        </label>
                                        <input
                                            type="url"
                                            name="video"
                                            id="video"
                                            className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                                            value={data.video}
                                            onChange={(e) => setData('video', e.target.value)}
                                        />
                                    </div>
                                </div>
                            </div>

                            {/* Technologies */}
                            <div className="bg-white shadow rounded-lg p-6">
                                <h3 className="text-lg font-medium text-gray-900 mb-4">Technologies</h3>
                                
                                <div className="flex gap-2 mb-4">
                                    <input
                                        type="text"
                                        placeholder="Add technology..."
                                        className="flex-1 border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                                        value={newTech}
                                        onChange={(e) => setNewTech(e.target.value)}
                                        onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addTechnology())}
                                    />
                                    <button
                                        type="button"
                                        onClick={addTechnology}
                                        className="px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700"
                                    >
                                        <Plus className="h-4 w-4" />
                                    </button>
                                </div>

                                <div className="flex flex-wrap gap-2">
                                    {data.technologies.map((tech) => (
                                        <span
                                            key={tech}
                                            className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-indigo-100 text-indigo-800"
                                        >
                                            {tech}
                                            <button
                                                type="button"
                                                onClick={() => removeTechnology(tech)}
                                                className="ml-2 text-indigo-600 hover:text-indigo-800"
                                            >
                                                <X className="h-3 w-3" />
                                            </button>
                                        </span>
                                    ))}
                                </div>
                            </div>

                            {/* Project Details */}
                            <div className="bg-white shadow rounded-lg p-6">
                                <h3 className="text-lg font-medium text-gray-900 mb-4">Project Details</h3>
                                
                                <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
                                    <div>
                                        <label htmlFor="status" className="block text-sm font-medium text-gray-700">
                                            Status *
                                        </label>
                                        <select
                                            name="status"
                                            id="status"
                                            required
                                            className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                                            value={data.status}
                                            onChange={(e) => setData('status', e.target.value as any)}
                                        >
                                            <option value="Development">Development</option>
                                            <option value="Live">Live</option>
                                            <option value="Planning">Planning</option>
                                            <option value="On Hold">On Hold</option>
                                        </select>
                                    </div>

                                    <div>
                                        <label htmlFor="duration" className="block text-sm font-medium text-gray-700">
                                            Duration
                                        </label>
                                        <input
                                            type="text"
                                            name="duration"
                                            id="duration"
                                            placeholder="e.g., 3 months"
                                            className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                                            value={data.duration}
                                            onChange={(e) => setData('duration', e.target.value)}
                                        />
                                    </div>

                                    <div>
                                        <label htmlFor="team_size" className="block text-sm font-medium text-gray-700">
                                            Team Size
                                        </label>
                                        <input
                                            type="text"
                                            name="team_size"
                                            id="team_size"
                                            placeholder="e.g., 3 developers"
                                            className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                                            value={data.team_size}
                                            onChange={(e) => setData('team_size', e.target.value)}
                                        />
                                    </div>
                                </div>
                            </div>

                            {/* Features */}
                            <div className="bg-white shadow rounded-lg p-6">
                                <h3 className="text-lg font-medium text-gray-900 mb-4">Features</h3>
                                
                                <div className="flex gap-2 mb-4">
                                    <input
                                        type="text"
                                        placeholder="Add feature..."
                                        className="flex-1 border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                                        value={newFeature}
                                        onChange={(e) => setNewFeature(e.target.value)}
                                        onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addFeature())}
                                    />
                                    <button
                                        type="button"
                                        onClick={addFeature}
                                        className="px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700"
                                    >
                                        <Plus className="h-4 w-4" />
                                    </button>
                                </div>

                                <ul className="space-y-2">
                                    {data.features.map((feature, index) => (
                                        <li key={index} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                                            <span className="text-sm text-gray-700">{feature}</span>
                                            <button
                                                type="button"
                                                onClick={() => removeFeature(feature)}
                                                className="text-red-600 hover:text-red-800"
                                            >
                                                <X className="h-4 w-4" />
                                            </button>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {/* Gallery Upload */}
                            <div className="bg-white shadow rounded-lg p-6">
                                <h3 className="text-lg font-medium text-gray-900 mb-4">Project Gallery</h3>
                                
                                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6">
                                    <div className="text-center">
                                        <ImageIcon className="mx-auto h-12 w-12 text-gray-400" />
                                        <div className="mt-4">
                                            <label htmlFor="gallery" className="cursor-pointer">
                                                <span className="mt-2 block text-sm font-medium text-gray-900">
                                                    Upload project images
                                                </span>
                                                <input
                                                    id="gallery"
                                                    name="gallery"
                                                    type="file"
                                                    multiple
                                                    accept="image/*"
                                                    className="sr-only"
                                                    onChange={handleGalleryChange}
                                                />
                                            </label>
                                            <p className="mt-1 text-sm text-gray-500">
                                                PNG, JPG, GIF up to 2MB each
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                {data.gallery.length > 0 && (
                                    <div className="mt-4">
                                        <p className="text-sm font-medium text-gray-700 mb-2">
                                            Selected files ({data.gallery.length}):
                                        </p>
                                        <div className="flex flex-wrap gap-2">
                                            {data.gallery.map((file, index) => (
                                                <span
                                                    key={index}
                                                    className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-800"
                                                >
                                                    {file.name}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Sidebar */}
                        <div className="space-y-6">
                            {/* Publish Settings */}
                            <div className="bg-white shadow rounded-lg p-6">
                                <h3 className="text-lg font-medium text-gray-900 mb-4">Publish Settings</h3>
                                
                                <div className="space-y-4">
                                    <div className="flex items-center">
                                        <input
                                            id="is_featured"
                                            name="is_featured"
                                            type="checkbox"
                                            className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded"
                                            checked={data.is_featured}
                                            onChange={(e) => setData('is_featured', e.target.checked)}
                                        />
                                        <label htmlFor="is_featured" className="ml-2 block text-sm text-gray-900">
                                            Featured Project
                                        </label>
                                    </div>

                                    <div>
                                        <label htmlFor="sort_order" className="block text-sm font-medium text-gray-700">
                                            Sort Order
                                        </label>
                                        <input
                                            type="number"
                                            name="sort_order"
                                            id="sort_order"
                                            min="0"
                                            className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                                            value={data.sort_order}
                                            onChange={(e) => setData('sort_order', parseInt(e.target.value) || 0)}
                                        />
                                    </div>

                                    <div>
                                        <label htmlFor="published_at" className="block text-sm font-medium text-gray-700">
                                            Publish Date
                                        </label>
                                        <input
                                            type="datetime-local"
                                            name="published_at"
                                            id="published_at"
                                            className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                                            value={data.published_at}
                                            onChange={(e) => setData('published_at', e.target.value)}
                                        />
                                    </div>
                                </div>
                            </div>

                            {/* Actions */}
                            <div className="bg-white shadow rounded-lg p-6">
                                <div className="space-y-4">
                                    <button
                                        type="submit"
                                        disabled={processing}
                                        className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50"
                                    >
                                        <Save className="h-4 w-4 mr-2" />
                                        {processing ? 'Creating...' : 'Create Project'}
                                    </button>

                                    <Link
                                        href="/dashboard/projects"
                                        className="w-full flex justify-center py-2 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                                    >
                                        Cancel
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </form>
            </div>
        </DashboardLayout>
    );
}
