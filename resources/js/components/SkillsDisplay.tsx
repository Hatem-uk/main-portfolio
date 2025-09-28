import { Globe, Database, Zap, Smartphone } from 'lucide-react';
import { skills } from '../data/skillsData';

// Modern Skills Display Component
export const SkillsDisplay = ({ reducedMotion = false }: { reducedMotion?: boolean }) => {
    const allSkills = Object.values(skills).flat();

    return (
        <div className="space-y-12">
            {/* Skills Summary */}
            <div className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 rounded-2xl p-8 border border-blue-200/50 dark:border-blue-700/50">
                <div className="text-center">
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Skills Overview</h3>
                    <p className="text-gray-600 dark:text-gray-300 mb-6">
                        I work with {allSkills.length} technologies across 4 main categories
                    </p>
                    <div className="flex flex-wrap justify-center gap-2">
                        {allSkills.map((skill, index) => (
                            <span 
                                key={index}
                                className={`px-3 py-1 bg-white/80 dark:bg-gray-800/80 rounded-full text-sm font-medium text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-600 transition-all duration-300 ${
                                    reducedMotion ? 'hover:shadow-md' : 'hover:shadow-md hover:scale-105'
                                }`}
                            >
                                {skill.icon} {skill.name}
                            </span>
                        ))}
                    </div>
                </div>
            </div>

            {/* Skills Categories Grid - 4 Main Categories */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                
                {/* Frontend Skills */}
                <div className="group">
                    <div className={`bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-2xl p-6 border border-blue-200/50 dark:border-blue-700/50 transition-all duration-500 ${
                        reducedMotion ? 'hover:shadow-xl' : 'hover:shadow-xl hover:scale-105'
                    }`}>
                        <div className="flex items-center mb-4">
                            <div className="p-3 bg-blue-500 rounded-xl mr-3">
                                <Globe className="w-6 h-6 text-white" />
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 dark:text-white">Frontend</h3>
                        </div>
                        <div className="grid grid-cols-2 gap-3">
                            {skills.frontend.map((skill, index) => (
                                <div key={index} className={`flex items-center space-x-2 p-2 rounded-lg bg-white/70 dark:bg-gray-800/70 transition-all duration-300 group/item ${
                                    reducedMotion ? 'hover:bg-white dark:hover:bg-gray-700' : 'hover:bg-white dark:hover:bg-gray-700 hover:scale-105'
                                }`}>
                                    <span className="text-lg">{skill.icon}</span>
                                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300 group-hover/item:text-gray-900 dark:group-hover/item:text-white">
                                        {skill.name}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Backend Skills */}
                <div className="group">
                    <div className={`bg-gradient-to-br from-red-50 to-orange-100 dark:from-red-900/20 dark:to-orange-900/20 rounded-2xl p-6 border border-red-200/50 dark:border-red-700/50 transition-all duration-500 ${
                        reducedMotion ? 'hover:shadow-xl' : 'hover:shadow-xl hover:scale-105'
                    }`}>
                        <div className="flex items-center mb-4">
                            <div className="p-3 bg-red-500 rounded-xl mr-3">
                                <Database className="w-6 h-6 text-white" />
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 dark:text-white">Backend</h3>
                        </div>
                        <div className="grid grid-cols-2 gap-3">
                            {skills.backend.map((skill, index) => (
                                <div key={index} className={`flex items-center space-x-2 p-2 rounded-lg bg-white/70 dark:bg-gray-800/70 transition-all duration-300 group/item ${
                                    reducedMotion ? 'hover:bg-white dark:hover:bg-gray-700' : 'hover:bg-white dark:hover:bg-gray-700 hover:scale-105'
                                }`}>
                                    <span className="text-lg">{skill.icon}</span>
                                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300 group-hover/item:text-gray-900 dark:group-hover/item:text-white">
                                        {skill.name}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Tools */}
                <div className="group">
                    <div className={`bg-gradient-to-br from-purple-50 to-violet-100 dark:from-purple-900/20 dark:to-violet-900/20 rounded-2xl p-6 border border-purple-200/50 dark:border-purple-700/50 transition-all duration-500 ${
                        reducedMotion ? 'hover:shadow-xl' : 'hover:shadow-xl hover:scale-105'
                    }`}>
                        <div className="flex items-center mb-4">
                            <div className="p-3 bg-purple-500 rounded-xl mr-3">
                                <Zap className="w-6 h-6 text-white" />
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 dark:text-white">Tools</h3>
                        </div>
                        <div className="grid grid-cols-2 gap-3">
                            {skills.tools.map((skill, index) => (
                                <div key={index} className={`flex items-center space-x-2 p-2 rounded-lg bg-white/70 dark:bg-gray-800/70 transition-all duration-300 group/item ${
                                    reducedMotion ? 'hover:bg-white dark:hover:bg-gray-700' : 'hover:bg-white dark:hover:bg-gray-700 hover:scale-105'
                                }`}>
                                    <span className="text-lg">{skill.icon}</span>
                                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300 group-hover/item:text-gray-900 dark:group-hover/item:text-white">
                                        {skill.name}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Systems */}
                <div className="group">
                    <div className={`bg-gradient-to-br from-gray-50 to-slate-100 dark:from-gray-900/20 dark:to-slate-900/20 rounded-2xl p-6 border border-gray-200/50 dark:border-gray-700/50 transition-all duration-500 ${
                        reducedMotion ? 'hover:shadow-xl' : 'hover:shadow-xl hover:scale-105'
                    }`}>
                        <div className="flex items-center mb-4">
                            <div className="p-3 bg-gray-500 rounded-xl mr-3">
                                <Smartphone className="w-6 h-6 text-white" />
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 dark:text-white">Systems</h3>
                        </div>
                        <div className="grid grid-cols-2 gap-3">
                            {skills.systems.map((skill, index) => (
                                <div key={index} className={`flex items-center space-x-2 p-2 rounded-lg bg-white/70 dark:bg-gray-800/70 transition-all duration-300 group/item ${
                                    reducedMotion ? 'hover:bg-white dark:hover:bg-gray-700' : 'hover:bg-white dark:hover:bg-gray-700 hover:scale-105'
                                }`}>
                                    <span className="text-lg">{skill.icon}</span>
                                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300 group-hover/item:text-gray-900 dark:group-hover/item:text-white">
                                        {skill.name}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
