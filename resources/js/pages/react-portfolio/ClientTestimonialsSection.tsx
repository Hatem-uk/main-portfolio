import { Heart } from 'lucide-react';
import { ReviewsScroll } from '../../components/ReviewsScroll';

interface Testimonial {
    id: number;
    name: string;
    email: string;
    company: string;
    rating: number;
    message: string;
    created_at: string;
}

interface ClientTestimonialsSectionProps {
    reducedMotion: boolean;
    testimonials: Testimonial[];
    handleAddTestimonial: () => void;
    loadingTestimonials: boolean;
}

export const ClientTestimonialsSection = ({ 
    reducedMotion, 
    testimonials, 
    handleAddTestimonial, 
    loadingTestimonials 
}: ClientTestimonialsSectionProps) => {
    return (
        <section id="reviews" className="py-24 bg-gradient-to-br from-gray-50 via-white to-gray-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 transition-colors duration-300 relative overflow-hidden border-t border-gray-200/50 dark:border-gray-700/50">
            {/* Section Accent */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-indigo-500 via-blue-500 to-indigo-500 z-10"></div>
            {/* Background pattern - Optimized for performance */}
            <div className="absolute inset-0 opacity-5">
                {!reducedMotion && (
                    <div className="absolute inset-0" style={{
                        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
                    }}></div>
                )}
            </div>
            
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="text-center mb-20">
                    <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-gray-700 dark:text-gray-300 mb-8 tracking-tight leading-none flex items-center justify-center">
                        <Heart className="w-10 h-10 text-gray-500 dark:text-gray-400 mr-4" />
                        <span className="text-gray-600 dark:text-gray-400">
                            Client
                        </span>
                        <span className="text-3xl md:text-4xl lg:text-5xl text-gray-500 dark:text-gray-500 font-bold ml-4">
                            Reviews
                        </span>
                    </h2>
                    <p className="text-xl text-gray-600 dark:text-gray-400 mb-4">
                        What clients say about working with me
                    </p>
                    <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto mb-8"></div>
                    <p className="text-lg text-gray-600 dark:text-gray-400 max-w-4xl mx-auto leading-relaxed">
                        Real feedback from clients who have experienced my expertise in Laravel optimization, 
                        team leadership, and full-stack development across diverse projects in Saudi Arabia and beyond.
                    </p>
                </div>
                <ReviewsScroll 
                    reducedMotion={reducedMotion} 
                    testimonials={testimonials}
                    onAddTestimonial={handleAddTestimonial}
                    loadingTestimonials={loadingTestimonials}
                />
            </div>
        </section>
    );
};
