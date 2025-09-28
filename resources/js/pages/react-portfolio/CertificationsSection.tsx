import { Award } from 'lucide-react';

interface Certification {
    name: string;
    issuer: string;
    year: string;
}

interface CertificationsSectionProps {
    reducedMotion: boolean;
    certifications: Certification[];
}

export const CertificationsSection = ({ reducedMotion, certifications }: CertificationsSectionProps) => {
    return (
        <section className="py-24 bg-gradient-to-br from-gray-50 via-white to-gray-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 transition-colors duration-300 relative overflow-hidden border-t border-gray-200/50 dark:border-gray-700/50">
            {/* Section Accent */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-yellow-500 via-amber-500 to-yellow-500 z-10"></div>
            {/* Background Elements */}
            <div className="absolute inset-0">
                <div className="absolute top-20 right-20 w-72 h-72 bg-gradient-to-br from-purple-400/20 to-pink-600/20 rounded-full blur-3xl animate-pulse" style={{ animationDuration: '8s' }}></div>
                <div className="absolute bottom-20 left-20 w-96 h-96 bg-gradient-to-tl from-blue-400/15 to-cyan-500/15 rounded-full blur-3xl animate-pulse" style={{ animationDuration: '10s', animationDelay: '2s' }}></div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="text-center mb-20">
                    <div className="inline-flex items-center px-6 py-3 bg-gray-100 dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 mb-6">
                        <Award className="w-5 h-5 text-gray-600 dark:text-gray-400 mr-2" />
                        <span className="text-sm font-medium text-gray-600 dark:text-gray-400 uppercase tracking-wide">Professional Credentials</span>
                    </div>
                    
                    <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-gray-700 dark:text-gray-300 mb-8 tracking-tight leading-none">
                        <span className="text-gray-600 dark:text-gray-400">
                            Certifications
                        </span>
                    </h2>
                    
                    <p className="text-lg text-gray-600 dark:text-gray-400 max-w-3xl mx-auto leading-relaxed">
                        Industry-recognized certifications that validate my expertise and commitment to continuous learning 
                        in cutting-edge technologies and best practices.
                    </p>
                </div>
                
                <div className="grid md:grid-cols-2 gap-8">
                    {certifications.map((cert, index) => (
                        <div key={index} className="group p-8 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl border border-gray-200/50 dark:border-gray-700/50 hover:shadow-2xl transition-all duration-500 hover:scale-105">
                            <div className="flex items-start space-x-6">
                                <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300 flex-shrink-0">
                                    <Award className="w-10 h-10 text-white" />
                                </div>
                                <div className="flex-1">
                                    <div className="flex items-center justify-between mb-3">
                                        <h3 className="text-2xl font-bold text-gray-900 dark:text-white">{cert.name}</h3>
                                        <span className="px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 text-sm font-medium rounded-full">
                                            {cert.year}
                                        </span>
                                    </div>
                                    <p className="text-lg text-gray-600 dark:text-gray-300 mb-4">{cert.issuer}</p>
                                    <div className="flex items-center text-sm text-gray-500 dark:text-gray-400">
                                        <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
                                        <span>Verified Professional Credential</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};
