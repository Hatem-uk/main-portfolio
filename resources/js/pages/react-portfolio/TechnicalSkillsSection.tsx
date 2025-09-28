import { Code } from 'lucide-react';
import { SkillsDisplay } from '../../components/SkillsDisplay';

interface TechnicalSkillsSectionProps {
    reducedMotion: boolean;
}

export const TechnicalSkillsSection = ({ reducedMotion }: TechnicalSkillsSectionProps) => {
    return (
        <section id="skills" className="py-24 bg-gradient-to-br from-gray-50 via-white to-gray-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 transition-colors duration-300 border-t border-gray-200/50 dark:border-gray-700/50 relative">
            {/* Section Accent */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-green-500 via-emerald-500 to-green-500 z-10"></div>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Simple Modern Header */}
                <div className="text-center mb-16">
                    <div className="inline-flex items-center px-6 py-3 bg-gray-100 dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 mb-6">
                        <Code className="w-5 h-5 text-gray-600 dark:text-gray-400 mr-2" />
                        <span className="text-sm font-medium text-gray-600 dark:text-gray-400 uppercase tracking-wide">Technical Expertise</span>
                    </div>
                    
                    <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-gray-700 dark:text-gray-300 mb-8 tracking-tight leading-none">
                        <span className="text-gray-600 dark:text-gray-400">
                            Technical
                        </span>
                        <span className="text-3xl md:text-4xl lg:text-5xl text-gray-500 dark:text-gray-500 font-bold ml-4">
                            Skills
                        </span>
                    </h2>
                    
                    <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto leading-relaxed">
                        Technologies and tools I work with to build amazing web applications
                    </p>
                </div>
                
                {/* Skills Display */}
                <SkillsDisplay reducedMotion={reducedMotion} />
            </div>
        </section>
    );
};
