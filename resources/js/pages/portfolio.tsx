import { Head, router } from '@inertiajs/react';
import { useState, useEffect, useRef, useCallback } from 'react';
import apiClient from '../lib/axios';
import { getImageUrl, handleImageError } from '../lib/imageUtils';
import { skills } from '../data/skillsData';
import { HeroSection } from './react-portfolio/HeroSection';
import { AboutSection } from './react-portfolio/AboutSection';
import { TechnicalSkillsSection } from './react-portfolio/TechnicalSkillsSection';
import { ServicesSection } from './react-portfolio/ServicesSection';
import { ProjectsSection } from './react-portfolio/ProjectsSection';
import { CertificationsSection } from './react-portfolio/CertificationsSection';
import { KeyAchievementsSection } from './react-portfolio/KeyAchievementsSection';
import { ClientTestimonialsSection } from './react-portfolio/ClientTestimonialsSection';
import { ContactSection } from './react-portfolio/ContactSection';
import { FooterSection } from './react-portfolio/FooterSection';
import { NavigationSection } from './react-portfolio/NavigationSection';
import GradualBlur from '../components/GradualBlur';
import '../components/GradualBlur.css';
import TestimonialForm from '../components/TestimonialForm';
// Enhanced Sound Effects Hook with immediate initialization
const useSound = () => {
    const [audioContext, setAudioContext] = useState<AudioContext | null>(null);
    const [isInitialized, setIsInitialized] = useState(false);

    // Initialize audio context immediately
    useEffect(() => {
        if (typeof window !== 'undefined' && window.AudioContext) {
            try {
                const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
                setAudioContext(ctx);
                setIsInitialized(true);
            } catch (error) {
                console.log('Audio context initialization failed:', error);
            }
        }
    }, []);

    const playClickSound = () => {
        if (!audioContext) return;
        
        // Resume context if suspended
        if (audioContext.state === 'suspended') {
            audioContext.resume().then(() => {
                playSound(800, 400, 0.1);
            });
        } else {
            playSound(800, 400, 0.1);
        }
    };

    const playHoverSound = () => {
        if (!audioContext) return;
        
        if (audioContext.state === 'suspended') {
            audioContext.resume().then(() => {
                playSound(600, 800, 0.05);
            });
        } else {
            playSound(600, 800, 0.05);
        }
    };

    const playSuccessSound = () => {
        if (!audioContext) return;
        
        if (audioContext.state === 'suspended') {
            audioContext.resume().then(() => {
                playChord();
            });
        } else {
            playChord();
        }
    };

    const playSound = (startFreq: number, endFreq: number, duration: number) => {
        if (!audioContext) return;
        
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        oscillator.frequency.setValueAtTime(startFreq, audioContext.currentTime);
        oscillator.frequency.exponentialRampToValueAtTime(endFreq, audioContext.currentTime + duration);
        
        gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + duration);
        
        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + duration);
    };

    const playChord = () => {
        if (!audioContext) return;
        
        // Create a pleasant success chord
        [523.25, 659.25, 783.99].forEach((freq, i) => {
            const oscillator = audioContext.createOscillator();
            const gainNode = audioContext.createGain();
            
            oscillator.connect(gainNode);
            gainNode.connect(audioContext.destination);
            
            oscillator.frequency.setValueAtTime(freq, audioContext.currentTime + i * 0.1);
            
            gainNode.gain.setValueAtTime(0.1, audioContext.currentTime + i * 0.1);
            gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + i * 0.1 + 0.3);
            
            oscillator.start(audioContext.currentTime + i * 0.1);
            oscillator.stop(audioContext.currentTime + i * 0.1 + 0.3);
        });
    };

    return { playClickSound, playHoverSound, playSuccessSound };
};

// Axios configuration is now handled in ../lib/axios.ts

