import { User, Heart, Target, Rocket, Users, Zap, Code } from 'lucide-react';
import { VSCodeTyping } from '../../components/TextComponents';

interface AboutSectionProps {
    reducedMotion: boolean;
}

export const AboutSection = ({ reducedMotion }: AboutSectionProps) => {
    return (
        <section id="about" className="py-32 bg-gradient-to-br from-gray-50 via-white to-gray-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 transition-colors duration-300 relative overflow-hidden border-t border-gray-200/50 dark:border-gray-700/50">
            {/* Section Accent */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-blue-500 z-10"></div>
            {/* Modern Background Elements - Optimized for performance */}
            <div className="absolute inset-0">
                {/*   gradient orbs - Only if motion is not reduced */}
                {!reducedMotion && (
                    <>
                        <div className="absolute top-20 left-20 w-72 h-72 bg-gradient-to-br from-blue-400/20 to-purple-600/20 rounded-full blur-3xl animate-pulse" style={{ animationDuration: '8s' }}></div>
                        <div className="absolute bottom-20 right-20 w-96 h-96 bg-gradient-to-tl from-green-400/15 to-blue-500/15 rounded-full blur-3xl animate-pulse" style={{ animationDuration: '10s', animationDelay: '2s' }}></div>
                    </>
                )}
                
                {/* Static background elements for reduced motion */}
                {reducedMotion && (
                    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-br from-purple-400/10 to-pink-500/10 rounded-full blur-3xl"></div>
                )}
                
                {/* Floating geometric shapes */}
                <div className="absolute top-32 right-32 w-4 h-4 bg-blue-500/30 rotate-45 animate-bounce" style={{ animationDuration: '3s' }}></div>
                <div className="absolute bottom-32 left-32 w-6 h-6 bg-purple-500/30 rounded-full animate-bounce" style={{ animationDuration: '4s', animationDelay: '1s' }}></div>
                <div className="absolute top-1/3 right-1/4 w-3 h-3 bg-green-500/40 rotate-12 animate-bounce" style={{ animationDuration: '5s', animationDelay: '2s' }}></div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                {/* Simple Modern Header */}
                <div className="text-center mb-16">
                    <div className="inline-flex items-center px-6 py-3 bg-gray-100 dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 mb-6">
                        <User className="w-5 h-5 text-gray-600 dark:text-gray-400 mr-2" />
                        <span className="text-sm font-medium text-gray-600 dark:text-gray-400 uppercase tracking-wide">Personal Story</span>
                    </div>
                    
                    <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-gray-700 dark:text-gray-300 mb-8 tracking-tight leading-none">
                        <span className="text-gray-600 dark:text-gray-400">
                            About
                        </span>
                        <span className="text-3xl md:text-4xl lg:text-5xl text-gray-500 dark:text-gray-500 font-bold ml-4">
                            Me
                        </span>
                    </h2>
                    
                    <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto leading-relaxed">
                        Passionate developer crafting digital solutions with modern technologies
                    </p>
                </div>

                {/* Main Grid Layout */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Left Column - Basic Info */}
                    <div className="lg:col-span-2 space-y-8">
                        {/* Core Values Grid */}
                        <div className="grid md:grid-cols-2 gap-8">
                            {/* Passion Card */}
                            <div className="group relative p-8 bg-white/90 dark:bg-gray-800/90 backdrop-blur-xl rounded-3xl border border-gray-200/50 dark:border-gray-700/50 shadow-2xl dark:shadow-gray-900/20 hover:shadow-3xl transition-all duration-700 hover:scale-[1.03] overflow-hidden">
                                {/* Gradient overlay */}
                                <div className="absolute inset-0 bg-gradient-to-br from-red-500/5 to-pink-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                                
                                <div className="relative z-10">
                                    <div className="flex items-center mb-6">
                                        <div className="w-12 h-12 bg-gradient-to-br from-red-500 to-pink-500 rounded-2xl flex items-center justify-center mr-4 shadow-lg">
                                            <Heart className="w-6 h-6 text-white" />
                                        </div>
                                        <h3 className="text-2xl font-bold text-gray-900 dark:text-white">My Passion</h3>
                                    </div>
                                    <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
                                        I'm a passionate <span className="font-bold text-blue-600 dark:text-blue-400">Junior Full-Stack Developer</span> with 2+ years of experience building modern web applications.
                                    </p>
                                </div>
                            </div>

                            {/* Mission Card */}
                            <div className="group relative p-8 bg-white/90 dark:bg-gray-800/90 backdrop-blur-xl rounded-3xl border border-gray-200/50 dark:border-gray-700/50 shadow-2xl dark:shadow-gray-900/20 hover:shadow-3xl transition-all duration-700 hover:scale-[1.03] overflow-hidden">
                                {/* Gradient overlay */}
                                <div className="absolute inset-0 bg-gradient-to-br from-green-500/5 to-emerald-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                                
                                <div className="relative z-10">
                                    <div className="flex items-center mb-6">
                                        <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-500 rounded-2xl flex items-center justify-center mr-4 shadow-lg">
                                            <Target className="w-6 h-6 text-white" />
                                        </div>
                                        <h3 className="text-2xl font-bold text-gray-900 dark:text-white">My Mission</h3>
                                    </div>
                                    <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
                                        I believe in <span className="font-bold text-green-600 dark:text-green-400">clean code</span>, <span className="font-bold text-purple-600 dark:text-purple-400">continuous learning</span>, and <span className="font-bold text-orange-600 dark:text-orange-400">user-centered design</span>.
                                    </p>
                                </div>
                            </div>

                            {/* Approach Card */}
                            <div className="group relative p-8 bg-white/90 dark:bg-gray-800/90 backdrop-blur-xl rounded-3xl border border-gray-200/50 dark:border-gray-700/50 shadow-2xl dark:shadow-gray-900/20 hover:shadow-3xl transition-all duration-700 hover:scale-[1.03] overflow-hidden">
                                {/* Gradient overlay */}
                                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-cyan-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                                
                                <div className="relative z-10">
                                    <div className="flex items-center mb-6">
                                        <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center mr-4 shadow-lg">
                                            <Rocket className="w-6 h-6 text-white" />
                                        </div>
                                        <h3 className="text-2xl font-bold text-gray-900 dark:text-white">My Approach</h3>
                                    </div>
                                    <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
                                        I focus on <span className="font-bold text-blue-600 dark:text-blue-400">modern technologies</span> like Laravel, React, and Tailwind CSS to build scalable applications.
                                    </p>
                                </div>
                            </div>

                            {/* Team Leadership Card */}
                            <div className="group relative p-8 bg-white/90 dark:bg-gray-800/90 backdrop-blur-xl rounded-3xl border border-gray-200/50 dark:border-gray-700/50 shadow-2xl dark:shadow-gray-900/20 hover:shadow-3xl transition-all duration-700 hover:scale-[1.03] overflow-hidden">
                                {/* Gradient overlay */}
                                <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 to-teal-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                                
                                <div className="relative z-10">
                                    <div className="flex items-center mb-6">
                                        <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-2xl flex items-center justify-center mr-4 shadow-lg">
                                            <Users className="w-6 h-6 text-white" />
                                        </div>
                                        <h3 className="text-2xl font-bold text-gray-900 dark:text-white">Team Leadership</h3>
                                    </div>
                                    <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
                                        Successfully <span className="font-bold text-emerald-600 dark:text-emerald-400">led diverse development teams</span> in Saudi Arabia for 4 complex projects.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Specializations Grid */}
                        <div className="grid md:grid-cols-2 gap-8">
                            {/* Performance Optimization */}
                            <div className="group relative p-8 bg-white/90 dark:bg-gray-800/90 backdrop-blur-xl rounded-3xl border border-gray-200/50 dark:border-gray-700/50 shadow-2xl dark:shadow-gray-900/20 hover:shadow-3xl transition-all duration-700 hover:scale-[1.03] overflow-hidden">
                                {/* Gradient overlay */}
                                <div className="absolute inset-0 bg-gradient-to-br from-yellow-500/5 to-orange-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                                
                                <div className="relative z-10">
                                    <div className="flex items-center mb-6">
                                        <div className="w-12 h-12 bg-gradient-to-br from-yellow-500 to-orange-500 rounded-2xl flex items-center justify-center mr-4 shadow-lg">
                                            <Zap className="w-6 h-6 text-white" />
                                        </div>
                                        <h3 className="text-2xl font-bold text-gray-900 dark:text-white">Performance Optimization</h3>
                                    </div>
                                    <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed mb-6">
                                        I specialize in <span className="font-bold text-yellow-600 dark:text-yellow-400">N+1 query optimization</span> and <span className="font-bold text-orange-600 dark:text-orange-400">caching strategies</span>.
                                    </p>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="text-center p-4 bg-white/80 dark:bg-gray-800/80 rounded-2xl border border-gray-200/50 dark:border-gray-700/50">
                                            <div className="text-2xl font-bold text-yellow-600 dark:text-yellow-400 mb-2">85%</div>
                                            <div className="text-sm text-gray-600 dark:text-gray-300 font-semibold">Performance Boost</div>
                                        </div>
                                        <div className="text-center p-4 bg-white/80 dark:bg-gray-800/80 rounded-2xl border border-gray-200/50 dark:border-gray-700/50">
                                            <div className="text-2xl font-bold text-orange-600 dark:text-orange-400 mb-2">3x</div>
                                            <div className="text-sm text-gray-600 dark:text-gray-300 font-semibold">Faster Loading</div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Legacy Code Mastery */}
                            <div className="group relative p-8 bg-white/90 dark:bg-gray-800/90 backdrop-blur-xl rounded-3xl border border-gray-200/50 dark:border-gray-700/50 shadow-2xl dark:shadow-gray-900/20 hover:shadow-3xl transition-all duration-700 hover:scale-[1.03] overflow-hidden">
                                {/* Gradient overlay */}
                                <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                                
                                <div className="relative z-10">
                                    <div className="flex items-center mb-6">
                                        <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-2xl flex items-center justify-center mr-4 shadow-lg">
                                            <Code className="w-6 h-6 text-white" />
                                        </div>
                                        <h3 className="text-2xl font-bold text-gray-900 dark:text-white">Legacy Code Mastery</h3>
                                    </div>
                                    <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed mb-6">
                                        I excel at <span className="font-bold text-indigo-600 dark:text-indigo-400">taking over existing projects</span> and making them better.
                                    </p>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="text-center p-4 bg-white/80 dark:bg-gray-800/80 rounded-2xl border border-gray-200/50 dark:border-gray-700/50">
                                            <div className="text-2xl font-bold text-indigo-600 dark:text-indigo-400 mb-2">100%</div>
                                            <div className="text-sm text-gray-600 dark:text-gray-300 font-semibold">Project Continuity</div>
                                        </div>
                                        <div className="text-center p-4 bg-white/80 dark:bg-gray-800/80 rounded-2xl border border-gray-200/50 dark:border-gray-700/50">
                                            <div className="text-2xl font-bold text-purple-600 dark:text-purple-400 mb-2">2x</div>
                                            <div className="text-sm text-gray-600 dark:text-gray-300 font-semibold">Development Speed</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Column - VS Code & Stats */}
                    <div className="space-y-8">
                        {/* VS Code Editor */}
                        <div className="relative">
                            <div className="relative w-full h-[400px] bg-gray-900 dark:bg-gray-950 rounded-2xl overflow-hidden shadow-2xl border border-gray-700 dark:border-gray-600">
                                {/* VS Code Header */}
                                <div className="flex items-center justify-between px-4 py-3 bg-gray-800 dark:bg-gray-900 border-b border-gray-700 dark:border-gray-600">
                                    <div className="flex items-center space-x-2">
                                        <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                                        <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                                        <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                                    </div>
                                    <div className="text-gray-400 text-sm font-mono">about-me.js</div>
                                    <div className="w-16"></div>
                                </div>
                                
                                {/* VS Code Content */}
                                <div className="p-3 h-full bg-gray-900 dark:bg-gray-950 font-mono text-[10px]">
                                    <VSCodeTyping 
                                        text={`// Hatem Rabea Hamde - Laravel Expert
// N+1 Query Optimization Example

// ❌ BEFORE: N+1 Problem
const users = User::all();
users.forEach(user => {
    // N+1 queries!
});

// ✅ AFTER: Using with() - Eager Loading
const users = User::with('posts')->get();
users.forEach(user => {
    // Only 2 queries!
});

// Performance Boost: 85% faster
// From 100+ queries to just 2 queries

const dev = {
    name: "Hatem Rabea Hamde",
    role: "Full-Stack Developer",
    exp: "2+ years",
    
    skills: {
        frontend: ["HTML", "CSS", "JS", "React"],
        backend: ["PHP", "Laravel", "MySQL"],
        tools: ["Git", "GitHub", "AWS"]
    },
    
    specializations: {
        performance: {
            nPlusOne: "Expert",
            caching: "Redis, Memcached",
            boost: "85% faster"
        },
        
        leadership: {
            saudiProjects: "4 projects",
            success: "100% rate"
        }
    },
    
    philosophy: "Clean code, learning",
    available: "24/7",
    projects: "50+ done"
};

console.log("Ready!");`} 
                                        speed={0.5} 
                                        className="text-green-400 leading-tight" 
                                        reducedMotion={reducedMotion}
                                    />
                                </div>
                                
                                {/* VS Code Status Bar */}
                                <div className="absolute bottom-0 left-0 right-0 bg-gray-800 dark:bg-gray-900 border-t border-gray-700 dark:border-gray-600 px-4 py-2 flex items-center justify-between text-xs text-gray-400">
                                    <div className="flex items-center space-x-4">
                                        <span>Ln 1, Col 1</span>
                                        <span>JavaScript</span>
                                    </div>
                                    <div className="flex items-center space-x-4">
                                        <span>2+ years</span>
                                        <span className="text-green-400">●</span>
                                    </div>
                                </div>
                            </div>
                            
                            {/* Floating Code Elements */}
                            <div className="absolute -top-2 -right-2 w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center animate-bounce" style={{ animationDelay: '1s' }}>
                                <Code className="w-6 h-6 text-white" />
                            </div>
                            <div className="absolute -bottom-2 -left-2 w-10 h-10 bg-green-600 rounded-lg flex items-center justify-center animate-bounce" style={{ animationDelay: '2s' }}>
                                <Heart className="w-5 h-5 text-white" />
                            </div>
                        </div>

                        {/* Stats Grid */}
                        <div className="grid grid-cols-2 gap-4">
                            <div className="group relative p-6 bg-white/90 dark:bg-gray-800/90 backdrop-blur-xl rounded-2xl border border-gray-200/50 dark:border-gray-700/50 shadow-2xl dark:shadow-gray-900/20 hover:shadow-3xl transition-all duration-700 hover:scale-105 overflow-hidden">
                                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-indigo-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                                <div className="relative z-10 text-center">
                                    <div className="text-3xl font-black text-blue-600 dark:text-blue-400 mb-2">2+</div>
                                    <div className="text-gray-600 dark:text-gray-300 font-bold text-sm">Years Experience</div>
                                </div>
                            </div>
                            <div className="group relative p-6 bg-white/90 dark:bg-gray-800/90 backdrop-blur-xl rounded-2xl border border-gray-200/50 dark:border-gray-700/50 shadow-2xl dark:shadow-gray-900/20 hover:shadow-3xl transition-all duration-700 hover:scale-105 overflow-hidden">
                                <div className="absolute inset-0 bg-gradient-to-br from-green-500/5 to-emerald-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                                <div className="relative z-10 text-center">
                                    <div className="text-3xl font-black text-green-600 dark:text-green-400 mb-2">50+</div>
                                    <div className="text-gray-600 dark:text-gray-300 font-bold text-sm">Projects Completed</div>
                                </div>
                            </div>
                            <div className="group relative p-6 bg-white/90 dark:bg-gray-800/90 backdrop-blur-xl rounded-2xl border border-gray-200/50 dark:border-gray-700/50 shadow-2xl dark:shadow-gray-900/20 hover:shadow-3xl transition-all duration-700 hover:scale-105 overflow-hidden">
                                <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-violet-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                                <div className="relative z-10 text-center">
                                    <div className="text-3xl font-black text-purple-600 dark:text-purple-400 mb-2">22</div>
                                    <div className="text-gray-600 dark:text-gray-300 font-bold text-sm">Technologies</div>
                                </div>
                            </div>
                            <div className="group relative p-6 bg-white/90 dark:bg-gray-800/90 backdrop-blur-xl rounded-2xl border border-gray-200/50 dark:border-gray-700/50 shadow-2xl dark:shadow-gray-900/20 hover:shadow-3xl transition-all duration-700 hover:scale-105 overflow-hidden">
                                <div className="absolute inset-0 bg-gradient-to-br from-orange-500/5 to-red-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                                <div className="relative z-10 text-center">
                                    <div className="text-3xl font-black text-orange-600 dark:text-orange-400 mb-2">24/7</div>
                                    <div className="text-gray-600 dark:text-gray-300 font-bold text-sm">Available</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};
