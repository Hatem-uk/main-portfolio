import { Code, Linkedin, Github, Twitter, ArrowRight, Briefcase } from 'lucide-react';

interface FooterSectionProps {
    reducedMotion: boolean;
}

export const FooterSection = ({ reducedMotion }: FooterSectionProps) => {
    return (
        <>
            {/* 11. Enhanced Footer */}
            <footer className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 dark:from-gray-800 dark:via-gray-700 dark:to-gray-800 text-white py-16 transition-colors duration-300 relative overflow-hidden">
                {/* Background decorative elements - Optimized for performance */}
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                    {!reducedMotion && (
                        <>
                            <div className="absolute top-10 left-10 w-32 h-32 bg-blue-500/10 rounded-full blur-3xl animate-pulse"></div>
                            <div className="absolute bottom-10 right-10 w-40 h-40 bg-purple-500/10 rounded-full blur-3xl animate-pulse" style={{animationDelay: '1s'}}></div>
                        </>
                    )}
                    
                    {/* Static background for reduced motion */}
                    {reducedMotion && (
                        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-60 h-60 bg-gradient-to-r from-blue-500/5 to-purple-500/5 rounded-full blur-3xl"></div>
                    )}
                </div>
                
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-12">
                        {/* Enhanced Portfolio Info */}
                        <div className="lg:col-span-2">
                            <div className="flex items-center mb-6">
                                <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl flex items-center justify-center mr-4">
                                    <Code className="w-6 h-6 text-white" />
                                </div>
                                <h3 className="text-2xl font-bold">Hatem Rabea Hamde</h3>
                            </div>
                            <p className="text-gray-300 text-lg leading-relaxed mb-6 max-w-md">
                                Senior developer passionate about creating exceptional digital experiences.
                                Specialized in Laravel optimization, team leadership, and full-stack development.
                            </p>
                            <div className="flex space-x-4">
                                <a href="https://www.linkedin.com/in/hatem-rabea-hamde-6b05a0224/" target="_blank" rel="noopener noreferrer" className="w-12 h-12 bg-gradient-to-r from-blue-600 to-blue-700 rounded-xl flex items-center justify-center hover:shadow-xl transition-all duration-300 hover:scale-110 transform group">
                                    <Linkedin className="w-6 h-6 group-hover:scale-110 transition-transform duration-300" />
                                </a>
                                <a href="https://github.com/hatem-rabea" target="_blank" rel="noopener noreferrer" className="w-12 h-12 bg-gradient-to-r from-gray-700 to-gray-800 rounded-xl flex items-center justify-center hover:shadow-xl transition-all duration-300 hover:scale-110 transform group">
                                    <Github className="w-6 h-6 group-hover:scale-110 transition-transform duration-300" />
                                </a>
                                <a href="https://twitter.com/hatem_rabea" target="_blank" rel="noopener noreferrer" className="w-12 h-12 bg-gradient-to-r from-sky-500 to-sky-600 rounded-xl flex items-center justify-center hover:shadow-xl transition-all duration-300 hover:scale-110 transform group">
                                    <Twitter className="w-6 h-6 group-hover:scale-110 transition-transform duration-300" />
                                </a>
                            </div>
                        </div>
                        
                        {/* Enhanced Quick Links */}
                        <div>
                            <h4 className="text-xl font-bold mb-6 flex items-center">
                                <div className="w-8 h-8 bg-gradient-to-r from-green-500 to-emerald-600 rounded-lg mr-3 flex items-center justify-center">
                                    <ArrowRight className="w-4 h-4 text-white" />
                                </div>
                                Quick Links
                            </h4>
                            <ul className="space-y-3">
                                <li><a href="#hero" className="text-gray-300 hover:text-white transition-colors duration-300 hover:translate-x-2 transform inline-block">Home</a></li>
                                <li><a href="#about" className="text-gray-300 hover:text-white transition-colors duration-300 hover:translate-x-2 transform inline-block">About</a></li>
                                <li><a href="#skills" className="text-gray-300 hover:text-white transition-colors duration-300 hover:translate-x-2 transform inline-block">Skills</a></li>
                                <li><a href="#services" className="text-gray-300 hover:text-white transition-colors duration-300 hover:translate-x-2 transform inline-block">Services</a></li>
                                <li><a href="#projects" className="text-gray-300 hover:text-white transition-colors duration-300 hover:translate-x-2 transform inline-block">Projects</a></li>
                                <li><a href="#reviews" className="text-gray-300 hover:text-white transition-colors duration-300 hover:translate-x-2 transform inline-block">Reviews</a></li>
                                <li><a href="#contact" className="text-gray-300 hover:text-white transition-colors duration-300 hover:translate-x-2 transform inline-block">Contact</a></li>
                            </ul>
                        </div>
                        
                        {/* Enhanced Services */}
                        <div>
                            <h4 className="text-xl font-bold mb-6 flex items-center">
                                <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-pink-600 rounded-lg mr-3 flex items-center justify-center">
                                    <Briefcase className="w-4 h-4 text-white" />
                                </div>
                                Services
                            </h4>
                            <ul className="space-y-3">
                                <li className="text-gray-300 flex items-center">
                                    <div className="w-2 h-2 bg-blue-400 rounded-full mr-3"></div>
                                    Web Development
                                </li>
                                <li className="text-gray-300 flex items-center">
                                    <div className="w-2 h-2 bg-green-400 rounded-full mr-3"></div>
                                    Mobile Apps
                                </li>
                                <li className="text-gray-300 flex items-center">
                                    <div className="w-2 h-2 bg-purple-400 rounded-full mr-3"></div>
                                    Cloud Solutions
                                </li>
                                <li className="text-gray-300 flex items-center">
                                    <div className="w-2 h-2 bg-pink-400 rounded-full mr-3"></div>
                                    Technical Consulting
                                </li>
                            </ul>
                        </div>
                    </div>
                    
                    {/* Enhanced Copyright Section */}
                    <div className="border-t border-gray-700 mt-12 pt-8">
                        <div className="flex flex-col md:flex-row justify-between items-center">
                            <div className="text-gray-400 mb-4 md:mb-0">
                                © 2024 Hatem Rabea Hamde. All rights reserved.
                            </div>
                            <div className="flex items-center space-x-6 text-sm text-gray-400">
                                <span>Made with ❤️ in Egypt</span>
                                <span>•</span>
                                <span>Powered by React & Laravel</span>
                            </div>
                        </div>
                    </div>
                </div>
            </footer>

            {/* Bottom Div with same height as blur */}
            <div className="h-48 bg-gradient-to-t from-gray-900 to-transparent dark:from-gray-800 dark:to-transparent"></div>
        </>
    );
};
