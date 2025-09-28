import { Sun, Moon } from 'lucide-react';

interface NavigationSectionProps {
    isScrolled: boolean;
    scrollProgress: number;
    activeSection: string;
    isMobileMenuOpen: boolean;
    isDarkMode: boolean;
    handleNavigation: (sectionId: string) => void;
    setIsMobileMenuOpen: (open: boolean) => void;
    toggleDarkMode: () => void;
    playHoverSound: () => void;
}

export const NavigationSection = ({
    isScrolled,
    scrollProgress,
    activeSection,
    isMobileMenuOpen,
    isDarkMode,
    handleNavigation,
    setIsMobileMenuOpen,
    toggleDarkMode,
    playHoverSound
}: NavigationSectionProps) => {
    return (
        <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${
            isScrolled ? 'bg-white/90 dark:bg-gray-900/90 backdrop-blur-md shadow-lg' : 'bg-transparent'
        }`}>
            {/* Progress Bar */}
            <div className="absolute top-0 left-0 w-full h-1 bg-gray-200 dark:bg-gray-700">
                <div 
                    className="h-full bg-gradient-to-r from-blue-500 to-purple-600 transition-all duration-300 ease-out"
                    style={{ width: `${scrollProgress}%` }}
                ></div>
            </div>
            
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    <div className="text-2xl font-bold text-gray-900 dark:text-white">
                        Portfolio
                    </div>
                    <div className="flex items-center space-x-8">
                        <div className="hidden md:flex space-x-6" role="navigation" aria-label="Main navigation">
                        <button 
                            onClick={() => handleNavigation('hero')}
                            className={`relative px-3 py-2 rounded-lg transition-all duration-300 ${
                                activeSection === 'hero' 
                                    ? 'text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/20' 
                                    : 'text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-800'
                            }`}
                            aria-label="Go to home section"
                            aria-current={activeSection === 'hero' ? 'page' : undefined}
                        >
                            Home
                            {activeSection === 'hero' && (
                                <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-blue-600 dark:bg-blue-400 rounded-full"></div>
                            )}
                        </button>
                        <button 
                            onClick={() => handleNavigation('about')}
                            className={`relative px-3 py-2 rounded-lg transition-all duration-300 ${
                                activeSection === 'about' 
                                    ? 'text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/20' 
                                    : 'text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-800'
                            }`}
                            aria-label="Go to about section"
                            aria-current={activeSection === 'about' ? 'page' : undefined}
                        >
                            About
                            {activeSection === 'about' && (
                                <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-blue-600 dark:bg-blue-400 rounded-full"></div>
                            )}
                        </button>
                        <button 
                            onClick={() => handleNavigation('skills')}
                            className={`relative px-3 py-2 rounded-lg transition-all duration-300 ${
                                activeSection === 'skills' 
                                    ? 'text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/20' 
                                    : 'text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-800'
                            }`}
                            aria-label="Go to skills section"
                            aria-current={activeSection === 'skills' ? 'page' : undefined}
                        >
                            Skills
                            {activeSection === 'skills' && (
                                <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-blue-600 dark:bg-blue-400 rounded-full"></div>
                            )}
                        </button>
                        <button 
                            onClick={() => handleNavigation('services')}
                            className={`relative px-3 py-2 rounded-lg transition-all duration-300 ${
                                activeSection === 'services' 
                                    ? 'text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/20' 
                                    : 'text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-800'
                            }`}
                            aria-label="Go to services section"
                            aria-current={activeSection === 'services' ? 'page' : undefined}
                        >
                            Services
                            {activeSection === 'services' && (
                                <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-blue-600 dark:bg-blue-400 rounded-full"></div>
                            )}
                        </button>
                        <button 
                            onClick={() => handleNavigation('projects')}
                            className={`relative px-3 py-2 rounded-lg transition-all duration-300 ${
                                activeSection === 'projects' 
                                    ? 'text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/20' 
                                    : 'text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-800'
                            }`}
                            aria-label="Go to projects section"
                            aria-current={activeSection === 'projects' ? 'page' : undefined}
                        >
                            Projects
                            {activeSection === 'projects' && (
                                <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-blue-600 dark:bg-blue-400 rounded-full"></div>
                            )}
                        </button>
                        <button 
                            onClick={() => handleNavigation('reviews')}
                            className={`relative px-3 py-2 rounded-lg transition-all duration-300 ${
                                activeSection === 'reviews' 
                                    ? 'text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/20' 
                                    : 'text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-800'
                            }`}
                            aria-label="Go to reviews section"
                            aria-current={activeSection === 'reviews' ? 'page' : undefined}
                        >
                            Reviews
                            {activeSection === 'reviews' && (
                                <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-blue-600 dark:bg-blue-400 rounded-full"></div>
                            )}
                        </button>
                        <button 
                            onClick={() => handleNavigation('contact')}
                            className={`relative px-3 py-2 rounded-lg transition-all duration-300 ${
                                activeSection === 'contact' 
                                    ? 'text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/20' 
                                    : 'text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-800'
                            }`}
                            aria-label="Go to contact section"
                            aria-current={activeSection === 'contact' ? 'page' : undefined}
                        >
                            Contact
                            {activeSection === 'contact' && (
                                <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-blue-600 dark:bg-blue-400 rounded-full"></div>
                            )}
                        </button>
                    </div>
                    
                    {/* Mobile Menu Button */}
                    <div className="md:hidden">
                        <button 
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                            className="p-2 rounded-lg bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition-all duration-300 border border-gray-200 dark:border-gray-700"
                            aria-label="Toggle mobile menu"
                        >
                            <svg className="w-6 h-6 text-gray-700 dark:text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                {isMobileMenuOpen ? (
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                ) : (
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                                )}
                            </svg>
                        </button>
                    </div>
                        
                        {/* Dark Mode Toggle */}
                        <button
                            onClick={toggleDarkMode}
                            className="p-2 rounded-lg bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors duration-150 border border-gray-200 dark:border-gray-700 group cursor-pointer"
                            aria-label={isDarkMode ? 'Switch to light mode' : 'Switch to dark mode'}
                            title={isDarkMode ? 'Switch to light mode' : 'Switch to dark mode'}
                            onMouseEnter={playHoverSound}
                        >
                            {isDarkMode ? (
                                <Sun className="w-5 h-5 text-yellow-500 group-hover:text-yellow-400 transition-colors duration-150" />
                            ) : (
                                <Moon className="w-5 h-5 text-gray-600 dark:text-gray-300 group-hover:text-gray-800 dark:group-hover:text-white transition-colors duration-150" />
                            )}
                        </button>
                    </div>
                </div>
            </div>
            
            {/* Mobile Menu Dropdown */}
            {isMobileMenuOpen && (
                <div className="md:hidden bg-white/95 dark:bg-gray-900/95 backdrop-blur-md border-t border-gray-200 dark:border-gray-700 shadow-lg">
                    <div className="px-4 py-2 space-y-1">
                        <button 
                            onClick={() => handleNavigation('hero')}
                            className={`block w-full text-left px-3 py-2 rounded-lg transition-all duration-300 ${
                                activeSection === 'hero' 
                                    ? 'text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/20' 
                                    : 'text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-800'
                            }`}
                        >
                            Home
                        </button>
                        <button 
                            onClick={() => handleNavigation('about')}
                            className={`block w-full text-left px-3 py-2 rounded-lg transition-all duration-300 ${
                                activeSection === 'about' 
                                    ? 'text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/20' 
                                    : 'text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-800'
                            }`}
                        >
                            About
                        </button>
                        <button 
                            onClick={() => handleNavigation('skills')}
                            className={`block w-full text-left px-3 py-2 rounded-lg transition-all duration-300 ${
                                activeSection === 'skills' 
                                    ? 'text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/20' 
                                    : 'text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-800'
                            }`}
                        >
                            Skills
                        </button>
                        <button 
                            onClick={() => handleNavigation('services')}
                            className={`block w-full text-left px-3 py-2 rounded-lg transition-all duration-300 ${
                                activeSection === 'services' 
                                    ? 'text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/20' 
                                    : 'text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-800'
                            }`}
                        >
                            Services
                        </button>
                        <button 
                            onClick={() => handleNavigation('projects')}
                            className={`block w-full text-left px-3 py-2 rounded-lg transition-all duration-300 ${
                                activeSection === 'projects' 
                                    ? 'text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/20' 
                                    : 'text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-800'
                            }`}
                        >
                            Projects
                        </button>
                        <button 
                            onClick={() => handleNavigation('reviews')}
                            className={`block w-full text-left px-3 py-2 rounded-lg transition-all duration-300 ${
                                activeSection === 'reviews' 
                                    ? 'text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/20' 
                                    : 'text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-800'
                            }`}
                        >
                            Reviews
                        </button>
                        <button 
                            onClick={() => handleNavigation('contact')}
                            className={`block w-full text-left px-3 py-2 rounded-lg transition-all duration-300 ${
                                activeSection === 'contact' 
                                    ? 'text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/20' 
                                    : 'text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-800'
                            }`}
                        >
                            Contact
                        </button>
                    </div>
                </div>
            )}
        </nav>
    );
};
