import { Mail, Phone, MapPin, Users, Github, Linkedin, Twitter, CheckCircle, ArrowRight } from 'lucide-react';
import { router } from '@inertiajs/react';

interface ContactForm {
    name: string;
    email: string;
    phone: string;
    subject: string;
    message: string;
}

interface ContactSectionProps {
    reducedMotion: boolean;
    contactSuccess: boolean;
    contactForm: ContactForm;
    isSubmitting: boolean;
    submitMessage: string;
    handleContactSubmit: (e: React.FormEvent) => void;
    handleInputChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
}

export const ContactSection = ({ 
    reducedMotion,
    contactSuccess,
    contactForm,
    isSubmitting,
    submitMessage,
    handleContactSubmit,
    handleInputChange
}: ContactSectionProps) => {
    return (
        <section id="contact" className="py-24 bg-gradient-to-br from-gray-50 via-white to-gray-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 transition-colors duration-300 relative overflow-hidden border-t border-gray-200/50 dark:border-gray-700/50">
            {/* Section Accent */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-teal-500 via-cyan-500 to-teal-500 z-10"></div>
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
                        <Mail className="w-10 h-10 text-gray-500 dark:text-gray-400 mr-4" />
                        <span className="text-gray-600 dark:text-gray-400">
                            Get In
                        </span>
                        <span className="text-3xl md:text-4xl lg:text-5xl text-gray-500 dark:text-gray-500 font-bold ml-4">
                            Touch
                        </span>
                    </h2>
                    <p className="text-2xl font-semibold text-gray-700 dark:text-gray-300 mb-4">
                        Ready to work together? Let's discuss your project
                    </p>
                    <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto mb-8"></div>
                    <p className="text-lg text-gray-600 dark:text-gray-400 max-w-4xl mx-auto leading-relaxed">
                        I'm always excited to work on new projects and help bring your ideas to life. 
                        Whether you need a full-stack web application, mobile app, or technical consulting, 
                        let's start a conversation about how I can help you achieve your goals.
                    </p>
                </div>
                
                <div className="grid lg:grid-cols-2 gap-16">
                    {/* Enhanced Contact Information */}
                    <div className="space-y-8">
                        <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl rounded-3xl p-8 shadow-xl border border-white/30 dark:border-gray-700/30">
                            <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-8 flex items-center">
                                <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg mr-3 flex items-center justify-center">
                                    <Phone className="w-4 h-4 text-white" />
                                </div>
                                Contact Information
                            </h3>
                            
                            <div className="space-y-6">
                                <div className="flex items-center p-4 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 rounded-2xl hover:shadow-lg transition-all duration-300 group">
                                    <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl flex items-center justify-center mr-4 group-hover:scale-110 transition-transform duration-300">
                                        <Mail className="w-6 h-6 text-white" />
                                    </div>
                                    <div>
                                        <div className="text-sm text-gray-500 dark:text-gray-400 font-medium">Email</div>
                                        <div className="text-gray-900 dark:text-white font-semibold">xavio1115@gmail.com</div>
                                    </div>
                                </div>
                                
                                <div className="flex items-center p-4 bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 rounded-2xl hover:shadow-lg transition-all duration-300 group">
                                    <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-emerald-600 rounded-xl flex items-center justify-center mr-4 group-hover:scale-110 transition-transform duration-300">
                                        <Phone className="w-6 h-6 text-white" />
                                    </div>
                                    <div>
                                        <div className="text-sm text-gray-500 dark:text-gray-400 font-medium">Phone</div>
                                        <div className="text-gray-900 dark:text-white font-semibold">+20 110 198 0053</div>
                                    </div>
                                </div>
                                
                                <div className="flex items-center p-4 bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-2xl hover:shadow-lg transition-all duration-300 group">
                                    <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-600 rounded-xl flex items-center justify-center mr-4 group-hover:scale-110 transition-transform duration-300">
                                        <MapPin className="w-6 h-6 text-white" />
                                    </div>
                                    <div>
                                        <div className="text-sm text-gray-500 dark:text-gray-400 font-medium">Location</div>
                                        <div className="text-gray-900 dark:text-white font-semibold">Egypt</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        
                        {/* Enhanced Social Media */}
                        <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl rounded-3xl p-8 shadow-xl border border-white/30 dark:border-gray-700/30">
                            <h4 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center">
                                <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-pink-600 rounded-lg mr-3 flex items-center justify-center">
                                    <Users className="w-4 h-4 text-white" />
                                </div>
                                Follow Me
                            </h4>
                            <div className="flex space-x-4">
                                <a href="https://github.com/hatem-rabea" target="_blank" rel="noopener noreferrer" className="w-14 h-14 bg-gradient-to-r from-gray-800 to-gray-900 text-white rounded-2xl flex items-center justify-center hover:shadow-xl transition-all duration-300 hover:scale-110 transform group">
                                    <Github className="w-6 h-6 group-hover:scale-110 transition-transform duration-300" />
                                </a>
                                <a href="https://www.linkedin.com/in/hatem-rabea-hamde-6b05a0224/" target="_blank" rel="noopener noreferrer" className="w-14 h-14 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-2xl flex items-center justify-center hover:shadow-xl transition-all duration-300 hover:scale-110 transform group">
                                    <Linkedin className="w-6 h-6 group-hover:scale-110 transition-transform duration-300" />
                                </a>
                                <a href="https://twitter.com/hatem_rabea" target="_blank" rel="noopener noreferrer" className="w-14 h-14 bg-gradient-to-r from-sky-500 to-sky-600 text-white rounded-2xl flex items-center justify-center hover:shadow-xl transition-all duration-300 hover:scale-110 transform group">
                                    <Twitter className="w-6 h-6 group-hover:scale-110 transition-transform duration-300" />
                                </a>
                            </div>
                        </div>
                    </div>
                    
                    {/* Contact Success Message */}
                    {contactSuccess && (
                        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                            <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 max-w-md w-full text-center animate-fade-in">
                                <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
                                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                                    شكراً لك!
                                </h3>
                                <p className="text-gray-600 dark:text-gray-400">
                                    تم إرسال رسالتك بنجاح! سنتواصل معك قريباً.
                                </p>
                            </div>
                        </div>
                    )}
                    
                    {/* Enhanced Contact Form */}
                    <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl rounded-3xl p-8 shadow-xl border border-white/30 dark:border-gray-700/30">
                        <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-8 flex items-center">
                            <div className="w-8 h-8 bg-gradient-to-r from-green-500 to-emerald-600 rounded-lg mr-3 flex items-center justify-center">
                                <Mail className="w-4 h-4 text-white" />
                            </div>
                            Send Message
                        </h3>
                        
                        <form onSubmit={handleContactSubmit} className="space-y-6">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">Name</label>
                                <input 
                                    type="text" 
                                    name="name"
                                    value={contactForm.name}
                                    onChange={handleInputChange}
                                    required
                                    className="w-full px-4 py-4 border border-gray-300 dark:border-gray-600 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white transition-all duration-300 hover:shadow-md focus:shadow-lg" 
                                    placeholder="Your full name"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">Email</label>
                                <input 
                                    type="email" 
                                    name="email"
                                    value={contactForm.email}
                                    onChange={handleInputChange}
                                    required
                                    className="w-full px-4 py-4 border border-gray-300 dark:border-gray-600 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white transition-all duration-300 hover:shadow-md focus:shadow-lg" 
                                    placeholder="your.email@example.com"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">Phone *</label>
                                <input 
                                    type="tel" 
                                    name="phone"
                                    value={contactForm.phone}
                                    onChange={handleInputChange}
                                    required
                                    pattern="[0-9+\s\-\(\)]*"
                                    className="w-full px-4 py-4 border border-gray-300 dark:border-gray-600 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white transition-all duration-300 hover:shadow-md focus:shadow-lg" 
                                    placeholder="+966 50 123 4567"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">Subject</label>
                                <input 
                                    type="text" 
                                    name="subject"
                                    value={contactForm.subject}
                                    onChange={handleInputChange}
                                    required
                                    className="w-full px-4 py-4 border border-gray-300 dark:border-gray-600 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white transition-all duration-300 hover:shadow-md focus:shadow-lg" 
                                    placeholder="What is this about?"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">Message</label>
                                <textarea 
                                    rows={5} 
                                    name="message"
                                    value={contactForm.message}
                                    onChange={handleInputChange}
                                    required
                                    className="w-full px-4 py-4 border border-gray-300 dark:border-gray-600 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white transition-all duration-300 hover:shadow-md focus:shadow-lg resize-none"
                                    placeholder="Tell me about your project..."
                                ></textarea>
                            </div>
                            {submitMessage && (
                                <div className={`p-4 rounded-2xl ${
                                    submitMessage.includes('Thank you') 
                                        ? 'bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300 border border-green-200 dark:border-green-700' 
                                        : 'bg-red-100 dark:bg-red-900 text-red-700 dark:text-red-300 border border-red-200 dark:border-red-700'
                                }`}>
                                    {submitMessage}
                                </div>
                            )}
                            <button 
                                type="submit" 
                                disabled={isSubmitting}
                                className="w-full px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-2xl font-bold hover:from-blue-700 hover:to-purple-700 transition-all duration-300 hover:scale-105 transform hover:shadow-xl flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 group"
                            >
                                {isSubmitting ? (
                                    <>
                                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                                        Sending...
                                    </>
                                ) : (
                                    <>
                                        Send Message
                                        <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform duration-300" />
                                    </>
                                )}
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
};
