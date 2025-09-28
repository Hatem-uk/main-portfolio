import { Head, Link } from '@inertiajs/react';
import { useState, useEffect, useRef } from 'react';
import { getImageWithFallback, handleImageError } from '../lib/imageUtils';
import { 
    ArrowLeft, 
    ExternalLink, 
    Github, 
    Calendar, 
    User, 
    Code, 
    Database, 
    Globe, 
    Smartphone, 
    Cloud, 
    Shield, 
    Zap, 
    Users, 
    Award, 
    Star,
    ChevronRight,
    CheckCircle,
    Clock,
    Target,
    Rocket,
    Play,
    ChevronLeft,
    ChevronDown,
    Maximize2,
    Minimize2
} from 'lucide-react';

interface ProjectDetailProps {
    project: {
        title: string;
        description: string;
        short_description?: string;
        additional_details?: string;
        image: string;
        technologies: string[];
        link: string;
        github: string;
        status: string;
        duration: string;
        team: string;
        features: string[];
        challenges: string[];
        solutions: string[];
        results: string[];
        gallery: string[];
        video?: string;
        screenshots: string[];
        codeExamples: {
            title: string;
            language: string;
            code: string;
            description: string;
        }[];
    };
}

const ProjectDetail: React.FC<ProjectDetailProps> = ({ project }) => {
    const [isDarkMode, setIsDarkMode] = useState(false);
    const [currentImageIndex, setCurrentImageIndex] = useState(0);
    const [isVideoPlaying, setIsVideoPlaying] = useState(false);
    const [isFullscreen, setIsFullscreen] = useState(false);
    const [activeTab, setActiveTab] = useState('overview');
    const [videoProgress, setVideoProgress] = useState(0);
    const [videoDuration, setVideoDuration] = useState(0);
    const [videoCurrentTime, setVideoCurrentTime] = useState(0);
    const [isVideoLoading, setIsVideoLoading] = useState(false);
    const [isImageModalOpen, setIsImageModalOpen] = useState(false);
    const videoRef = useRef<HTMLVideoElement>(null);
    const imageScrollerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const savedTheme = localStorage.getItem('theme');
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        setIsDarkMode(savedTheme === 'dark' || (!savedTheme && prefersDark));
    }, []);

    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (isImageModalOpen) {
                if (e.key === 'Escape') {
                    closeImageModal();
                } else if (e.key === 'ArrowLeft') {
                    prevImage();
                } else if (e.key === 'ArrowRight') {
                    nextImage();
                }
            }
        };

        document.addEventListener('keydown', handleKeyDown);
        return () => document.removeEventListener('keydown', handleKeyDown);
    }, [isImageModalOpen]);

    const nextImage = () => {
        const screenshotsLength = Array.isArray(project.screenshots) ? project.screenshots.length : 1;
        setCurrentImageIndex((prev) => (prev + 1) % screenshotsLength);
    };

    const prevImage = () => {
        const screenshotsLength = Array.isArray(project.screenshots) ? project.screenshots.length : 1;
        setCurrentImageIndex((prev) => (prev - 1 + screenshotsLength) % screenshotsLength);
    };

    const toggleVideo = () => {
        if (videoRef.current) {
            try {
                if (isVideoPlaying) {
                    videoRef.current.pause();
                } else {
                    videoRef.current.play().catch(error => {
                        // Video play failed
                    });
                }
                setIsVideoPlaying(!isVideoPlaying);
            } catch (error) {
                // Video toggle error
            }
        }
    };

    const handleVideoTimeUpdate = () => {
        if (videoRef.current) {
            const current = videoRef.current.currentTime;
            const duration = videoRef.current.duration;
            setVideoCurrentTime(current);
            setVideoProgress((current / duration) * 100);
        }
    };

    const handleVideoLoadedMetadata = () => {
        if (videoRef.current) {
            setVideoDuration(videoRef.current.duration);
            setIsVideoLoading(false);
        }
    };

    const handleVideoLoadStart = () => {
        setIsVideoLoading(true);
    };

    const formatTime = (seconds: number) => {
        const mins = Math.floor(seconds / 60);
        const secs = Math.floor(seconds % 60);
        return `${mins}:${secs.toString().padStart(2, '0')}`;
    };

    const seekVideo = (e: React.MouseEvent<HTMLDivElement>) => {
        if (videoRef.current) {
            const rect = e.currentTarget.getBoundingClientRect();
            const clickX = e.clientX - rect.left;
            const width = rect.width;
            const percentage = clickX / width;
            const newTime = percentage * videoDuration;
            videoRef.current.currentTime = newTime;
        }
    };

    const openImageModal = () => {
        setIsImageModalOpen(true);
    };

    const closeImageModal = () => {
        setIsImageModalOpen(false);
    };

    const toggleFullscreen = () => {
        if (imageScrollerRef.current) {
            if (!isFullscreen) {
                imageScrollerRef.current.requestFullscreen();
            } else {
                document.exitFullscreen();
            }
            setIsFullscreen(!isFullscreen);
        }
    };

    const handleBackToProjects = (e: React.MouseEvent) => {
        e.preventDefault();
        // Use browser history to go back without reload
        window.history.back();
    };


    const techIcons: { [key: string]: React.ReactNode } = {
        'laravel': <Code className="w-5 h-5" />,
        'php': <Code className="w-5 h-5" />,
        'js': <Code className="w-5 h-5" />,
        'vue': <Code className="w-5 h-5" />,
        'react': <Code className="w-5 h-5" />,
        'mysql': <Database className="w-5 h-5" />,
        'aws': <Cloud className="w-5 h-5" />,
        'docker': <Cloud className="w-5 h-5" />,
        'git': <Github className="w-5 h-5" />,
        'api': <Globe className="w-5 h-5" />,
        'mobile': <Smartphone className="w-5 h-5" />,
        'security': <Shield className="w-5 h-5" />,
        'performance': <Zap className="w-5 h-5" />,
        'team': <Users className="w-5 h-5" />,
        'award': <Award className="w-5 h-5" />,
        'star': <Star className="w-5 h-5" />
    };

    return (
        <div className={`min-h-screen transition-colors duration-300 ${isDarkMode ? 'bg-gray-900 text-white' : 'bg-gray-50 text-gray-900'}`}>
            <Head title={`${project.title} - Project Details`} />
            
            {/* Header */}
            <header className={`sticky top-0 z-50 backdrop-blur-md border-b transition-colors duration-300 ${isDarkMode ? 'bg-gray-900/80 border-gray-800' : 'bg-white/80 border-gray-200'}`}>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between h-16">
                        <div className="flex items-center space-x-4">
                            <Link 
                                href="/#projects"
                                onClick={handleBackToProjects}
                                className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors duration-200 ${isDarkMode ? 'hover:bg-gray-800 text-gray-300 hover:text-white' : 'hover:bg-gray-100 text-gray-600 hover:text-gray-900'}`}
                            >
                                <ArrowLeft className="w-5 h-5" />
                                <span className="font-medium">Back to Projects</span>
                            </Link>
                        </div>
                        
                        <div className="flex items-center space-x-4">
                            <a 
                                href={project.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors duration-200 ${isDarkMode ? 'bg-blue-600 hover:bg-blue-700 text-white' : 'bg-blue-600 hover:bg-blue-700 text-white'}`}
                            >
                                <ExternalLink className="w-4 h-4" />
                                <span className="font-medium">Live Demo</span>
                            </a>
                            
                            <a 
                                href={project.github}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={`flex items-center space-x-2 px-4 py-2 rounded-lg border transition-colors duration-200 ${isDarkMode ? 'border-gray-700 hover:bg-gray-800 text-gray-300 hover:text-white' : 'border-gray-300 hover:bg-gray-100 text-gray-600 hover:text-gray-900'}`}
                            >
                                <Github className="w-4 h-4" />
                                <span className="font-medium">Source Code</span>
                            </a>
                        </div>
                    </div>
                </div>
            </header>

            {/* Hero Section */}
            <section className="py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="space-y-12">
                        {/* Project Header */}
                        <div className="text-center space-y-6">
                            <div className="flex items-center justify-center space-x-3">
                                <div className={`px-4 py-2 rounded-full text-sm font-semibold ${isDarkMode ? 'bg-green-900/30 text-green-400 border border-green-800' : 'bg-green-100 text-green-800 border border-green-200'}`}>
                                    <div className="flex items-center space-x-2">
                                        <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                                        <span>{project.status}</span>
                                    </div>
                                </div>
                                <div className={`px-4 py-2 rounded-full text-sm font-semibold ${isDarkMode ? 'bg-blue-900/30 text-blue-400 border border-blue-800' : 'bg-blue-100 text-blue-800 border border-blue-200'}`}>
                                    <Clock className="w-4 h-4 mr-1" />
                                    {project.duration}
                                </div>
                                <div className={`px-4 py-2 rounded-full text-sm font-semibold ${isDarkMode ? 'bg-purple-900/30 text-purple-400 border border-purple-800' : 'bg-purple-100 text-purple-800 border border-purple-200'}`}>
                                    <Users className="w-4 h-4 mr-1" />
                                    {project.team}
                                </div>
                            </div>
                            
                            <h1 className={`text-6xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                                {project.title}
                            </h1>
                            
                            <p className={`text-xl leading-relaxed max-w-4xl mx-auto ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                                {project.description}
                            </p>
                            
                            {/* Technologies */}
                            {Array.isArray(project.technologies) && project.technologies.length > 0 && (
                                <div className={`mt-8 p-6 rounded-xl border ${isDarkMode ? 'bg-gray-800 border-gray-700' : 'bg-gray-50 border-gray-200'}`}>
                                    <h3 className={`text-lg font-semibold mb-4 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                                        Technologies Used
                                    </h3>
                                    <div className="flex flex-wrap gap-2">
                                        {project.technologies.map((tech, index) => (
                                            <span 
                                                key={index}
                                                className={`px-3 py-1 rounded-full text-sm font-medium ${isDarkMode ? 'bg-blue-900/30 text-blue-400 border border-blue-700/50' : 'bg-blue-100 text-blue-800 border border-blue-200'}`}
                                            >
                                                {tech}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* Additional Details */}
                            {project.additional_details && (
                                <div className={`mt-8 p-6 rounded-xl border ${isDarkMode ? 'bg-gray-800 border-gray-700' : 'bg-gray-50 border-gray-200'}`}>
                                    <h3 className={`text-lg font-semibold mb-3 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                                        Additional Details
                                    </h3>
                                    <p className={`text-sm leading-relaxed ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                                        {project.additional_details}
                                    </p>
                                </div>
                            )}
                        </div>

                        {/* Media Section */}
                        <div className="grid lg:grid-cols-2 gap-8">
                            {/* Video Section */}
                            {project.video && (
                                <div className="space-y-4">
                                    <h3 className={`text-2xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                                        Project Demo
                                    </h3>
                                    <div className="relative rounded-2xl overflow-hidden shadow-2xl bg-black group">
                                        {project.video.includes('youtube.com') || project.video.includes('youtu.be') ? (
                                            // YouTube Video Embed
                                            <div className="relative w-full h-80">
                                                <iframe
                                                    src={`https://www.youtube.com/embed/${project.video.includes('youtu.be') ? project.video.split('youtu.be/')[1]?.split('?')[0] : project.video.split('v=')[1]?.split('&')[0]}`}
                                                    title={`${project.title} Demo Video`}
                                                    className="w-full h-full"
                                                    frameBorder="0"
                                                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                                    allowFullScreen
                                                ></iframe>
                                                
                                                {/* YouTube Overlay Info */}
                                                <div className="absolute top-4 left-4 bg-red-600/90 backdrop-blur-sm rounded-lg px-3 py-2">
                                                    <div className="flex items-center space-x-2">
                                                        <div className="w-2 h-2 bg-white rounded-full"></div>
                                                        <h4 className="text-white text-sm font-semibold">
                                                            YouTube Video
                                                        </h4>
                                                    </div>
                                                </div>
                                                
                                                {/* YouTube Link Button */}
                                                <div className="absolute top-4 right-4">
                                                    <a 
                                                        href={project.video}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="w-10 h-10 bg-red-600 hover:bg-red-700 rounded-full flex items-center justify-center shadow-lg transition-all duration-300 hover:scale-110"
                                                        title="Open in YouTube"
                                                    >
                                                        <ExternalLink className="w-5 h-5 text-white" />
                                                    </a>
                                                </div>
                                            </div>
                                        ) : project.video.includes('vimeo.com') ? (
                                            // Vimeo Video Embed
                                            <div className="relative w-full h-80">
                                                <iframe
                                                    src={`https://player.vimeo.com/video/${project.video.split('vimeo.com/')[1]?.split('?')[0]}`}
                                                    title={`${project.title} Demo Video`}
                                                    className="w-full h-full"
                                                    frameBorder="0"
                                                    allow="autoplay; fullscreen; picture-in-picture"
                                                    allowFullScreen
                                                ></iframe>
                                                
                                                {/* Vimeo Overlay Info */}
                                                <div className="absolute top-4 left-4 bg-blue-600/90 backdrop-blur-sm rounded-lg px-3 py-2">
                                                    <div className="flex items-center space-x-2">
                                                        <div className="w-2 h-2 bg-white rounded-full"></div>
                                                        <h4 className="text-white text-sm font-semibold">
                                                            Vimeo Video
                                                        </h4>
                                                    </div>
                                                </div>
                                                
                                                {/* Vimeo Link Button */}
                                                <div className="absolute top-4 right-4">
                                                    <a 
                                                        href={project.video}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="w-10 h-10 bg-blue-600 hover:bg-blue-700 rounded-full flex items-center justify-center shadow-lg transition-all duration-300 hover:scale-110"
                                                        title="Open in Vimeo"
                                                    >
                                                        <ExternalLink className="w-5 h-5 text-white" />
                                                    </a>
                                                </div>
                                            </div>
                                        ) : (
                                            // Local Video Player
                                            <>
                                                <video 
                                                    ref={videoRef}
                                                    className="w-full h-80 object-cover"
                                                    poster={project.image}
                                                    onClick={toggleVideo}
                                                    onPlay={() => setIsVideoPlaying(true)}
                                                    onPause={() => setIsVideoPlaying(false)}
                                                    onEnded={() => setIsVideoPlaying(false)}
                                                    onError={(e) => {
                                                        // Video error
                                                        setIsVideoPlaying(false);
                                                    }}
                                                    onTimeUpdate={handleVideoTimeUpdate}
                                                    onLoadedMetadata={handleVideoLoadedMetadata}
                                                    onLoadStart={handleVideoLoadStart}
                                                    preload="metadata"
                                                >
                                                    <source src={project.video} type="video/mp4" />
                                                    <source src={project.video.replace('.mp4', '.webm')} type="video/webm" />
                                                    Your browser does not support the video tag.
                                                </video>
                                                
                                                {/* Video Controls Overlay */}
                                                <div className={`absolute inset-0 flex items-center justify-center transition-all duration-300 cursor-pointer ${
                                                    isVideoPlaying ? 'bg-black/0 hover:bg-black/10' : 'bg-black/30 hover:bg-black/20'
                                                }`}>
                                                    <button 
                                                        onClick={toggleVideo}
                                                        className={`w-20 h-20 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 shadow-2xl ${
                                                            isVideoPlaying 
                                                                ? 'bg-red-600/90 hover:bg-red-600 text-white' 
                                                                : 'bg-white/95 hover:bg-white text-gray-900'
                                                        }`}
                                                    >
                                                        {isVideoPlaying ? (
                                                            <div className="w-8 h-8 bg-white rounded-sm"></div>
                                                        ) : (
                                                            <Play className="w-8 h-8 ml-1" />
                                                        )}
                                                    </button>
                                                </div>
                                                
                                                {/* Video Progress Bar */}
                                                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                                    <div className="flex items-center space-x-3">
                                                        <button 
                                                            onClick={toggleVideo}
                                                            className="text-white hover:text-gray-300 transition-colors"
                                                        >
                                                            {isVideoPlaying ? (
                                                                <div className="w-4 h-4 bg-white rounded-sm"></div>
                                                            ) : (
                                                                <Play className="w-4 h-4" />
                                                            )}
                                                        </button>
                                                        
                                                        <div 
                                                            className="flex-1 bg-gray-600 rounded-full h-1 cursor-pointer"
                                                            onClick={seekVideo}
                                                        >
                                                            <div 
                                                                className="bg-white h-1 rounded-full transition-all duration-100"
                                                                style={{ width: `${videoProgress}%` }}
                                                            ></div>
                                                        </div>
                                                        
                                                        <span className="text-white text-sm font-medium">
                                                            {formatTime(videoCurrentTime)} / {formatTime(videoDuration)}
                                                        </span>
                                                        
                                                        <button 
                                                            className="text-white hover:text-gray-300 transition-colors"
                                                            onClick={() => {
                                                                if (videoRef.current) {
                                                                    videoRef.current.requestFullscreen();
                                                                }
                                                            }}
                                                        >
                                                            <Maximize2 className="w-4 h-4" />
                                                        </button>
                                                    </div>
                                                </div>
                                                
                                                {/* Video Title Overlay */}
                                                <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-sm rounded-lg px-3 py-2">
                                                    <h4 className="text-white text-sm font-semibold">
                                                        {project.title} Demo
                                                    </h4>
                                                </div>
                                                
                                                {/* Loading Indicator */}
                                                {isVideoLoading && (
                                                    <div className="absolute inset-0 flex items-center justify-center bg-black/50">
                                                        <div className="w-8 h-8 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                                                    </div>
                                                )}
                                            </>
                                        )}
                                    </div>
                                    
                                    {/* Video Info */}
                                    <div className={`p-4 rounded-lg ${isDarkMode ? 'bg-gray-800' : 'bg-gray-50'}`}>
                                        <div className="flex items-center justify-between">
                                            <div>
                                                <p className={`font-semibold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                                                    Project Demo Video
                                                </p>
                                                <p className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                                                    {project.video.includes('youtube.com') || project.video.includes('youtu.be') 
                                                        ? 'YouTube Video • Click to play • Full screen available'
                                                        : project.video.includes('vimeo.com')
                                                        ? 'Vimeo Video • Click to play • Full screen available'
                                                        : 'Local Video • Click to play • Full screen available'
                                                    }
                                                </p>
                                            </div>
                                            <div className="flex space-x-2">
                                                <button className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
                                                    isDarkMode 
                                                        ? 'bg-gray-700 text-gray-300 hover:bg-gray-600' 
                                                        : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                                                }`}>
                                                    HD
                                                </button>
                                                <button className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
                                                    isDarkMode 
                                                        ? 'bg-gray-700 text-gray-300 hover:bg-gray-600' 
                                                        : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                                                }`}>
                                                    Auto
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* Image Scroller */}
                            <div className="space-y-4">
                                <h3 className={`text-2xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                                    Screenshots
                                </h3>
                                <div 
                                    ref={imageScrollerRef}
                                    className="relative rounded-2xl overflow-hidden shadow-2xl bg-gray-100 dark:bg-gray-800"
                                >
                                    <img 
                                        src={getImageWithFallback(Array.isArray(project.screenshots) && project.screenshots.length > 0 ? project.screenshots[currentImageIndex] : null)} 
                                        alt={`${project.title} Screenshot ${currentImageIndex + 1}`}
                                        className="w-full h-80 object-contain bg-white dark:bg-gray-900 cursor-pointer hover:opacity-90 transition-opacity duration-200"
                                        onError={(e) => handleImageError(e)}
                                        onClick={openImageModal}
                                    />
                                    
                                    {/* Navigation Arrows */}
                                    <button 
                                        onClick={prevImage}
                                        className="absolute left-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-white/90 hover:bg-white rounded-full flex items-center justify-center shadow-lg transition-all duration-300 hover:scale-110"
                                    >
                                        <ChevronLeft className="w-6 h-6 text-gray-900" />
                                    </button>
                                    
                                    <button 
                                        onClick={nextImage}
                                        className="absolute right-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-white/90 hover:bg-white rounded-full flex items-center justify-center shadow-lg transition-all duration-300 hover:scale-110"
                                    >
                                        <ChevronRight className="w-6 h-6 text-gray-900" />
                                    </button>
                                    
                                    
                                    {/* Image Counter */}
                                    <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 px-4 py-2 bg-black/50 rounded-full">
                                        <span className="text-white text-sm font-medium">
                                            {currentImageIndex + 1} / {Array.isArray(project.screenshots) ? project.screenshots.length : 1}
                                        </span>
                                    </div>
                                </div>
                                
                                {/* Thumbnail Navigation */}
                                <div className="flex space-x-2 overflow-x-auto pb-2">
                                    {Array.isArray(project.screenshots) && project.screenshots.map((screenshot, index) => (
                                        <button
                                            key={index}
                                            onClick={() => setCurrentImageIndex(index)}
                                            className={`flex-shrink-0 w-20 h-16 rounded-lg overflow-hidden border-2 transition-all duration-200 ${
                                                index === currentImageIndex 
                                                    ? 'border-blue-500 scale-105' 
                                                    : 'border-gray-300 hover:border-gray-400'
                                            }`}
                                        >
                                            <img
                                                src={getImageWithFallback(screenshot)}
                                                alt={`Thumbnail ${index + 1}`}
                                                className="w-full h-full object-contain bg-white dark:bg-gray-800"
                                                onError={(e) => handleImageError(e)}
                                            />
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Code Examples Section */}
            <section className="py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h2 className={`text-3xl font-bold mb-4 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                            Code Examples
                        </h2>
                        <p className={`text-lg ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                            Real code snippets from the project
                        </p>
                    </div>
                    
                    {Array.isArray(project.codeExamples) && project.codeExamples.length > 0 ? (
                        <div className="grid md:grid-cols-2 gap-8">
                            {project.codeExamples.map((example, index) => (
                                <div 
                                    key={index}
                                    className={`rounded-2xl border overflow-hidden shadow-lg transition-all duration-300 hover:shadow-xl hover:scale-105 ${isDarkMode ? 'bg-gray-800 border-gray-700 hover:border-gray-600' : 'bg-white border-gray-200 hover:border-gray-300'}`}
                                >
                                    {/* Header */}
                                    <div className={`px-6 py-4 border-b ${isDarkMode ? 'bg-gray-700 border-gray-600' : 'bg-gray-50 border-gray-200'}`}>
                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center space-x-3">
                                                <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${isDarkMode ? 'bg-blue-900/30 text-blue-400' : 'bg-blue-100 text-blue-600'}`}>
                                                    <Code className="w-5 h-5" />
                                                </div>
                                                <div>
                                                    <h3 className={`font-semibold text-lg ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                                                        {example.title || `Code Example ${index + 1}`}
                                                    </h3>
                                                    <p className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                                                        {example.description || 'Code snippet from the project'}
                                                    </p>
                                                </div>
                                            </div>
                                            <div className="flex items-center space-x-2">
                                                <span className={`px-3 py-1 rounded-full text-xs font-medium ${isDarkMode ? 'bg-green-900/30 text-green-400 border border-green-700/50' : 'bg-green-100 text-green-800 border border-green-200'}`}>
                                                    {example.language || 'Code'}
                                                </span>
                                                <span className={`px-2 py-1 rounded-full text-xs font-medium ${isDarkMode ? 'bg-gray-700 text-gray-300' : 'bg-gray-200 text-gray-700'}`}>
                                                    #{index + 1}
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                    
                                    {/* Code Block */}
                                    <div className="relative">
                                        <div className={`p-6 ${isDarkMode ? 'bg-gray-900' : 'bg-gray-50'}`}>
                                            <pre className={`text-sm overflow-x-auto font-mono leading-relaxed ${isDarkMode ? 'text-gray-300' : 'text-gray-800'}`}>
                                                <code className="block whitespace-pre-wrap">{example.code}</code>
                                            </pre>
                                        </div>
                                        
                                        {/* Copy Button */}
                                        <button 
                                            onClick={() => {
                                                navigator.clipboard.writeText(example.code);
                                                // You could add a toast notification here
                                            }}
                                            className={`absolute top-4 right-4 px-3 py-1 rounded-lg text-xs font-medium transition-all duration-200 hover:scale-105 ${isDarkMode ? 'bg-gray-700 hover:bg-gray-600 text-gray-300 hover:text-white' : 'bg-gray-200 hover:bg-gray-300 text-gray-700 hover:text-gray-900'}`}
                                        >
                                            📋 Copy
                                        </button>
                                    </div>
                                    
                                    {/* Footer */}
                                    <div className={`px-6 py-3 border-t ${isDarkMode ? 'bg-gray-700 border-gray-600' : 'bg-gray-50 border-gray-200'}`}>
                                        <div className="flex items-center justify-between text-xs">
                                            <span className={`${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                                                Lines: {example.code.split('\n').length}
                                            </span>
                                            <span className={`${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                                                Characters: {example.code.length}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className={`text-center py-12 ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                            <Code className="w-16 h-16 mx-auto mb-4 opacity-50" />
                            <p className="text-lg">No code examples available for this project</p>
                        </div>
                    )}
                </div>
            </section>

            {/* Features Section */}
            <section className="py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h2 className={`text-3xl font-bold mb-4 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                            Key Features
                        </h2>
                        <p className={`text-lg ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                            Main features and functionalities of the project
                        </p>
                    </div>
                    
                    {Array.isArray(project.features) && project.features.length > 0 ? (
                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {project.features.map((feature, index) => (
                                <div 
                                    key={index}
                                    className={`p-6 rounded-xl border transition-all duration-300 hover:scale-105 hover:shadow-lg ${isDarkMode ? 'bg-gray-800 border-gray-700 hover:border-gray-600' : 'bg-white border-gray-200 hover:border-gray-300'}`}
                                >
                                    <div className="flex items-start space-x-4">
                                        <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${isDarkMode ? 'bg-green-900/30 text-green-400' : 'bg-green-100 text-green-600'}`}>
                                            <CheckCircle className="w-6 h-6" />
                                        </div>
                                        <div className="flex-1">
                                            <h3 className={`font-semibold mb-2 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                                                Feature {index + 1}
                                            </h3>
                                            <p className={`text-sm leading-relaxed ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                                                {feature}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className={`text-center py-12 ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                            <CheckCircle className="w-16 h-16 mx-auto mb-4 opacity-50" />
                            <p className="text-lg">No features listed for this project</p>
                        </div>
                    )}
                </div>
            </section>

            {/* Challenges & Solutions */}
            <section className="py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid lg:grid-cols-2 gap-12">
                        {/* Challenges */}
                        <div>
                            <h2 className={`text-3xl font-bold mb-8 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                                Challenges Faced
                            </h2>
                            {Array.isArray(project.challenges) && project.challenges.length > 0 ? (
                                <div className="space-y-6">
                                    {project.challenges.map((challenge, index) => (
                                        <div 
                                            key={index}
                                            className={`p-6 rounded-xl border transition-all duration-300 hover:scale-105 hover:shadow-lg ${isDarkMode ? 'bg-gray-800 border-gray-700 hover:border-gray-600' : 'bg-white border-gray-200 hover:border-gray-300'}`}
                                        >
                                            <div className="flex items-start space-x-4">
                                                <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${isDarkMode ? 'bg-red-900/30 text-red-400' : 'bg-red-100 text-red-600'}`}>
                                                    <Target className="w-6 h-6" />
                                                </div>
                                                <div className="flex-1">
                                                    <h3 className={`font-semibold mb-2 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                                                        Challenge {index + 1}
                                                    </h3>
                                                    <p className={`text-sm leading-relaxed ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                                                        {challenge}
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <div className={`text-center py-12 ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                                    <Target className="w-16 h-16 mx-auto mb-4 opacity-50" />
                                    <p className="text-lg">No challenges listed for this project</p>
                                </div>
                            )}
                        </div>

                        {/* Solutions */}
                        <div>
                            <h2 className={`text-3xl font-bold mb-8 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                                Solutions Implemented
                            </h2>
                            {Array.isArray(project.solutions) && project.solutions.length > 0 ? (
                                <div className="space-y-6">
                                    {project.solutions.map((solution, index) => (
                                        <div 
                                            key={index}
                                            className={`p-6 rounded-xl border transition-all duration-300 hover:scale-105 hover:shadow-lg ${isDarkMode ? 'bg-gray-800 border-gray-700 hover:border-gray-600' : 'bg-white border-gray-200 hover:border-gray-300'}`}
                                        >
                                            <div className="flex items-start space-x-4">
                                                <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${isDarkMode ? 'bg-blue-900/30 text-blue-400' : 'bg-blue-100 text-blue-600'}`}>
                                                    <Rocket className="w-6 h-6" />
                                                </div>
                                                <div className="flex-1">
                                                    <h3 className={`font-semibold mb-2 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                                                        Solution {index + 1}
                                                    </h3>
                                                    <p className={`text-sm leading-relaxed ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                                                        {solution}
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <div className={`text-center py-12 ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                                    <Rocket className="w-16 h-16 mx-auto mb-4 opacity-50" />
                                    <p className="text-lg">No solutions listed for this project</p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </section>

            {/* Results Section */}
            <section className="py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h2 className={`text-3xl font-bold mb-4 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                            Project Results
                        </h2>
                        <p className={`text-lg ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                            Achievements and outcomes of the project
                        </p>
                    </div>
                    
                    {Array.isArray(project.results) && project.results.length > 0 ? (
                        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                            {project.results.map((result, index) => (
                                <div 
                                    key={index}
                                    className={`p-6 rounded-xl border text-center transition-all duration-300 hover:scale-105 hover:shadow-lg ${isDarkMode ? 'bg-gray-800 border-gray-700 hover:border-gray-600' : 'bg-white border-gray-200 hover:border-gray-300'}`}
                                >
                                    <div className={`w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center ${isDarkMode ? 'bg-gradient-to-br from-green-500 to-emerald-600 text-white' : 'bg-gradient-to-br from-green-100 to-emerald-100 text-green-600'}`}>
                                        <Award className="w-8 h-8" />
                                    </div>
                                    <h3 className={`font-semibold mb-2 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                                        Achievement {index + 1}
                                    </h3>
                                    <p className={`text-sm leading-relaxed ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                                        {result}
                                    </p>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className={`text-center py-12 ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                            <Award className="w-16 h-16 mx-auto mb-4 opacity-50" />
                            <p className="text-lg">No results listed for this project</p>
                        </div>
                    )}
                </div>
            </section>

            {/* Call to Action */}
            <section className="py-20">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <div className={`p-12 rounded-2xl border ${isDarkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
                        <h2 className={`text-3xl font-bold mb-6 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                            Interested in this project?
                        </h2>
                        <p className={`text-lg mb-8 ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                            Check out the live demo or explore the source code to learn more about the implementation.
                        </p>
                        
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <a 
                                href={project.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center justify-center space-x-2 px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-semibold rounded-xl transition-all duration-300 hover:scale-105 hover:shadow-xl"
                            >
                                <ExternalLink className="w-5 h-5" />
                                <span>View Live Demo</span>
                            </a>
                            
                            <a 
                                href={project.github}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={`flex items-center justify-center space-x-2 px-8 py-4 border font-semibold rounded-xl transition-all duration-300 hover:scale-105 hover:shadow-xl ${isDarkMode ? 'border-gray-600 hover:bg-gray-700 text-gray-300 hover:text-white' : 'border-gray-300 hover:bg-gray-100 text-gray-600 hover:text-gray-900'}`}
                            >
                                <Github className="w-5 h-5" />
                                <span>View Source Code</span>
                            </a>
                        </div>
                    </div>
                </div>
            </section>
            
            {/* Image Modal */}
            {isImageModalOpen && (
                <div 
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm"
                    onClick={closeImageModal}
                >
                    <div 
                        className="relative max-w-7xl max-h-[90vh] mx-4"
                        onClick={(e) => e.stopPropagation()}
                    >
                        {/* Close Button */}
                        <button
                            onClick={closeImageModal}
                            className="absolute top-4 right-4 z-10 w-10 h-10 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center text-white transition-all duration-200 hover:scale-110"
                        >
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>
                        
                        {/* Navigation Arrows */}
                        <button
                            onClick={prevImage}
                            className="absolute left-4 top-1/2 transform -translate-y-1/2 z-10 w-12 h-12 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center text-white transition-all duration-200 hover:scale-110"
                        >
                            <ChevronLeft className="w-6 h-6" />
                        </button>
                        
                        <button
                            onClick={nextImage}
                            className="absolute right-4 top-1/2 transform -translate-y-1/2 z-10 w-12 h-12 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center text-white transition-all duration-200 hover:scale-110"
                        >
                            <ChevronRight className="w-6 h-6" />
                        </button>
                        
                        {/* Image */}
                        <img
                            src={getImageWithFallback(Array.isArray(project.screenshots) && project.screenshots.length > 0 ? project.screenshots[currentImageIndex] : null)}
                            alt={`${project.title} Screenshot ${currentImageIndex + 1}`}
                            className="max-w-full max-h-[90vh] object-contain rounded-lg shadow-2xl"
                            onError={(e) => handleImageError(e)}
                        />
                        
                        {/* Image Counter */}
                        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 px-4 py-2 bg-black/50 rounded-full">
                            <span className="text-white text-sm font-medium">
                                {currentImageIndex + 1} / {Array.isArray(project.screenshots) ? project.screenshots.length : 1}
                            </span>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ProjectDetail;
