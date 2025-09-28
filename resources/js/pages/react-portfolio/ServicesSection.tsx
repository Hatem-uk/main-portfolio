import { Briefcase, Code, Cloud, Shield, Zap, Users, Smartphone, ArrowRight } from 'lucide-react';

interface ServicesSectionProps {
    reducedMotion: boolean;
}

export const ServicesSection = ({ reducedMotion }: ServicesSectionProps) => {
    return (
        <section id="services" className="py-24 bg-gradient-to-br from-gray-50 via-white to-gray-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 transition-colors duration-300 relative overflow-hidden border-t border-gray-200/50 dark:border-gray-700/50">
            {/* Section Accent */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-purple-500 via-pink-500 to-purple-500 z-10"></div>
            {/* Background decorative elements - Optimized for performance */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                {!reducedMotion && (
                    <>
                        <div className="absolute top-20 left-20 w-40 h-40 bg-gradient-to-r from-blue-400/20 to-purple-400/20 rounded-full blur-3xl animate-pulse"></div>
                        <div className="absolute bottom-20 right-20 w-48 h-48 bg-gradient-to-r from-purple-400/20 to-pink-400/20 rounded-full blur-3xl animate-pulse" style={{animationDelay: '1s'}}></div>
                    </>
                )}
                
                {/* Static background for reduced motion */}
                {reducedMotion && (
                    <div className="absolute top-1/3 right-1/4 w-32 h-32 bg-gradient-to-r from-cyan-400/20 to-blue-400/20 rounded-full blur-3xl"></div>
                )}
            </div>
            
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="text-center mb-20">
                    <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-gray-700 dark:text-gray-300 mb-8 tracking-tight leading-none flex items-center justify-center">
                        <Briefcase className="w-10 h-10 text-gray-500 dark:text-gray-400 mr-4" />
                        <span className="text-gray-600 dark:text-gray-400">
                            Services
                        </span>
                    </h2>
                    <p className="text-2xl font-semibold text-gray-700 dark:text-gray-300 mb-4">
                        Professional Development Solutions
                    </p>
                    <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto mb-8"></div>
                    <p className="text-lg text-gray-600 dark:text-gray-400 max-w-4xl mx-auto leading-relaxed">
                        Comprehensive development services tailored to bring your digital vision to life. 
                        From concept to deployment, I provide end-to-end solutions with a focus on performance, 
                        scalability, and exceptional user experience.
                    </p>
                </div>
                
                <div className="grid lg:grid-cols-2 gap-8">
                    {/* Web Development Services */}
                    <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl rounded-3xl p-8 shadow-xl border border-white/30 dark:border-gray-700/30 hover:shadow-2xl transition-all duration-500 hover:scale-105 transform group">
                        <div className="flex items-center mb-6">
                            <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center mr-4 group-hover:scale-110 transition-transform duration-300">
                                <Code className="w-8 h-8 text-white" />
                            </div>
                            <div>
                                <h3 className="text-2xl font-bold text-gray-900 dark:text-white">Web Development</h3>
                                <p className="text-gray-600 dark:text-gray-400">Laravel & Full-Stack Solutions</p>
                            </div>
                        </div>
                        <p className="text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">
                            Professional Laravel web development with responsive design, modern UI/UX, 
                            and seamless user experience. I create scalable, secure, and high-performance 
                            web applications tailored to your business needs.
                        </p>
                        <ul className="space-y-3 mb-6">
                            <li className="flex items-center text-gray-600 dark:text-gray-400">
                                <div className="w-2 h-2 bg-blue-400 rounded-full mr-3"></div>
                                Custom Laravel Applications
                            </li>
                            <li className="flex items-center text-gray-600 dark:text-gray-400">
                                <div className="w-2 h-2 bg-blue-400 rounded-full mr-3"></div>
                                Responsive Web Design
                            </li>
                            <li className="flex items-center text-gray-600 dark:text-gray-400">
                                <div className="w-2 h-2 bg-blue-400 rounded-full mr-3"></div>
                                Database Optimization
                            </li>
                            <li className="flex items-center text-gray-600 dark:text-gray-400">
                                <div className="w-2 h-2 bg-blue-400 rounded-full mr-3"></div>
                                API Development & Integration
                            </li>
                        </ul>
                    </div>
                    
                    {/* Server Management & Deployment */}
                    <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl rounded-3xl p-8 shadow-xl border border-white/30 dark:border-gray-700/30 hover:shadow-2xl transition-all duration-500 hover:scale-105 transform group">
                        <div className="flex items-center mb-6">
                            <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-emerald-600 rounded-2xl flex items-center justify-center mr-4 group-hover:scale-110 transition-transform duration-300">
                                <Cloud className="w-8 h-8 text-white" />
                            </div>
                            <div>
                                <h3 className="text-2xl font-bold text-gray-900 dark:text-white">Server Management</h3>
                                <p className="text-gray-600 dark:text-gray-400">Deployment & Optimization</p>
                            </div>
                        </div>
                        <p className="text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">
                            Complete server management and deployment services. I handle everything from 
                            server setup to application deployment, ensuring optimal performance, security, 
                            and reliability for your web applications.
                        </p>
                        <ul className="space-y-3 mb-6">
                            <li className="flex items-center text-gray-600 dark:text-gray-400">
                                <div className="w-2 h-2 bg-green-400 rounded-full mr-3"></div>
                                Server Setup & Configuration
                            </li>
                            <li className="flex items-center text-gray-600 dark:text-gray-400">
                                <div className="w-2 h-2 bg-green-400 rounded-full mr-3"></div>
                                Application Deployment
                            </li>
                            <li className="flex items-center text-gray-600 dark:text-gray-400">
                                <div className="w-2 h-2 bg-green-400 rounded-full mr-3"></div>
                                Performance Optimization
                            </li>
                            <li className="flex items-center text-gray-600 dark:text-gray-400">
                                <div className="w-2 h-2 bg-green-400 rounded-full mr-3"></div>
                                Security Hardening
                            </li>
                        </ul>
                    </div>
                    
                    {/* Website Repair & Enhancement */}
                    <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl rounded-3xl p-8 shadow-xl border border-white/30 dark:border-gray-700/30 hover:shadow-2xl transition-all duration-500 hover:scale-105 transform group">
                        <div className="flex items-center mb-6">
                            <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-600 rounded-2xl flex items-center justify-center mr-4 group-hover:scale-110 transition-transform duration-300">
                                <Shield className="w-8 h-8 text-white" />
                            </div>
                            <div>
                                <h3 className="text-2xl font-bold text-gray-900 dark:text-white">Website Repair</h3>
                                <p className="text-gray-600 dark:text-gray-400">Fix, Speed & Enhance</p>
                            </div>
                        </div>
                        <p className="text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">
                            Transform your existing website with comprehensive repair and enhancement services. 
                            I fix bugs, improve performance, enhance design, and optimize for better user 
                            experience and search engine visibility.
                        </p>
                        <ul className="space-y-3 mb-6">
                            <li className="flex items-center text-gray-600 dark:text-gray-400">
                                <div className="w-2 h-2 bg-purple-400 rounded-full mr-3"></div>
                                Bug Fixing & Debugging
                            </li>
                            <li className="flex items-center text-gray-600 dark:text-gray-400">
                                <div className="w-2 h-2 bg-purple-400 rounded-full mr-3"></div>
                                Performance Optimization
                            </li>
                            <li className="flex items-center text-gray-600 dark:text-gray-400">
                                <div className="w-2 h-2 bg-purple-400 rounded-full mr-3"></div>
                                Design Enhancement
                            </li>
                            <li className="flex items-center text-gray-600 dark:text-gray-400">
                                <div className="w-2 h-2 bg-purple-400 rounded-full mr-3"></div>
                                SEO Optimization
                            </li>
                        </ul>
                    </div>
                    
                    {/* Application Support */}
                    <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl rounded-3xl p-8 shadow-xl border border-white/30 dark:border-gray-700/30 hover:shadow-2xl transition-all duration-500 hover:scale-105 transform group">
                        <div className="flex items-center mb-6">
                            <div className="w-16 h-16 bg-gradient-to-r from-orange-500 to-red-600 rounded-2xl flex items-center justify-center mr-4 group-hover:scale-110 transition-transform duration-300">
                                <Zap className="w-8 h-8 text-white" />
                            </div>
                            <div>
                                <h3 className="text-2xl font-bold text-gray-900 dark:text-white">Application Support</h3>
                                <p className="text-gray-600 dark:text-gray-400">24/7 Technical Support</p>
                            </div>
                        </div>
                        <p className="text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">
                            Comprehensive application support and maintenance services. I provide ongoing 
                            technical support, monitoring, updates, and troubleshooting to ensure your 
                            applications run smoothly and efficiently.
                        </p>
                        <ul className="space-y-3 mb-6">
                            <li className="flex items-center text-gray-600 dark:text-gray-400">
                                <div className="w-2 h-2 bg-orange-400 rounded-full mr-3"></div>
                                Technical Support
                            </li>
                            <li className="flex items-center text-gray-600 dark:text-gray-400">
                                <div className="w-2 h-2 bg-orange-400 rounded-full mr-3"></div>
                                Application Monitoring
                            </li>
                            <li className="flex items-center text-gray-600 dark:text-gray-400">
                                <div className="w-2 h-2 bg-orange-400 rounded-full mr-3"></div>
                                Regular Updates & Maintenance
                            </li>
                            <li className="flex items-center text-gray-600 dark:text-gray-400">
                                <div className="w-2 h-2 bg-orange-400 rounded-full mr-3"></div>
                                Emergency Response
                            </li>
                        </ul>
                    </div>
                    
                    {/* Team Leadership */}
                    <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl rounded-3xl p-8 shadow-xl border border-white/30 dark:border-gray-700/30 hover:shadow-2xl transition-all duration-500 hover:scale-105 transform group">
                        <div className="flex items-center mb-6">
                            <div className="w-16 h-16 bg-gradient-to-r from-indigo-500 to-blue-600 rounded-2xl flex items-center justify-center mr-4 group-hover:scale-110 transition-transform duration-300">
                                <Users className="w-8 h-8 text-white" />
                            </div>
                            <div>
                                <h3 className="text-2xl font-bold text-gray-900 dark:text-white">Team Leadership</h3>
                                <p className="text-gray-600 dark:text-gray-400">Professional Development Teams</p>
                            </div>
                        </div>
                        <p className="text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">
                            Lead professional development teams with expertise in project management, 
                            technical architecture, and team coordination. I bring together skilled 
                            developers, designers, and analysts to deliver exceptional results.
                        </p>
                        <ul className="space-y-3 mb-6">
                            <li className="flex items-center text-gray-600 dark:text-gray-400">
                                <div className="w-2 h-2 bg-indigo-400 rounded-full mr-3"></div>
                                Project Management
                            </li>
                            <li className="flex items-center text-gray-600 dark:text-gray-400">
                                <div className="w-2 h-2 bg-indigo-400 rounded-full mr-3"></div>
                                Technical Architecture
                            </li>
                            <li className="flex items-center text-gray-600 dark:text-gray-400">
                                <div className="w-2 h-2 bg-indigo-400 rounded-full mr-3"></div>
                                Team Coordination
                            </li>
                            <li className="flex items-center text-gray-600 dark:text-gray-400">
                                <div className="w-2 h-2 bg-indigo-400 rounded-full mr-3"></div>
                                Quality Assurance
                            </li>
                        </ul>
                    </div>
                    
                    {/* Full-Stack Development */}
                    <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl rounded-3xl p-8 shadow-xl border border-white/30 dark:border-gray-700/30 hover:shadow-2xl transition-all duration-500 hover:scale-105 transform group">
                        <div className="flex items-center mb-6">
                            <div className="w-16 h-16 bg-gradient-to-r from-cyan-500 to-teal-600 rounded-2xl flex items-center justify-center mr-4 group-hover:scale-110 transition-transform duration-300">
                                <Smartphone className="w-8 h-8 text-white" />
                            </div>
                            <div>
                                <h3 className="text-2xl font-bold text-gray-900 dark:text-white">Full-Stack Development</h3>
                                <p className="text-gray-600 dark:text-gray-400">Complete Application Solutions</p>
                            </div>
                        </div>
                        <p className="text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">
                            End-to-end application development including backend APIs, web frontends, 
                            mobile applications, and database design. I coordinate with Flutter developers, 
                            analysts, and UI/UX designers to deliver comprehensive solutions.
                        </p>
                        <ul className="space-y-3 mb-6">
                            <li className="flex items-center text-gray-600 dark:text-gray-400">
                                <div className="w-2 h-2 bg-cyan-400 rounded-full mr-3"></div>
                                Backend API Development
                            </li>
                            <li className="flex items-center text-gray-600 dark:text-gray-400">
                                <div className="w-2 h-2 bg-cyan-400 rounded-full mr-3"></div>
                                Mobile App Coordination
                            </li>
                            <li className="flex items-center text-gray-600 dark:text-gray-400">
                                <div className="w-2 h-2 bg-cyan-400 rounded-full mr-3"></div>
                                Database Design & Optimization
                            </li>
                            <li className="flex items-center text-gray-600 dark:text-gray-400">
                                <div className="w-2 h-2 bg-cyan-400 rounded-full mr-3"></div>
                                Cross-Platform Integration
                            </li>
                        </ul>
                    </div>
                </div>
                
                {/* Call to Action */}
                <div className="text-center mt-16">
                    <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl p-8 shadow-2xl">
                        <h3 className="text-3xl font-bold text-white mb-4">Ready to Start Your Project?</h3>
                        <p className="text-blue-100 text-lg mb-6 max-w-2xl mx-auto">
                            Let's discuss your requirements and create a solution that exceeds your expectations. 
                            I'm here to help you achieve your digital goals with professional expertise and dedication.
                        </p>
                        <a 
                            href="#contact" 
                            className="inline-flex items-center px-8 py-4 bg-white text-blue-600 rounded-2xl font-bold hover:bg-blue-50 transition-all duration-300 hover:scale-105 transform hover:shadow-xl group"
                        >
                            Get Started Today
                            <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform duration-300" />
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
};