// Enhanced VS Code Typing Component
const VSCodeTyping = ({ text, className = "", speed = 50, delay = 0, reducedMotion = false }: { text: string; className?: string; speed?: number; delay?: number; reducedMotion?: boolean }) => {
    const [displayText, setDisplayText] = useState('');
    const [currentIndex, setCurrentIndex] = useState(0);

    useEffect(() => {
        if (reducedMotion) {
            // For reduced motion, show text immediately
            setDisplayText(text);
            setCurrentIndex(text.length);
            return;
        }

        const timer = setTimeout(() => {
            if (currentIndex < text.length) {
                setDisplayText(prev => prev + text[currentIndex]);
                setCurrentIndex(prev => prev + 1);
            }
        }, delay + (currentIndex * speed));

        return () => clearTimeout(timer);
    }, [currentIndex, text, speed, delay, reducedMotion]);

    // Function to render text with different styles based on content
    const renderStyledText = (text: string) => {
        const lines = text.split('\n');
        return lines.map((line, lineIndex) => {
            if (line.trim() === '') {
                return <br key={lineIndex} />;
            }
            
            let lineClass = '';
            
            // Check if we're in VS Code editor (About Me section) - all text should be small
            const isVSCodeEditor = text.includes("// Hatem Rabea Hamde") || text.includes("const dev =") || text.includes("console.log");
            
            if (isVSCodeEditor) {
                // All text in VS Code editor should be small
                if (line.includes("//")) {
                    lineClass = 'text-gray-400 dark:text-gray-500 text-[10px] font-mono';
                } else if (line.includes("const") || line.includes("let") || line.includes("var")) {
                    lineClass = 'text-blue-400 dark:text-blue-300 text-[10px] font-mono';
                } else if (line.includes(":") && line.includes('"')) {
                    lineClass = 'text-green-400 dark:text-green-300 text-[10px] font-mono';
                } else if (line.includes("console.log")) {
                    lineClass = 'text-yellow-400 dark:text-yellow-300 text-[10px] font-mono';
                } else {
                    lineClass = 'text-gray-300 dark:text-gray-400 text-[10px] font-mono';
                }
            } else if (line.includes("Hi, I'm")) {
                lineClass = 'text-gray-900 dark:text-white text-4xl md:text-5xl lg:text-6xl font-black tracking-tight leading-none drop-shadow-lg transform hover:scale-105 transition-transform duration-1000';
            } else if (line.includes("Hatem Rabea Hamde")) {
                lineClass = 'text-gray-700 dark:text-gray-300 text-4xl md:text-5xl lg:text-6xl font-black tracking-wider leading-none drop-shadow-md transform hover:scale-105 transition-transform duration-1000 bg-gradient-to-r from-gray-800 to-gray-600 dark:from-gray-200 dark:to-gray-400 bg-clip-text text-transparent';
            } else if (line.includes("Junior Full-Stack Developer")) {
                lineClass = 'text-gray-600 dark:text-gray-400 text-2xl md:text-3xl font-bold tracking-wide uppercase letter-spacing-wider drop-shadow-sm transform hover:scale-105 transition-transform duration-1000 border-b-2 border-gray-300 dark:border-gray-600 pb-2';
            } else {
                lineClass = 'text-gray-600 dark:text-gray-300 text-lg leading-relaxed max-w-2xl font-medium tracking-wide drop-shadow-sm transform hover:scale-102 transition-transform duration-1000 italic';
            }
            
            return (
                <div key={lineIndex} className={lineClass}>
                    {line}
                </div>
            );
        });
    };

    return (
        <div className={`font-mono ${className}`}>
            {renderStyledText(displayText)}
        </div>
    );
};

import { 
    ChevronDown,
    ChevronLeft,
    ChevronRight
} from 'lucide-react';


 

// Certifications data
const certifications = [
    { name: 'Laravel Certified Developer', issuer: 'Laravel LLC', year: '2024' },
    { name: 'AWS Solutions Architect Associate', issuer: 'Amazon Web Services', year: '2023' },
    { name: 'Google Cloud Professional Developer', issuer: 'Google Cloud', year: '2023' },
    { name: 'React Developer Certification', issuer: 'Meta (Facebook)', year: '2022' },
    { name: 'MySQL Database Administrator', issuer: 'Oracle Corporation', year: '2022' },
    { name: 'Git & GitHub Professional', issuer: 'GitHub Inc.', year: '2021' }
];

