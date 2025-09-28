import { Code, ExternalLink, Github } from 'lucide-react';
import { Link } from '@inertiajs/react';
import Folder from '../../components/Folder';
import { getImageWithFallback, handleImageError } from '../../lib/imageUtils';

interface Project {
    id: number;
    title: string;
    description: string;
    short_description?: string;
    image: string;
    gallery?: string[];
    status?: string;
    duration?: string;
    team_size?: string;
    features?: string[];
    technologies?: string[];
    github?: string;
    slug?: string;
    link?: string;
}

interface ProjectsSectionProps {
    reducedMotion: boolean;
    projects: Project[];
    loadingProjects: boolean;
    handleImageClick: (projectIndex: number, imageIndex: number) => void;
}

export const ProjectsSection = ({ 
    reducedMotion, 
    projects, 
    loadingProjects, 
    handleImageClick 
}: ProjectsSectionProps) => {
    const renderProjects = () => {
        if (loadingProjects) {
            return Array.from({ length: 6 }).map((_, index) => (
                <div key={index} className="group relative animate-pulse">
                    <div className="relative overflow-visible rounded-2xl bg-gray-200 dark:bg-gray-700 border-2 border-gray-100 dark:border-gray-600">
                        <div className="relative h-64 overflow-visible bg-gray-300 dark:bg-gray-600 rounded-t-2xl"></div>
                        <div className="p-6 space-y-4">
                            <div className="h-6 bg-gray-300 dark:bg-gray-600 rounded"></div>
                            <div className="h-4 bg-gray-300 dark:bg-gray-600 rounded w-3/4"></div>
                            <div className="h-4 bg-gray-300 dark:bg-gray-600 rounded w-1/2"></div>
                        </div>
                    </div>
                </div>
            ));
        }

        if (projects.length === 0) {
            return (
                <div className="col-span-full text-center py-12">
                    <div className="w-24 h-24 mx-auto mb-6 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center">
                        <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                        </svg>
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">No Projects Found</h3>
                    <p className="text-gray-600 dark:text-gray-400">Check back later for new projects!</p>
                </div>
            );
        }

        return projects.map((project, index) => (
            <div key={project.id || index} className="group relative">
                {/* Modern Project Card */}
                <div className="relative overflow-visible rounded-2xl bg-white dark:bg-gray-800 border-2 border-gray-100 dark:border-gray-700">
                    {/* Project Image with Folder */}
                    <div className="relative h-64 overflow-visible bg-gray-50 dark:bg-gray-700 rounded-t-2xl">
                        {/* Folder Container */}
                        <div className="absolute inset-0 flex items-center justify-center z-20">
                            <div className="folder-interactive-container">
                                <Folder 
                                    size={2.5} 
                                    color="#8b5cf6" 
                                    className="custom-folder-new"
                                    project={{
                                        title: project.title,
                                        description: project.description,
                                        technologies: project.technologies || [],
                                        link: project.link || '',
                                        github: project.github || '',
                                        image: project.image
                                    }}
                                    onImageClick={(imageIndex: number) => handleImageClick(index, imageIndex)}
                                    items={[
                                        <div key="paper1" className="paper-content-new">
                                            <img src={getImageWithFallback(project.gallery && project.gallery[0] ? project.gallery[0] : project.image)} alt={project.title} className="w-full h-full object-cover rounded-lg" onError={(e) => handleImageError(e)} />
                                        </div>,
                                        <div key="paper2" className="paper-content-new">
                                            <img src={getImageWithFallback(project.gallery && project.gallery[1] ? project.gallery[1] : project.image)} alt={project.title} className="w-full h-full object-cover rounded-lg" onError={(e) => handleImageError(e)} />
                                        </div>,
                                        <div key="paper3" className="paper-content-new">
                                            <img src={getImageWithFallback(project.gallery && project.gallery[2] ? project.gallery[2] : project.image)} alt={project.title} className="w-full h-full object-cover rounded-lg" onError={(e) => handleImageError(e)} />
                                        </div>
                                    ]}
                                />
                            </div>
                        </div>
                        
                        {/* Background Image */}
                        <img 
                            src={getImageWithFallback(project.image)} 
                            alt={project.title}
                            className="w-full h-full object-cover transition-opacity duration-300 opacity-30 group-hover:opacity-0"
                            onError={(e) => handleImageError(e)}
                        />
                        
                        {/* Gradient Overlay */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                        
                        {/* Status Badge */}
                        <div className="absolute top-4 left-4 z-50">
                            <div className="flex items-center px-4 py-2 bg-white/95 dark:bg-gray-800/95 backdrop-blur-sm rounded-full shadow-lg">
                                <div className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse"></div>
                                <span className="text-sm font-semibold text-gray-800 dark:text-gray-200">
                                    {project.status || 'Live'}
                                </span>
                            </div>
                        </div>
                    </div>
                    
                    {/* Card Content */}
                    <div className="p-6 bg-white dark:bg-gray-800 rounded-b-2xl">
                        {/* Title */}
                        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                            {project.title}
                        </h3>
                        
                        {/* Description */}
                        <p className="text-gray-600 dark:text-gray-300 mb-4 leading-relaxed overflow-hidden" style={{ display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical' }}>
                            {project.short_description || project.description}
                        </p>
                        
                        {/* Project Stats */}
                        <div className="flex flex-wrap gap-2 mb-4">
                            {project.duration && (
                                <span className="px-2 py-1 bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-400 text-xs font-medium rounded-full">
                                    ⏱️ {project.duration}
                                </span>
                            )}
                            {project.team_size && (
                                <span className="px-2 py-1 bg-purple-100 dark:bg-purple-900/30 text-purple-800 dark:text-purple-400 text-xs font-medium rounded-full">
                                    👥 {project.team_size}
                                </span>
                            )}
                            {project.features && Array.isArray(project.features) && project.features.length > 0 && (
                                <span className="px-2 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-400 text-xs font-medium rounded-full">
                                    ✨ {project.features.length} Features
                                </span>
                            )}
                        </div>
                        
                        {/* Technologies */}
                        <div className="flex flex-wrap gap-2 mb-6">
                            {project.technologies && Array.isArray(project.technologies) ? project.technologies.map((tech: string, techIndex: number) => (
                                <span 
                                    key={techIndex} 
                                    className="px-3 py-1 bg-gradient-to-r from-blue-100 to-purple-100 dark:from-blue-900/50 dark:to-purple-900/50 text-blue-800 dark:text-blue-200 text-xs font-medium rounded-full border border-blue-200/50 dark:border-blue-700/50 transition-colors duration-200"
                                >
                                    {tech}
                                </span>
                            )) : null}
                        </div>
                        
                        {/* Bottom Actions */}
                        <div className="flex space-x-3">
                            <Link 
                                href={`/project/${project.slug || project.title.toLowerCase().replace(/\s+/g, '-')}`}
                                className="flex-1 flex items-center justify-center px-4 py-3 bg-gray-900 dark:bg-gray-100 hover:bg-gray-700 dark:hover:bg-gray-300 text-white dark:text-gray-900 font-semibold rounded-lg transition-all duration-300 hover:scale-105 hover:shadow-lg cursor-pointer"
                            >
                                <ExternalLink className="w-4 h-4 mr-2" />
                                View Project
                            </Link>
                            {project.github && (
                                <a 
                                    href={project.github}
                                    target="_blank" 
                                    rel="noopener noreferrer"
                                    className="flex items-center justify-center px-4 py-3 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-300 font-semibold rounded-lg transition-all duration-300 border border-gray-200 dark:border-gray-600 hover:scale-105 hover:shadow-lg hover:border-gray-300 dark:hover:border-gray-500 cursor-pointer"
                                >
                                    <Github className="w-4 h-4 mr-2" />
                                    Source Code
                                </a>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        ));
    };

    return (
        <section id="projects" className="py-32 bg-gradient-to-br from-gray-50 via-white to-gray-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 transition-colors duration-300 relative overflow-hidden border-t border-gray-200/50 dark:border-gray-700/50">
            {/* Section Accent */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-orange-500 via-red-500 to-orange-500 z-10"></div>
            {/* Modern Background Elements - Optimized for performance */}
            <div className="absolute inset-0">
                {/*   gradient orbs - Only if motion is not reduced */}
                {!reducedMotion && (
                    <>
                        <div className="absolute top-20 left-20 w-72 h-72 bg-gradient-to-br from-purple-400/20 to-pink-600/20 rounded-full blur-3xl animate-pulse" style={{ animationDuration: '8s' }}></div>
                        <div className="absolute bottom-20 right-20 w-96 h-96 bg-gradient-to-tl from-blue-400/15 to-purple-500/15 rounded-full blur-3xl animate-pulse" style={{ animationDuration: '10s', animationDelay: '2s' }}></div>
                    </>
                )}
                
                {/* Static background elements for reduced motion */}
                {reducedMotion && (
                    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-br from-green-400/10 to-blue-500/10 rounded-full blur-3xl"></div>
                )}
                
                {/* Floating geometric shapes - Only if motion is not reduced */}
                {!reducedMotion && (
                    <>
                        <div className="absolute top-32 right-32 w-4 h-4 bg-purple-500/30 rotate-45 animate-bounce" style={{ animationDuration: '3s' }}></div>
                        <div className="absolute bottom-32 left-32 w-6 h-6 bg-blue-500/30 rounded-full animate-bounce" style={{ animationDuration: '4s', animationDelay: '1s' }}></div>
                    </>
                )}
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                {/* Simple Modern Header */}
                <div className="text-center mb-16">
                    <div className="inline-flex items-center px-6 py-3 bg-gray-100 dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 mb-6">
                        <Code className="w-5 h-5 text-gray-600 dark:text-gray-400 mr-2" />
                        <span className="text-sm font-medium text-gray-600 dark:text-gray-400 uppercase tracking-wide">Featured Work</span>
                    </div>
                    
                    <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-gray-700 dark:text-gray-300 mb-8 tracking-tight leading-none">
                        <span className="text-gray-600 dark:text-gray-400">
                            Featured
                        </span>
                        <span className="text-3xl md:text-4xl lg:text-5xl text-gray-500 dark:text-gray-500 font-bold ml-4">
                            Projects
                        </span>
                    </h2>
                    
                    <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto leading-relaxed">
                        Some of my recent work and achievements
                    </p>
                </div>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8" style={{ overflow: 'visible' }}>
                    {renderProjects()}
                </div>
            </div>
        </section>
    );
};
