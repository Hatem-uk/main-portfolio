import { useState, useRef } from 'react';
import { ChevronDown, Linkedin, Github, Twitter } from 'lucide-react';
import { VSCodeTyping } from '../../components/TextComponents';
import PixelTransition from '../../components/PixelTransition';
import { getImageUrl } from '../../lib/imageUtils';

interface HeroSectionProps {
    reducedMotion: boolean;
    playClickSound: () => void;
    playHoverSound: () => void;
    showCountdown: boolean;
    setShowCountdown: (show: boolean) => void;
    countdown: number;
    setCountdown: (count: number) => void;
    showVideo: boolean;
    setShowVideo: (show: boolean) => void;
    showPixelTransition: boolean;
    setShowPixelTransition: (show: boolean) => void;
    isHovering: boolean;
    setIsHovering: (hovering: boolean) => void;
    videoRef: React.RefObject<HTMLVideoElement | null>;
    videoMuted: boolean;
    toggleVideoMute: () => void;
    imageContainerRef: React.RefObject<HTMLDivElement | null>;
}

export const HeroSection = ({
    reducedMotion,
    playClickSound,
    playHoverSound,
    showCountdown,
    setShowCountdown,
    countdown,
    setCountdown,
    showVideo,
    setShowVideo,
    showPixelTransition,
    setShowPixelTransition,
    isHovering,
    setIsHovering,
    videoRef,
    videoMuted,
    toggleVideoMute,
    imageContainerRef
}: HeroSectionProps) => {
    return (
        <section id="hero" className="min-h-screen flex items-center justify-center relative bg-gradient-to-br from-gray-50 via-white to-gray-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 transition-colors duration-300 pt-28 sm:pt-32 md:pt-36 lg:pt-0 pb-8 sm:pb-12 md:pb-16 lg:pb-20" style={{position: 'relative', minHeight: '100vh'}}>
            {/*   Background Elements - Optimized for performance */}
            <div className="absolute inset-0">
                {/* Dynamic gradient overlay - Only if motion is not reduced */}
                {!reducedMotion && (
                    <>
                <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-blue-50/40 via-transparent to-purple-50/30 dark:from-gray-800/20 dark:to-transparent animate-pulse" style={{ animationDuration: '8s' }}></div>
                
                        {/* Floating animated orbs - Reduced count */}
                <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-gradient-to-br from-blue-100/30 to-purple-100/20 dark:bg-blue-900/10 rounded-full blur-3xl animate-bounce" style={{ animationDuration: '6s', animationDelay: '0s' }}></div>
                <div className="absolute bottom-1/4 left-1/4 w-80 h-80 bg-gradient-to-tl from-purple-100/25 to-blue-100/20 dark:bg-purple-900/10 rounded-full blur-2xl animate-bounce" style={{ animationDuration: '8s', animationDelay: '2s' }}></div>
                    </>
                )}
                
                {/* Static background elements for reduced motion */}
                {reducedMotion && (
                    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gradient-to-br from-indigo-50/20 to-transparent dark:from-indigo-900/5 rounded-full blur-3xl"></div>
                )}
                <div className="absolute top-1/6 right-1/6 w-64 h-64 bg-gradient-to-br from-green-100/20 to-blue-100/15 dark:from-green-900/5 dark:to-blue-900/5 rounded-full blur-2xl animate-ping" style={{ animationDuration: '12s', animationDelay: '1s' }}></div>
                <div className="absolute bottom-1/6 left-1/6 w-72 h-72 bg-gradient-to-tl from-orange-100/15 to-pink-100/10 dark:from-orange-900/5 dark:to-pink-900/5 rounded-full blur-3xl animate-ping" style={{ animationDuration: '14s', animationDelay: '3s' }}></div>
                
                 <div className="absolute top-0 left-0 w-full h-full opacity-[0.03] dark:opacity-[0.05]" style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M11 18c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm48 25c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm-43-7c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm63 31c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM34 90c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm56-76c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM12 86c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm28-65c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm23-11c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-6 60c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm29 22c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zM32 63c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm57-13c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-9-21c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM60 91c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM35 41c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM12 60c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2z' fill='%23000000' fill-opacity='0.1'/%3E%3C/svg%3E")`,
            }}></div>
                
                 <div className="absolute top-20 left-20 w-32 h-px bg-gradient-to-r from-transparent via-blue-200/30 to-transparent dark:via-blue-700/20 animate-pulse" style={{ animationDuration: '3s' }}></div>
                <div className="absolute bottom-20 right-20 w-24 h-px bg-gradient-to-r from-transparent via-purple-200/30 to-transparent dark:via-purple-700/20 animate-pulse" style={{ animationDuration: '4s', animationDelay: '1s' }}></div>
                <div className="absolute top-1/2 left-8 w-px h-32 bg-gradient-to-b from-transparent via-green-200/20 to-transparent dark:via-green-700/15 animate-bounce" style={{ animationDuration: '5s', animationDelay: '2s' }}></div>
                
                 <div className="absolute top-1/4 right-1/3 w-2 h-2 bg-blue-400/40 dark:bg-blue-600/40 rounded-full animate-ping" style={{ animationDuration: '3s' }}></div>
                <div className="absolute bottom-1/3 left-1/3 w-1.5 h-1.5 bg-purple-400/50 dark:bg-purple-600/50 rounded-full animate-ping" style={{ animationDuration: '4s', animationDelay: '1s' }}></div>
                <div className="absolute top-2/3 right-1/4 w-1 h-1 bg-green-400/60 dark:bg-green-600/60 rounded-full animate-ping" style={{ animationDuration: '5s', animationDelay: '2s' }}></div>
                <div className="absolute bottom-1/4 left-2/3 w-2.5 h-2.5 bg-orange-400/30 dark:bg-orange-600/30 rounded-full animate-ping" style={{ animationDuration: '6s', animationDelay: '3s' }}></div>
                
                 <div className="absolute top-1/3 left-1/3 w-4 h-4 border border-blue-300/20 dark:border-blue-700/20 rounded-full animate-spin" style={{ animationDuration: '20s' }}></div>
                <div className="absolute bottom-1/3 right-1/3 w-3 h-3 border border-purple-300/25 dark:border-purple-700/25 rounded-full animate-spin" style={{ animationDuration: '25s', animationDirection: 'reverse' }}></div>
                
                 <div className="absolute top-1/6 left-1/4 w-8 h-1 bg-gradient-to-r from-transparent via-blue-300/20 to-transparent dark:via-blue-700/15 animate-pulse" style={{ animationDuration: '4s' }}></div>
                <div className="absolute bottom-1/6 right-1/4 w-6 h-1 bg-gradient-to-r from-transparent via-purple-300/25 to-transparent dark:via-purple-700/20 animate-pulse" style={{ animationDuration: '5s', animationDelay: '1s' }}></div>
            </div>
            
            <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 lg:px-12 py-8 sm:py-12 md:py-16 lg:py-20 relative z-10">
                <div className="grid lg:grid-cols-12 gap-6 sm:gap-8 md:gap-10 lg:gap-12 items-center min-h-[70vh] sm:min-h-[75vh] md:min-h-[80vh]">
                     <div className="lg:col-span-7 space-y-4 sm:space-y-6 md:space-y-8 order-2 lg:order-1">
                         <div className="inline-flex items-center space-x-2 px-4 py-2 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-700 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
                            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                            <span className="text-sm font-medium text-green-700 dark:text-green-400">Available for work</span>
                        </div>
                        
                        {/*   Main Heading */}
                        <div className="space-y-3 sm:space-y-4 md:space-y-6">
                            <div className="whitespace-pre-line">
                                <div className="text-gray-900 dark:text-white text-4xl md:text-5xl lg:text-6xl font-black tracking-tight leading-none drop-shadow-lg">
                                    Hi, I'm
                                </div>
                                <div className="text-gray-700 dark:text-gray-300 text-4xl md:text-5xl lg:text-6xl font-black tracking-wider leading-none drop-shadow-md bg-gradient-to-r from-gray-800 to-gray-600 dark:from-gray-200 dark:to-gray-400 bg-clip-text text-transparent">
                                    Hatem Rabea Hamde
                                </div>
                                <VSCodeTyping 
                                    text={`Junior Full-Stack Developer

Experienced developer with 2+ years of expertise in building scalable web applications. Specializing in modern technologies and delivering high-quality solutions for business growth.`} 
                                    speed={0.05} 
                                    className="whitespace-pre-line" 
                                    reducedMotion={reducedMotion}
                                />
                            </div>
                        </div>
                        
                                 
                         <div className="grid grid-cols-3 gap-2 sm:gap-3 md:gap-4 animate-fade-in-up" style={{ animationDelay: '2s' }}>
                            <div className="text-center p-2 sm:p-3 md:p-4 bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm rounded-lg sm:rounded-xl border border-gray-200/60 dark:border-gray-600/60 hover:bg-white dark:hover:bg-gray-700 hover:scale-[1.02] transition-all duration-1000 ease-out shadow-lg dark:shadow-gray-900/20 cursor-pointer hover:cursor-pointer">
                                <div className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900 dark:text-white">50+</div>
                                <div className="text-xs sm:text-xs text-gray-600 dark:text-gray-300 font-medium">Projects</div>
                                    </div>
                            <div className="text-center p-2 sm:p-3 md:p-4 bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm rounded-lg sm:rounded-xl border border-gray-200/60 dark:border-gray-600/60 hover:bg-white dark:hover:bg-gray-700 hover:scale-[1.02] transition-all duration-1000 ease-out shadow-lg dark:shadow-gray-900/20 cursor-pointer hover:cursor-pointer">
                                <div className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900 dark:text-white">2+</div>
                                <div className="text-xs sm:text-xs text-gray-600 dark:text-gray-300 font-medium">Years</div>
                                    </div>
                            <div className="text-center p-2 sm:p-3 md:p-4 bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm rounded-lg sm:rounded-xl border border-gray-200/60 dark:border-gray-600/60 hover:bg-white dark:hover:bg-gray-700 hover:scale-[1.02] transition-all duration-1000 ease-out shadow-lg dark:shadow-gray-900/20 cursor-pointer hover:cursor-pointer">
                                <div className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900 dark:text-white">24/7</div>
                                <div className="text-xs sm:text-xs text-gray-600 dark:text-gray-300 font-medium">Available</div>
                            </div>
                        </div>

                        
                         <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 animate-fade-in-up" style={{ animationDelay: '1.8s' }}>
                            <button 
                                onClick={() => {
                                    playClickSound();
                                    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
                                }}
                                className="px-6 sm:px-8 py-3 sm:py-4 bg-gradient-to-r from-slate-600 to-gray-700 dark:from-slate-700 dark:to-gray-800 hover:from-slate-700 hover:to-gray-800 dark:hover:from-slate-600 dark:hover:to-gray-700 text-white rounded-lg sm:rounded-xl font-bold transition-all duration-1000 ease-out flex items-center justify-center space-x-2 hover:scale-[1.02] hover:shadow-2xl group border border-slate-500/20 dark:border-slate-600/20 text-sm sm:text-base"
                                onMouseEnter={playHoverSound}
                            >
                                <span>View My Work</span>
                                <ChevronDown className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-y-1 transition-transform duration-1000 ease-out" />
                            </button>
                            <a 
                                href="/Hatem-Rabea.pdf" 
                                download
                                className="px-6 sm:px-8 py-3 sm:py-4 border-2 border-gray-300/60 dark:border-gray-600/60 text-gray-700 dark:text-gray-300 rounded-lg sm:rounded-xl font-bold hover:border-blue-500/80 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-all duration-1000 ease-out hover:scale-[1.02] hover:shadow-xl cursor-pointer hover:cursor-pointer inline-flex items-center justify-center text-sm sm:text-base"
                                onClick={playClickSound}
                                onMouseEnter={playHoverSound}
                            >
                                Download CV
                            </a>
                        </div>
                        
              
                         <div className="flex flex-wrap gap-1.5 sm:gap-2 animate-fade-in-up" style={{ animationDelay: '2.2s' }}>
                            <span className="px-2.5 sm:px-3 py-1 bg-blue-100 dark:bg-blue-900/50 text-blue-800 dark:text-blue-200 rounded-full text-xs sm:text-sm font-medium border border-blue-200 dark:border-blue-700/50 hover:scale-[1.05] transition-all duration-1000 ease-out hover:shadow-md cursor-pointer hover:cursor-pointer">
                                React
                            </span>
                            <span className="px-2.5 sm:px-3 py-1 bg-red-100 dark:bg-red-900/50 text-red-800 dark:text-red-200 rounded-full text-xs sm:text-sm font-medium border border-red-200 dark:border-red-700/50 hover:scale-[1.05] transition-all duration-1000 ease-out hover:shadow-md cursor-pointer hover:cursor-pointer">
                                Laravel
                            </span>
                            <span className="px-2.5 sm:px-3 py-1 bg-blue-100 dark:bg-blue-900/50 text-blue-800 dark:text-blue-200 rounded-full text-xs sm:text-sm font-medium border border-blue-200 dark:border-blue-700/50 hover:scale-[1.05] transition-all duration-1000 ease-out hover:shadow-md cursor-pointer hover:cursor-pointer">
                                TypeScript
                            </span>
                            <span className="px-2.5 sm:px-3 py-1 bg-cyan-100 dark:bg-cyan-900/50 text-cyan-800 dark:text-cyan-200 rounded-full text-xs sm:text-sm font-medium border border-cyan-200 dark:border-cyan-700/50 hover:scale-[1.05] transition-all duration-1000 ease-out hover:shadow-md cursor-pointer hover:cursor-pointer">
                                Tailwind
                            </span>
                            <span className="px-2.5 sm:px-3 py-1 bg-green-100 dark:bg-green-900/50 text-green-800 dark:text-green-200 rounded-full text-xs sm:text-sm font-medium border border-green-200 dark:border-green-700/50 hover:scale-[1.05] transition-all duration-1000 ease-out hover:shadow-md cursor-pointer hover:cursor-pointer">
                                Node.js
                            </span>
                        </div>
                        
                         <div className="flex flex-col sm:flex-row sm:items-center space-y-2 sm:space-y-0 sm:space-x-4 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
                            <span className="text-xs sm:text-sm text-gray-600 dark:text-gray-300 font-semibold">Connect:</span>
                            <div className="flex space-x-2 sm:space-x-3">
                                <a href="https://www.linkedin.com/in/hatem-rabea-hamde-6b05a0224/" 
                                   target="_blank" 
                                   rel="noopener noreferrer" 
                                   className="w-10 h-10 sm:w-12 sm:h-12 bg-white/90 dark:bg-gray-800/90 rounded-lg sm:rounded-xl flex items-center justify-center hover:bg-blue-50 dark:hover:bg-blue-900/30 transition-all duration-1000 ease-out hover:scale-[1.05] hover:shadow-xl shadow-lg dark:shadow-gray-900/20 border border-gray-200/60 dark:border-gray-600/60 animate-bounce cursor-pointer hover:cursor-pointer group" 
                                   style={{ animationDelay: '2.6s' }}
                                   onMouseEnter={playHoverSound}
                                   onClick={playClickSound}
                                >
                                     <Linkedin className="w-5 h-5 sm:w-6 sm:h-6 text-blue-600 dark:text-blue-400 group-hover:scale-110 transition-transform duration-1000" />
                                </a>
                                <a href="https://github.com/hatem-rabea" 
                                   target="_blank"
                                   rel="noopener noreferrer"
                                   className="w-10 h-10 sm:w-12 sm:h-12 bg-white/90 dark:bg-gray-800/90 rounded-lg sm:rounded-xl flex items-center justify-center hover:bg-gray-50 dark:hover:bg-gray-700 transition-all duration-1000 ease-out hover:scale-[1.05] hover:shadow-xl shadow-lg dark:shadow-gray-900/20 border border-gray-200/60 dark:border-gray-600/60 animate-bounce cursor-pointer hover:cursor-pointer group" 
                                   style={{ animationDelay: '2.8s' }}
                                   onMouseEnter={playHoverSound}
                                   onClick={playClickSound}
                                >
                                    <Github className="w-5 h-5 sm:w-6 sm:h-6 text-gray-700 dark:text-gray-300 group-hover:scale-110 transition-transform duration-1000" />
                                </a>
                                <a href="https://twitter.com/hatem_rabea" 
                                   target="_blank"
                                   rel="noopener noreferrer"
                                   className="w-10 h-10 sm:w-12 sm:h-12 bg-white/90 dark:bg-gray-800/90 rounded-lg sm:rounded-xl flex items-center justify-center hover:bg-sky-50 dark:hover:bg-sky-900/30 transition-all duration-1000 ease-out hover:scale-[1.05] hover:shadow-xl shadow-lg dark:shadow-gray-900/20 border border-gray-200/60 dark:border-gray-600/60 animate-bounce cursor-pointer hover:cursor-pointer group" 
                                   style={{ animationDelay: '3s' }}
                                   onMouseEnter={playHoverSound}
                                   onClick={playClickSound}
                                >
                                    <Twitter className="w-5 h-5 sm:w-6 sm:h-6 text-sky-500 dark:text-sky-400 group-hover:scale-110 transition-transform duration-1000" />
                                </a>
                            </div>
                        </div>

                         
                    </div>
                    
                    {/*   Profile Image Section */}
                    <div className="lg:col-span-5 flex justify-center lg:justify-end order-1 lg:order-2 -mt-8 sm:-mt-12 md:-mt-16 lg:-mt-20 mb-4 sm:mb-6 md:mb-8 lg:mb-0">
                        <div className="relative" ref={imageContainerRef}>
                            {/* Main Profile Image Card */}
                            <div className="relative w-72 h-72 sm:w-80 sm:h-80 md:w-96 md:h-96 lg:w-[28rem] lg:h-[28rem]">
                                {/*   Glass Card Container */}
                                <div className="relative w-full h-full rounded-3xl overflow-hidden shadow-2xl border border-white/20 dark:border-gray-700/30 backdrop-blur-sm bg-white/10 dark:bg-gray-900/10">
                                    {/* Enhanced glass overlay for depth */}
                                    <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent dark:from-gray-900/20 dark:to-transparent pointer-events-none"></div>
                                    

                                    {/* Main image with pixel transition effect - Optimized for performance */}
                                    <div 
                                        className="relative w-full h-full cursor-pointer"
                                        onClick={() => {
                                            console.log('Image clicked - starting countdown timer');
                                            setIsHovering(true);
                                            // Start countdown immediately
                                            console.log('Starting countdown...');
                                            setShowCountdown(true);
                                            setCountdown(3);
                                        }}
                                    >
                                        <PixelTransition
                                            firstContent={
                                            <img 
                                                    src={getImageUrl("/image1.jpg")}
                                                alt="Hatem Rabea Hamde" 
                                                    style={{ width: "100%", height: "100%", objectFit: "cover" }}
                                                />
                                            }
                                            secondContent={
                                                <div className="relative w-full h-full">
                                                    <img
                                                        src={getImageUrl("/portfolio.png")}
                                                        alt="Hatem Rabea Hamde - Professional"
                                                        style={{ width: "100%", height: "100%", objectFit: "cover" }}
                                                    />
                                                    
                                                    {/* Click Button - Only show on second image when no other effects */}
                                                    {!showCountdown && !showVideo && !showPixelTransition && (
                                                        <div className="absolute top-2/3 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10">
                                                            <button 
                                                                onClick={() => {
                                                                    console.log('Click button pressed - starting countdown');
                                                                    setShowCountdown(true);
                                                                    setCountdown(3);
                                                                }}
                                                                className="bg-black/50 hover:bg-black/70 text-white px-6 py-3 rounded-lg text-lg font-medium backdrop-blur-sm border border-white/20 transition-all duration-200 transform hover:scale-105"
                                                            >
                                                                Click
                                                            </button>
                                                        </div>
                                                    )}
                                                    
                                                    {/* Countdown Overlay */}
                                                    {showCountdown && (
                                                        <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                                                            <div className="bg-white/20 backdrop-blur-sm rounded-full w-20 h-20 flex items-center justify-center border-2 border-white/30">
                                                                <span className="text-white text-2xl font-bold">{countdown}</span>
                                                            </div>
                                                        </div>
                                                    )}
                                                    
                                                    {/* Pixel Transition Overlay */}
                                                    {showPixelTransition && (
                                                        <div className="absolute inset-0 bg-black z-10" style={{pointerEvents: 'none'}}>
                                                            {/* Create pixel grid effect */}
                                                            <div className="w-full h-full grid grid-cols-16 grid-rows-16">
                                                                {Array.from({ length: 256 }).map((_, index) => (
                                                                    <div
                                                                        key={index}
                                                                        className="bg-white"
                                                                        style={{
                                                                            animation: `pixelFade 0.8s ease-in-out forwards`,
                                                                            animationDelay: `${Math.random() * 0.8}s`,
                                                                            opacity: 0
                                                                        }}
                                                                    />
                                                                ))}
                                                            </div>
                                                        </div>
                                                    )}
                                                    
                                                    {/* Video Overlay */}
                                                    {showVideo && (
                                                        <div className="absolute inset-0 w-full h-full z-30">
                                                            {/* Reset Button */}
                                                            <button
                                                                onClick={() => {
                                                                    console.log('Reset clicked - stopping everything');
                                                                    setIsHovering(false);
                                                                    setShowCountdown(false);
                                                                    setShowVideo(false);
                                                                    setShowPixelTransition(false);
                                                                    setCountdown(3);
                                                                    if (videoRef.current) {
                                                                        videoRef.current.pause();
                                                                        videoRef.current.currentTime = 0;
                                                                    }
                                                                }}
                                                                className="absolute top-4 right-4 z-40 bg-black/30 hover:bg-black/50 text-white p-2 rounded-full transition-all duration-200 backdrop-blur-sm border border-white/20"
                                                                title="Reset"
                                                            >
                                                                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                                                                    <path fillRule="evenodd" d="M4 2a1 1 0 011 1v2.101a7.002 7.002 0 0111.601 2.566 1 1 0 11-1.885.666A5.002 5.002 0 005.999 7H9a1 1 0 010 2H4a1 1 0 01-1-1V3a1 1 0 011-1zm.008 9.057a1 1 0 011.276.61A5.002 5.002 0 0014.001 13H11a1 1 0 110-2h5a1 1 0 011 1v5a1 1 0 11-2 0v-2.101a7.002 7.002 0 01-11.601-2.566 1 1 0 01.61-1.276z" clipRule="evenodd" />
                                                                </svg>
                                                            </button>

                                                            {/* Unmute Button - Only show if video is muted */}
                                                            {videoMuted && (
                                                                <button
                                                                    onClick={toggleVideoMute}
                                                                    className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-40 bg-black/30 hover:bg-black/50 text-white p-3 rounded-full transition-all duration-200 backdrop-blur-sm border border-white/20"
                                                                    title="Unmute Video"
                                                                >
                                                                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                                                                        <path fillRule="evenodd" d="M9.383 3.076A1 1 0 0110 4v12a1 1 0 01-1.617.795L4.617 13H2a1 1 0 01-1-1V8a1 1 0 011-1h2.617l3.766-3.795a1 1 0 011.617.795zM12.293 7.293a1 1 0 011.414 0L15 8.586l1.293-1.293a1 1 0 111.414 1.414L16.414 10l1.293 1.293a1 1 0 01-1.414 1.414L15 11.414l-1.293 1.293a1 1 0 01-1.414-1.414L13.586 10l-1.293-1.293a1 1 0 010-1.414z" clipRule="evenodd" />
                                                                    </svg>
                                                                </button>
                                                            )}
                                                            <video
                                                                ref={videoRef}
                                                                className="w-full h-full object-cover"
                                                                loop={false}
                                                                preload="auto"
                                                                playsInline
                                                                controls={false}
                                                                style={{
                                                                    width: '100%',
                                                                    height: '100%',
                                                                    objectFit: 'cover'
                                                                }}
                                                                onLoadedData={() => console.log('Video loaded')}
                                                                onCanPlay={() => console.log('Video can play')}
                                                                onError={(e) => console.error('Video error:', e)}
                                                            >
                                                                <source src="/video.mp4" type="video/mp4" />
                                                                Your browser does not support the video tag.
                                                            </video>
                                                        </div>
                                                    )}
                                                </div>
                                            }
                                            gridSize={reducedMotion ? 8 : 12}
                                            pixelColor='#ffffff'
                                            animationStepDuration={reducedMotion ? 0.8 : 1.2}
                                            className="w-full h-full cursor-pointer"
                                        />
                                    </div>
                                    
                                    {/* Enhanced vignette effect */}
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent pointer-events-none"></div>
                                    
                                    {/* Additional glass layer */}
                                    <div className="absolute inset-0 bg-white/5 dark:bg-gray-900/5 pointer-events-none"></div>
                                </div>
                                
                                {/*   Available Badge */}
                                <div className="absolute top-4 right-4 px-3 py-1 bg-white/60 dark:bg-gray-800/60 backdrop-blur-md rounded-full border border-white/30 dark:border-gray-600/30 shadow-lg animate-bounce" style={{ animationDelay: '1s' }}>
                                    <div className="flex items-center space-x-1">
                                        <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                                        <span className="text-xs font-medium text-gray-700 dark:text-gray-300">Available</span>
                                    </div>
                                </div>
                                
                                {/*   Projects Badge */}
                                <div className="absolute top-0 left-0 transform -translate-x-1/2 -translate-y-1/2 px-6 py-4 bg-white/60 dark:bg-gray-800/60 backdrop-blur-xl rounded-2xl border border-white/30 dark:border-gray-700/30 shadow-xl animate-pulse" style={{ animationDelay: '1.5s' }}>
                                    <div className="text-center">
                                        <div className="text-lg font-bold text-gray-800 dark:text-gray-200">50+</div>
                                        <div className="text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wider">Projects</div>
                                </div>
                            </div>
                            
                                {/*   Experience Badge */}
                                <div className="absolute bottom-0 right-0 transform translate-x-1/2 translate-y-1/2 px-6 py-4 bg-white/60 dark:bg-gray-800/60 backdrop-blur-xl rounded-2xl border border-white/30 dark:border-gray-700/30 shadow-xl animate-pulse" style={{ animationDelay: '2s' }}>
                                    <div className="text-center">
                                        <div className="text-lg font-bold text-gray-800 dark:text-gray-200">3+</div>
                                        <div className="text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wider">Years</div>
                            </div>
                            </div>
                                
                                {/*   Tech Stack Component */}
                                <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 w-[75%]">
                                    <div className="bg-white/60 dark:bg-gray-800/60 backdrop-blur-xl rounded-2xl border border-white/30 dark:border-gray-700/30 shadow-xl px-6 py-4 hover:scale-105 transition-transform duration-300">
                                        <div className="flex justify-center items-center gap-6">
                                            <span className="text-sm font-bold text-gray-800 dark:text-gray-200 tracking-wide hover:text-blue-600 dark:hover:text-blue-400 transition-colors duration-300">React</span>
                                            <span className="text-sm font-bold text-gray-800 dark:text-gray-200 tracking-wide hover:text-red-600 dark:hover:text-red-400 transition-colors duration-300">Laravel</span>
                                            <span className="text-sm font-bold text-gray-800 dark:text-gray-200 tracking-wide hover:text-blue-500 dark:hover:text-blue-300 transition-colors duration-300">TypeScript</span>
                                            <span className="text-sm font-bold text-gray-800 dark:text-gray-200 tracking-wide hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors duration-300">Tailwind</span>
                            </div>
                                    </div>
                            </div>
                            
                                {/*   decorative corner accents */}
                                <div className="absolute top-0 left-0 w-16 h-16 bg-gradient-to-br from-white/20 to-transparent dark:from-gray-800/20 dark:to-transparent rounded-br-3xl pointer-events-none animate-pulse" style={{ animationDelay: '2.5s' }}></div>
                                <div className="absolute bottom-0 right-0 w-16 h-16 bg-gradient-to-tl from-white/20 to-transparent dark:from-gray-800/20 dark:to-transparent rounded-tl-3xl pointer-events-none animate-pulse" style={{ animationDelay: '3s' }}></div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            
            {/*   Scroll Indicator */}
            <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
                <div className="flex flex-col items-center text-gray-400 space-y-2">
                    <span className="text-xs font-medium tracking-wider uppercase">Scroll</span>
                    <div className="w-6 h-10 border-2 border-gray-300 dark:border-gray-600 rounded-full flex justify-center hover:border-blue-500 transition-colors duration-300">
                        <div className="w-1 h-3 bg-gray-400 dark:bg-gray-500 rounded-full mt-2 animate-pulse"></div>
                    </div>
                </div>
            </div>
            
        </section>
    );
};