// Achievements data
const achievements = [
    { 
        title: 'Led 4 Successful Projects in Saudi Arabia', 
        description: 'Managed diverse development teams of 8-12 developers across multiple industries, delivering complex web applications on time and within budget. Achieved 95% client satisfaction rate.' 
    },
    { 
        title: 'Achieved 60-80% Performance Improvements', 
        description: 'Specialized in Laravel N+1 query optimization and Redis caching strategies. Consistently reduced page load times and database response times across multiple projects.' 
    },
    { 
        title: 'Mentored 25+ Junior Developers', 
        description: 'Provided technical guidance, code reviews, and career development support. Helped team members grow from junior to mid-level developers within 12-18 months.' 
    },
    { 
        title: 'Delivered Projects 40% Faster Than Industry Standards', 
        description: 'Implemented efficient development workflows, automated testing, and CI/CD pipelines. Maintained high code quality while accelerating delivery timelines.' 
    },
    { 
        title: 'Open Source Contributor & Community Leader', 
        description: 'Active contributor to Laravel ecosystem with 200+ GitHub contributions. Created reusable packages and shared knowledge through technical blog posts and conference talks.' 
    },
    { 
        title: 'Zero Critical Bugs in Production', 
        description: 'Maintained exceptional code quality standards with comprehensive testing strategies. Achieved 99.9% uptime across all deployed applications over 3+ years.' 
    }
];

