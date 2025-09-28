import { useState, useEffect } from 'react';
import { Star, CheckCircle } from 'lucide-react';
import { getStorageUrl, handleImageError } from '../lib/imageUtils';

// Enhanced reviews component with navigation
export const ReviewsScroll = ({ reducedMotion = false, testimonials = [], onAddTestimonial, loadingTestimonials = false }: { reducedMotion?: boolean; testimonials?: any[]; onAddTestimonial?: () => void; loadingTestimonials?: boolean }) => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [hoveredCard, setHoveredCard] = useState<number | null>(null);
    const [viewMode, setViewMode] = useState<'scroll' | 'grid'>('scroll');
    
    // Use only database testimonials (no static reviews)
    const displayTestimonials = testimonials;
    
    // Debug logging
    useEffect(() => {
    }, [testimonials]);
    
    useEffect(() => {
        if (reducedMotion) {
            // For reduced motion, don't auto-scroll
            return;
        }

        const interval = setInterval(() => {
            setCurrentIndex((prev) => (prev + 1) % displayTestimonials.length);
        }, 7000); // Increased to 7 seconds for better reading
        return () => clearInterval(interval);
    }, [reducedMotion, displayTestimonials.length]);

    return (
        <div className="relative">
            {/* Navigation Controls */}
            <div className="flex flex-col sm:flex-row items-center justify-between mb-8 gap-4">
                {/* Add Testimonial Button */}
                <button
                    onClick={onAddTestimonial}
                    className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl font-medium hover:from-blue-700 hover:to-purple-700 transition-all duration-300 hover:scale-105 transform shadow-lg hover:shadow-xl"
                >
                    <Star className="w-5 h-5 mr-2" />
                    أضف تقييمك
                </button>

                {/* View Mode Toggle */}
                <div className="flex items-center gap-2">
                    <span className="text-sm text-gray-600 dark:text-gray-400">عرض:</span>
                    <button
                        onClick={() => {
                            setViewMode('scroll');
                        }}
                        className={`px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                            viewMode === 'scroll' 
                                ? 'bg-blue-600 text-white shadow-lg' 
                                : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                        }`}
                    >
                        تمرير
                    </button>
                    <button
                        onClick={() => {
                            setViewMode('grid');
                        }}
                        className={`px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                            viewMode === 'grid' 
                                ? 'bg-blue-600 text-white shadow-lg' 
                                : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                        }`}
                    >
                        شبكة
                    </button>
                </div>

                {/* Navigation Dots */}
                {viewMode === 'scroll' && displayTestimonials.length > 0 && (
                    <div className="flex items-center gap-2">
                        <span className="text-sm text-gray-600 dark:text-gray-400">التقييمات:</span>
                        <div className="flex gap-1">
                            {displayTestimonials.slice(0, Math.min(10, displayTestimonials.length)).map((_, index) => (
                                <button
                                    key={index}
                                    onClick={() => setCurrentIndex(index)}
                                    className={`w-2 h-2 rounded-full transition-all duration-200 ${
                                        index === currentIndex 
                                            ? 'bg-blue-600 scale-125' 
                                            : 'bg-gray-300 dark:bg-gray-600 hover:bg-gray-400 dark:hover:bg-gray-500'
                                    }`}
                                />
                            ))}
                            {displayTestimonials.length > 10 && (
                                <span className="text-xs text-gray-500 dark:text-gray-400 ml-1">
                                    +{displayTestimonials.length - 10}
                                </span>
                            )}
                        </div>
                    </div>
                )}
            </div>

            {/* Loading indicator */}
            {loadingTestimonials && (
                <div className="text-center mb-8">
                    <div className="inline-flex items-center px-4 py-2 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 rounded-lg">
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-600 mr-2"></div>
                        جاري تحميل التقييمات...
                    </div>
                </div>
            )}

            {/* No testimonials message */}
            {!loadingTestimonials && displayTestimonials.length === 0 && (
                <div className="text-center py-12">
                    <div className="inline-flex items-center px-6 py-3 bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 rounded-xl">
                        <Star className="w-5 h-5 mr-2" />
                        لا توجد تقييمات بعد
                    </div>
                </div>
            )}

            {/* Enhanced Background decorative elements */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-20 left-20 w-40 h-40 bg-gradient-to-r from-blue-400/20 to-purple-400/20 rounded-full blur-3xl animate-pulse"></div>
                <div className="absolute bottom-20 right-20 w-48 h-48 bg-gradient-to-r from-purple-400/20 to-pink-400/20 rounded-full blur-3xl animate-pulse" style={{animationDelay: '1s'}}></div>
                <div className="absolute top-1/3 right-1/4 w-32 h-32 bg-gradient-to-r from-cyan-400/20 to-blue-400/20 rounded-full blur-3xl animate-pulse" style={{animationDelay: '2s'}}></div>
                <div className="absolute bottom-1/3 left-1/4 w-36 h-36 bg-gradient-to-r from-indigo-400/20 to-purple-400/20 rounded-full blur-3xl animate-pulse" style={{animationDelay: '3s'}}></div>
            </div>

            {/* Main reviews container with glassmorphism */}
            <div className="relative overflow-hidden rounded-3xl bg-white/10 dark:bg-gray-900/10 backdrop-blur-xl border border-white/20 dark:border-gray-700/30 shadow-2xl transition-all duration-500">
                {viewMode === 'scroll' ? (
                    <div className="flex animate-scroll hover:pause-animation p-8 transition-all duration-500">
                    {[...displayTestimonials, ...displayTestimonials].map((testimonial, index) => {
                        const review = {
                            name: testimonial.client_name,
                            role: 'عميل',
                            content: testimonial.content,
                            rating: testimonial.rating,
                            avatar: testimonial.client_logo ? (
                                <img 
                                    src={getStorageUrl(testimonial.client_logo)}
                                    alt={testimonial.client_name}
                                    className="w-full h-full object-cover rounded-full"
                                    onError={(e) => handleImageError(e)}
                                />
                            ) : testimonial.client_name.charAt(0).toUpperCase()
                        };
                    
                        return (
                    <div
                        key={index}
                                className="flex-shrink-0 mx-4 p-8 bg-gradient-to-br from-white/90 via-white/80 to-blue-50/50 dark:from-gray-800/90 dark:via-gray-800/80 dark:to-blue-900/50 rounded-2xl shadow-xl border border-white/30 dark:border-gray-700/30 max-w-md hover:shadow-2xl transition-all duration-500 hover:scale-105 transform backdrop-blur-sm relative overflow-hidden group h-auto min-h-[200px]"
                                onMouseEnter={() => setHoveredCard(index)}
                                onMouseLeave={() => setHoveredCard(null)}
                            >
                            {/*   background gradient */}
                            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 via-purple-500/5 to-pink-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                            
                            {/* Floating quote icon */}
                            <div className="absolute top-4 right-4 text-4xl text-blue-300 dark:text-blue-600 opacity-40 group-hover:opacity-60 transition-all duration-300 group-hover:scale-110">
                                "
                            </div>
                            
                            {/* Enhanced Avatar section */}
                            <div className="flex items-center mb-6 relative z-10">
                                <div className="relative">
                                    <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-2xl shadow-lg group-hover:shadow-xl transition-all duration-300 group-hover:scale-110">
                                        {review.avatar}
                        </div>
                                    <div className="absolute -top-1 -right-1 w-6 h-6 bg-gradient-to-r from-green-400 to-emerald-500 rounded-full flex items-center justify-center shadow-md">
                                        <CheckCircle className="w-3 h-3 text-white" />
                                    </div>
                                    {/* Pulse ring */}
                                    <div className="absolute inset-0 rounded-full border-2 border-blue-400/30 animate-ping"></div>
                                </div>
                                <div className="ml-4">
                                    <div className="font-bold text-gray-900 dark:text-white text-lg group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-300">
                                        {review.name}
                                    </div>
                                    <div className="text-sm text-gray-600 dark:text-gray-400 font-medium">
                                        {review.role}
                                    </div>
                                </div>
                            </div>
                            
                            {/* Simple Rating stars */}
                            <div className="flex mb-6 relative z-10">
                            {[1, 2, 3, 4, 5].map((star) => (
                                <Star 
                                    key={star}
                                    className={`w-5 h-5 mr-1 ${
                                        star <= review.rating
                                            ? 'text-yellow-400 fill-current'
                                            : 'text-gray-300 dark:text-gray-600'
                                    }`}
                                />
                            ))}
                                <div className="ml-2 text-sm text-gray-500 dark:text-gray-400 font-medium">
                                    ({review.rating}/5)
                                </div>
                            </div>
                            
                            {/* Enhanced Review content */}
                            <div className="relative z-10">
                                <p className="text-gray-700 dark:text-gray-300 text-base leading-relaxed mb-6 group-hover:text-gray-800 dark:group-hover:text-gray-200 transition-colors duration-300 break-words whitespace-pre-wrap" style={{ wordBreak: 'break-word', maxWidth: '20ch' }}>
                                    "{review.content}"
                                </p>
                                
                                {/* Decorative line */}
                                <div className="w-12 h-0.5 bg-gradient-to-r from-blue-500 to-purple-600 mb-4 group-hover:w-20 transition-all duration-300"></div>
                            </div>
                            
                            {/* Enhanced Bottom section */}
                            <div className="flex items-center justify-between relative z-10">
                                <div className="flex items-center space-x-2">
                                    <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></div>
                                    <div className="w-2 h-2 bg-purple-400 rounded-full animate-pulse" style={{animationDelay: '0.5s'}}></div>
                                    <div className="w-2 h-2 bg-pink-400 rounded-full animate-pulse" style={{animationDelay: '1s'}}></div>
                                </div>
                                <div className="flex items-center space-x-2">
                                    <div className="text-xs text-gray-500 dark:text-gray-400 font-medium">
                                        Verified
                                    </div>
                                    <div className="w-4 h-4 bg-gradient-to-r from-green-400 to-emerald-500 rounded-full flex items-center justify-center">
                                        <CheckCircle className="w-2 h-2 text-white" />
                                    </div>
                                </div>
                            </div>
                            
                            {/* Hover effect overlay */}
                            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl"></div>
                        </div>
                        );
                    })}
                    </div>
                ) : (
                    /* Grid View */
                    <div className="p-8 transition-all duration-500">
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 transition-all duration-500">
                            {displayTestimonials.map((testimonial, index) => {
                                const review = {
                                    name: testimonial.client_name,
                                    role: 'عميل',
                                    content: testimonial.content,
                                    rating: testimonial.rating,
                                    avatar: testimonial.client_logo ? (
                                        <img 
                                            src={getStorageUrl(testimonial.client_logo)}
                                            alt={testimonial.client_name}
                                            className="w-full h-full object-cover rounded-full"
                                            onError={(e) => handleImageError(e)}
                                        />
                                    ) : testimonial.client_name.charAt(0).toUpperCase()
                                };
                                
                                return (
                                    <div
                                        key={index}
                                        className="p-6 bg-gradient-to-br from-white/90 via-white/80 to-blue-50/50 dark:from-gray-800/90 dark:via-gray-800/80 dark:to-blue-900/50 rounded-2xl shadow-xl border border-white/30 dark:border-gray-700/30 hover:shadow-2xl transition-all duration-500 hover:scale-105 transform backdrop-blur-sm relative overflow-hidden group h-auto min-h-[200px]"
                                        onMouseEnter={() => setHoveredCard(index)}
                                        onMouseLeave={() => setHoveredCard(null)}
                                    >
                                        {/*   background gradient */}
                                        <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 via-purple-500/5 to-pink-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                                        
                                        {/* Floating quote icon */}
                                        <div className="absolute top-4 right-4 text-4xl text-blue-300 dark:text-blue-600 opacity-40 group-hover:opacity-60 transition-all duration-300 group-hover:scale-110">
                                            "
                                        </div>
                                        
                                        {/* Avatar section with enhanced design */}
                                        <div className="flex items-center mb-6 relative z-10">
                                            <div className="relative">
                                                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white text-xl font-bold shadow-lg ring-4 ring-white/20 dark:ring-gray-700/20 group-hover:ring-blue-300/30 dark:group-hover:ring-blue-600/30 transition-all duration-300">
                                                    {review.avatar}
                                                </div>
                                                {/* Pulse ring animation */}
                                                <div className="absolute inset-0 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 opacity-0 group-hover:opacity-30 animate-ping"></div>
                                                {/* Checkmark for verified */}
                                                <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-green-500 rounded-full flex items-center justify-center shadow-lg">
                                                    <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                                                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                                    </svg>
                                                </div>
                                            </div>
                                            <div className="ml-4">
                                                <h4 className="text-lg font-bold text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-300">
                                                    {review.name}
                                                </h4>
                                                <p className="text-sm text-gray-600 dark:text-gray-400">
                                                    {review.role}
                                                </p>
                                            </div>
                                        </div>
                                        
                                        {/* Simple Rating stars */}
                                        <div className="flex items-center mb-4 relative z-10">
                                            {[1, 2, 3, 4, 5].map((star) => (
                                                <Star
                                                    key={star}
                                                    className={`w-5 h-5 mr-1 ${
                                                        star <= review.rating
                                                            ? 'text-yellow-400 fill-current'
                                                            : 'text-gray-300 dark:text-gray-600'
                                                    }`}
                                                />
                                            ))}
                                            <span className="ml-2 text-sm text-gray-600 dark:text-gray-400 font-medium">
                                                {review.rating}/5
                                            </span>
                                        </div>
                                        
                                        {/* Content with enhanced typography */}
                                        <p className="text-gray-700 dark:text-gray-300 leading-relaxed relative z-10 group-hover:text-gray-800 dark:group-hover:text-gray-200 transition-colors duration-300 break-words whitespace-pre-wrap" style={{ wordBreak: 'break-word', maxWidth: '20ch' }}>
                                            {review.content}
                                        </p>
                                        
                                        {/* Decorative elements */}
                                        <div className="absolute bottom-4 right-4 w-8 h-8 bg-gradient-to-br from-blue-400/20 to-purple-400/20 rounded-full blur-sm group-hover:blur-none transition-all duration-300"></div>
                                        <div className="absolute top-1/2 left-4 w-2 h-2 bg-gradient-to-br from-purple-400/30 to-pink-400/30 rounded-full group-hover:scale-150 transition-all duration-500"></div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};