export default function Portfolio() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isDarkMode, setIsDarkMode] = useState(true);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const { playClickSound, playHoverSound, playSuccessSound } = useSound();
    const [activeSection, setActiveSection] = useState('hero');
    const [contactForm, setContactForm] = useState({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: ''
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitMessage, setSubmitMessage] = useState('');
    const [contactSuccess, setContactSuccess] = useState(false);
    const [scrollProgress, setScrollProgress] = useState(0);
    const [showBackToTop, setShowBackToTop] = useState(false);
    const [showCountdown, setShowCountdown] = useState(false);
    const [countdown, setCountdown] = useState(3);
    const [showVideo, setShowVideo] = useState(false);
    const videoRef = useRef<HTMLVideoElement | null>(null);
    const [videoMuted, setVideoMuted] = useState(true);
    const [isHovering, setIsHovering] = useState(false);
    const imageContainerRef = useRef<HTMLDivElement | null>(null);
    const [showSecondImage, setShowSecondImage] = useState(false);
    const [showPixelTransition, setShowPixelTransition] = useState(false);
    const [lightboxOpen, setLightboxOpen] = useState(false);
    const [lightboxImages, setLightboxImages] = useState<string[]>([]);
    const [lightboxIndex, setLightboxIndex] = useState(0);
    const [showTestimonialForm, setShowTestimonialForm] = useState(false);
    const [testimonials, setTestimonials] = useState<any[]>([]);
    const [loadingTestimonials, setLoadingTestimonials] = useState(false);
    const [projects, setProjects] = useState<any[]>([]);
    const [loadingProjects, setLoadingProjects] = useState(false);
    const [featuredProjects, setFeaturedProjects] = useState<any[]>([]);
    
    // Performance optimization: Reduce heavy effects
    const [reducedMotion, setReducedMotion] = useState(false);

    // Check for reduced motion preference and improve loading
    useEffect(() => {
        // Check for reduced motion preference
        const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
        setReducedMotion(mediaQuery.matches);
        

    }, []);

    const handleImageClick = useCallback((projectIndex: number, imageIndex: number) => {
        // Opening lightbox for project
        const project = projects[projectIndex];
        if (!project) {
            console.error('Project not found:', projectIndex);
            return;
        }
        // Use different images from gallery for each paper
        const images = [
            project.gallery[0] || project.image,
            project.gallery[1] || project.image,
            project.gallery[2] || project.image
        ];
        // Setting lightbox images
        setLightboxImages(images);
        setLightboxIndex(imageIndex);
        setLightboxOpen(true);
        // Lightbox should be open now
    }, [projects]);

    const handleLightboxClose = useCallback(() => {
        // Closing lightbox
        setLightboxOpen(false);
    }, []);

    // Testimonials functions
    const fetchTestimonials = useCallback(async () => {
        setLoadingTestimonials(true);
        try {
            const apiUrl = '/api/testimonials';
            // Fetching testimonials from API
            
            const response = await apiClient.get(apiUrl);
            // Fetched testimonials response
            
            if (response.data.success) {
                // Testimonials Data
                setTestimonials(response.data.data);
            } else {
                console.error('API Error:', response.data.message);
                setTestimonials([]);
            }
        } catch (error: any) {
            console.error('Error fetching testimonials:', error);
            console.error('Error details:', error.response?.data);
            console.error('Error status:', error.response?.status);
            console.error('Error headers:', error.response?.headers);
            setTestimonials([]);
        } finally {
            setLoadingTestimonials(false);
        }
    }, []);

    const fetchProjects = useCallback(async () => {
        setLoadingProjects(true);
        try {
            const response = await apiClient.get('/api/portfolio/projects');
            if (response.data.success) {
                // All Projects Data
                setProjects(response.data.data);
            }
        } catch (error: any) {
            console.error('Error fetching projects:', error);
            setProjects([]);
        } finally {
            setLoadingProjects(false);
        }
    }, []);

    const fetchFeaturedProjects = useCallback(async () => {
        try {
            const response = await apiClient.get('/api/portfolio/projects/featured');
            if (response.data.success) {
                // Featured Projects Data
                setFeaturedProjects(response.data.data);
            }
        } catch (error: any) {
            console.error('Error fetching featured projects:', error);
            setFeaturedProjects([]);
        }
    }, []);

    const handleAddTestimonial = useCallback(() => {
        setShowTestimonialForm(true);
    }, []);

    const handleTestimonialSuccess = useCallback(() => {
        fetchTestimonials(); // Refresh testimonials after adding new one
    }, [fetchTestimonials]);

    // Render projects function to simplify JSX - Performance optimized with useMemo
    // Load data on component mount - Performance optimized
    useEffect(() => {
        // Portfolio component mounted, fetching data
        const loadData = async () => {
            await Promise.all([
                fetchTestimonials(),
                fetchProjects(),
                fetchFeaturedProjects()
            ]);
        };
        loadData();
    }, [fetchTestimonials, fetchProjects, fetchFeaturedProjects]);

    // Handle click outside image container
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (imageContainerRef.current && 
                !imageContainerRef.current.contains(event.target as Node) && 
                (showCountdown || showVideo || showPixelTransition)) {
                console.log('Clicked outside - stopping everything');
                setIsHovering(false);
                setShowCountdown(false);
                setShowVideo(false);
                setShowPixelTransition(false);
                setCountdown(3);
                if (videoRef.current) {
                    videoRef.current.pause();
                    videoRef.current.currentTime = 0;
                }
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [showCountdown, showVideo, showPixelTransition]);

    // Track when second image appears (after hover on first image)
    useEffect(() => {
        // Show second image when hovering starts (PixelTransition shows secondContent)
        if (isHovering) {
            setShowSecondImage(true);
        } else {
            setShowSecondImage(false);
        }
    }, [isHovering]);

    // Countdown effect
    useEffect(() => {
        console.log('Countdown effect triggered:', { showCountdown, countdown, isHovering });
        if (showCountdown && countdown > 0 && isHovering) {
            const timer = setTimeout(() => {
                console.log('Countdown tick:', countdown - 1);
                setCountdown(countdown - 1);
            }, 1000);
            return () => clearTimeout(timer);
        } else if (showCountdown && countdown === 0 && isHovering) {
            console.log('Countdown finished - starting pixel transition');
            setShowCountdown(false);
            setShowPixelTransition(true);
        }
    }, [showCountdown, countdown, isHovering]);

    // Separate useEffect for pixel transition
    useEffect(() => {
        if (showPixelTransition && isHovering) {
            console.log('Pixel transition started - showPixelTransition:', showPixelTransition);
            const timer = setTimeout(() => {
                console.log('Pixel transition finished - starting video');
                setShowPixelTransition(false);
                setShowVideo(true);
            }, 1000);
            return () => clearTimeout(timer);
        }
    }, [showPixelTransition, isHovering]);

    // useEffect to play video when showVideo becomes true
    useEffect(() => {
        if (showVideo && videoRef.current) {
            console.log('🎬 Attempting to play video...');
            const playVideo = async () => {
                try {
                    console.log('🎵 Attempting to play with sound...');
                    await videoRef.current!.play();
                    console.log('✅ SUCCESS: Video playing with sound!');
                    setVideoMuted(false);
                } catch (error) {
                    console.log('❌ FAILED to play with sound:', (error as Error).message);
                    console.log('🔇 Trying muted playback...');
                    
                    try {
                        videoRef.current!.muted = true;
                        setVideoMuted(true);
                        await videoRef.current!.play();
                        console.log('✅ SUCCESS: Video playing muted!');
                    } catch (mutedError) {
                        console.log('❌ FAILED to play even muted:', (mutedError as Error).message);
                    }
                }
            };
            
            playVideo();
        } else if (!showVideo && videoRef.current) {
            console.log('⏸️ Video hidden - pausing playback');
            videoRef.current.pause();
            videoRef.current.currentTime = 0;
        }
    }, [showVideo]);


    // Function to toggle video mute/unmute
    const toggleVideoMute = useCallback(async () => {
        if (videoRef.current) {
            try {
                videoRef.current.muted = !videoRef.current.muted;
                setVideoMuted(videoRef.current.muted);
                console.log('🎵 Video muted:', videoRef.current.muted);
            } catch (error) {
                console.log('❌ Failed to toggle mute:', (error as Error).message);
            }
        }
    }, []);

    const handleLightboxNext = useCallback(() => {
        setLightboxIndex((prev) => (prev + 1) % lightboxImages.length);
    }, [lightboxImages.length]);

    const handleLightboxPrev = useCallback(() => {
        setLightboxIndex((prev) => (prev - 1 + lightboxImages.length) % lightboxImages.length);
    }, [lightboxImages.length]);

    useEffect(() => {
        let ticking = false;
        
        const handleScroll = () => {
            if (!ticking) {
                requestAnimationFrame(() => {
                    setIsScrolled(window.scrollY > 50);
                    
                    // Scroll Progress
                    const scrollTop = window.scrollY;
                    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
                    const scrollPercent = (scrollTop / docHeight) * 100;
                    setScrollProgress(scrollPercent);
                    
                    // Show back to top button
                    setShowBackToTop(scrollTop > 300);
                    
                    // Scroll Spy for navigation
                    const sections = ['hero', 'about', 'skills', 'services', 'projects', 'reviews', 'contact'];
                    const scrollPosition = window.scrollY + 100;
                    
                    for (const section of sections) {
                        const element = document.getElementById(section);
                        if (element) {
                            const { offsetTop, offsetHeight } = element;
                            if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
                                setActiveSection(section);
                                break;
                            }
                        }
                    }
                    ticking = false;
                });
                ticking = true;
            }
        };
        
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);


    // Keyboard navigation for lightbox
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (lightboxOpen) {
                if (e.key === 'Escape') {
                    handleLightboxClose();
                } else if (e.key === 'ArrowLeft') {
                    handleLightboxPrev();
                } else if (e.key === 'ArrowRight') {
                    handleLightboxNext();
                }
            }
        };

        document.addEventListener('keydown', handleKeyDown);
        return () => document.removeEventListener('keydown', handleKeyDown);
    }, [lightboxOpen]);

    // Dark mode persistence and animation control
    useEffect(() => {
        const savedTheme = localStorage.getItem('theme');
        
        // Default to dark mode, but respect saved theme
        if (savedTheme === 'light') {
            setIsDarkMode(false);
            document.documentElement.classList.remove('dark');
        } else {
            // Default to dark mode for new users or when no saved theme
            setIsDarkMode(true);
            document.documentElement.classList.add('dark');
            if (!savedTheme) {
                localStorage.setItem('theme', 'dark');
            }
        }
    }, []);

    const toggleDarkMode = useCallback(() => {
        // Ultra-fast toggle - no state management delays
        const newMode = !isDarkMode;
        
        // Immediate state update
        setIsDarkMode(newMode);
        
        // Immediate DOM update - no delays
        if (newMode) {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
        
        // Immediate localStorage save
        localStorage.setItem('theme', newMode ? 'dark' : 'light');
        
        // Immediate sound feedback
        playClickSound();
    }, [isDarkMode, playClickSound]);

    const handleNavigation = useCallback((sectionId: string) => {
        const element = document.getElementById(sectionId);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
        setIsMobileMenuOpen(false);
    }, []);

    const handleContactSubmit = useCallback((e: React.FormEvent) => {
        e.preventDefault();
        playClickSound(); // Add sound effect for form submission
        setIsSubmitting(true);
        setSubmitMessage('');

        // Use Inertia router.visit() for seamless form submission
        router.post('/contact', contactForm, {
            preserveState: true,
            preserveScroll: true,
            onSuccess: (page) => {
                setContactSuccess(true);
                setContactForm({ name: '', email: '', phone: '', subject: '', message: '' });
                playSuccessSound(); // Play success sound
                setIsSubmitting(false);
                // Close success message after 3 seconds
                setTimeout(() => {
                    setContactSuccess(false);
                }, 3000);
            },
            onError: (errors) => {
                setSubmitMessage('حدث خطأ أثناء إرسال الرسالة. يرجى المحاولة مرة أخرى.');
                setIsSubmitting(false);
            },
            onFinish: () => {
                setIsSubmitting(false);
            }
        });
    }, [contactForm, playClickSound, playSuccessSound]);

    const handleInputChange = useCallback((e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        
        // For phone field, only allow numbers, +, -, (, ), and spaces
        if (name === 'phone') {
            const phoneValue = value.replace(/[^0-9+\-\s\(\)]/g, '');
            setContactForm(prev => ({
                ...prev,
                [name]: phoneValue
            }));
        } else {
            setContactForm(prev => ({
                ...prev,
                [name]: value
            }));
        }
    }, []);


    return (
        <>
            <Head title="Hatem Rabea Hamde - Senior Developer Portfolio" />
            
            {/* Navigation */}
            <NavigationSection 
                isScrolled={isScrolled}
                scrollProgress={scrollProgress}
                activeSection={activeSection}
                isMobileMenuOpen={isMobileMenuOpen}
                isDarkMode={isDarkMode}
                handleNavigation={handleNavigation}
                setIsMobileMenuOpen={setIsMobileMenuOpen}
                toggleDarkMode={toggleDarkMode}
                playHoverSound={playHoverSound}
            />

            {/* 1. Hero Section */}
            <HeroSection
                                        reducedMotion={reducedMotion}
                playClickSound={playClickSound}
                playHoverSound={playHoverSound}
                showCountdown={showCountdown}
                setShowCountdown={setShowCountdown}
                countdown={countdown}
                setCountdown={setCountdown}
                showVideo={showVideo}
                setShowVideo={setShowVideo}
                showPixelTransition={showPixelTransition}
                setShowPixelTransition={setShowPixelTransition}
                isHovering={isHovering}
                setIsHovering={setIsHovering}
                videoRef={videoRef}
                videoMuted={videoMuted}
                toggleVideoMute={toggleVideoMute}
                imageContainerRef={imageContainerRef}
            />
                              

                             
                            
                  
                           

            {/* 2. About Me Section */}
            <AboutSection reducedMotion={reducedMotion} />

            {/* 3. Technical Skills Section */}
            <TechnicalSkillsSection reducedMotion={reducedMotion} />

            {/* 4. Services Section */}
            <ServicesSection reducedMotion={reducedMotion} />

            {/* 5. Featured Projects Section */}
            <ProjectsSection 
                reducedMotion={reducedMotion}
                projects={projects}
                loadingProjects={loadingProjects}
                handleImageClick={handleImageClick}
            />

            {/* 6. Certifications Section */}
            <CertificationsSection 
                reducedMotion={reducedMotion}
                certifications={certifications}
            />

            {/* 7. Key Achievements Section */}
            <KeyAchievementsSection 
                reducedMotion={reducedMotion}
                achievements={achievements}
            />

            {/* 8. Client Testimonials Section */}
            <ClientTestimonialsSection 
                reducedMotion={reducedMotion}
                testimonials={testimonials}
                handleAddTestimonial={handleAddTestimonial}
                loadingTestimonials={loadingTestimonials}
            />

            {/* 10. Contact Section */}
            <ContactSection 
                reducedMotion={reducedMotion}
                contactSuccess={contactSuccess}
                contactForm={contactForm}
                isSubmitting={isSubmitting}
                submitMessage={submitMessage}
                handleContactSubmit={handleContactSubmit}
                handleInputChange={handleInputChange}
            />

            {/* Enhanced Gradual Blur Effect for entire portfolio - Optimized for performance */}
            <GradualBlur
                target="page"
                position="bottom"
                height="12rem"
                strength={reducedMotion ? 3 : 5}
                divCount={reducedMotion ? 8 : 15}
                curve="ease-in-out"
                exponential={!reducedMotion}
                opacity={reducedMotion ? 0.8 : 0.95}
                animated={reducedMotion ? "none" : "scroll"}
                duration={reducedMotion ? "1s" : "2s"}
                zIndex={1000}
                hoverIntensity={reducedMotion ? 0.5 : 1.5}
                style={{
                    background: 'linear-gradient(180deg, transparent 0%, rgba(0,0,0,0.1) 50%, rgba(0,0,0,0.3) 100%)'
                }}
            />

            {/* 11. Enhanced Footer */}
            <FooterSection reducedMotion={reducedMotion} />

            {/* Image Lightbox */}
            {lightboxOpen && lightboxImages.length > 0 && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm">
                    <div className="relative max-w-7xl max-h-[90vh] mx-4">
                        {/* Close Button */}
                        <button
                            onClick={handleLightboxClose}
                            className="absolute top-4 right-4 z-10 w-10 h-10 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center text-white transition-all duration-200 hover:scale-110"
                        >
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>
                        
                        {/* Navigation Arrows */}
                        <button
                            onClick={handleLightboxPrev}
                            className="absolute left-4 top-1/2 transform -translate-y-1/2 z-10 w-12 h-12 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center text-white transition-all duration-200 hover:scale-110"
                        >
                            <ChevronLeft className="w-6 h-6" />
                        </button>
                        
                        <button
                            onClick={handleLightboxNext}
                            className="absolute right-4 top-1/2 transform -translate-y-1/2 z-10 w-12 h-12 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center text-white transition-all duration-200 hover:scale-110"
                        >
                            <ChevronRight className="w-6 h-6" />
                        </button>
                        
                        {/* Image */}
                        <img
                            src={lightboxImages[lightboxIndex]}
                            alt={`Project Image ${lightboxIndex + 1}`}
                            className="max-w-full max-h-[90vh] object-contain rounded-lg shadow-2xl"
                            onError={(e) => handleImageError(e)}
                        />
                        
                        {/* Image Counter */}
                        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 px-4 py-2 bg-black/50 rounded-full">
                            <span className="text-white text-sm font-medium">
                                {lightboxIndex + 1} / {lightboxImages.length}
                            </span>
                        </div>
                    </div>
                </div>
            )}

            {/* Back to Top Button */}
            {showBackToTop && (
                <button
                    onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                    className="fixed bottom-8 right-8 w-12 h-12 bg-blue-600 hover:bg-blue-700 text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 z-40 flex items-center justify-center group"
                    aria-label="Back to top"
                >
                    <ChevronDown className="w-6 h-6 transform rotate-180 group-hover:scale-110 transition-transform duration-300" />
                </button>
            )}

            {/* Testimonial Form Modal */}
            {showTestimonialForm && (
                <TestimonialForm
                    onClose={() => setShowTestimonialForm(false)}
                    onSuccess={handleTestimonialSuccess}
                />
            )}
        </>
    );
}
// Custom CSS for enhanced animations
const customStyles = `
    @keyframes float-gentle {
        0%, 100% { transform: translateY(0px); }
        50% { transform: translateY(-10px); }
    }
    
    @keyframes pulse-glow {
        0%, 100% { box-shadow: 0 0 20px rgba(59, 130, 246, 0.3); }
        50% { box-shadow: 0 0 40px rgba(147, 51, 234, 0.5); }
    }
    
    @keyframes shimmer {
        0% { background-position: -200% 0; }
        100% { background-position: 200% 0; }
    }
    
    @keyframes gradient-shift {
        0%, 100% { background-position: 0% 50%; }
        50% { background-position: 100% 50%; }
    }
    
    @keyframes card-float {
        0%, 100% { transform: translateY(0px) rotate(0deg); }
        25% { transform: translateY(-5px) rotate(0.5deg); }
        50% { transform: translateY(-10px) rotate(0deg); }
        75% { transform: translateY(-5px) rotate(-0.5deg); }
    }
    
    @keyframes star-twinkle {
        0%, 100% { transform: scale(1) rotate(0deg); opacity: 1; }
        50% { transform: scale(1.2) rotate(180deg); opacity: 0.8; }
    }
    
    .animate-float-gentle {
        animation: float-gentle 6s ease-in-out infinite;
    }
    
    .animate-pulse-glow {
        animation: pulse-glow 3s ease-in-out infinite;
    }
    
    .animate-shimmer {
        background: linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent);
        background-size: 200% 100%;
        animation: shimmer 2s infinite;
    }
    
    .animate-gradient-shift {
        background: linear-gradient(-45deg, #3b82f6, #8b5cf6, #ec4899, #06b6d4);
        background-size: 400% 400%;
        animation: gradient-shift 4s ease infinite;
    }
    
    .animate-card-float {
        animation: card-float 8s ease-in-out infinite;
    }
    
    .animate-star-twinkle {
        animation: star-twinkle 2s ease-in-out infinite;
    }
    
    .hover\\:pause-animation:hover {
        animation-play-state: paused;
    }
    
    .testimonial-card {
        position: relative;
        overflow: hidden;
    }
    
    .testimonial-card::before {
        content: '';
        position: absolute;
        top: 0;
        left: -100%;
        width: 100%;
        height: 100%;
        background: linear-gradient(90deg, transparent, rgba(255,255,255,0.1), transparent);
        transition: left 0.5s;
    }
    
    .testimonial-card:hover::before {
        left: 100%;
    }
    
    .glassmorphism {
        background: rgba(255, 255, 255, 0.1);
        backdrop-filter: blur(10px);
        border: 1px solid rgba(255, 255, 255, 0.2);
    }
    
    .glassmorphism-dark {
        background: rgba(0, 0, 0, 0.1);
        backdrop-filter: blur(10px);
        border: 1px solid rgba(255, 255, 255, 0.1);
    }
`;

// Inject custom styles - Performance optimized
if (typeof document !== 'undefined' && !document.querySelector('#portfolio-custom-styles')) {
    const styleSheet = document.createElement('style');
    styleSheet.id = 'portfolio-custom-styles';
    styleSheet.textContent = customStyles;
    document.head.appendChild(styleSheet);
}



