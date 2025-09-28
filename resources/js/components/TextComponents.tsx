import { useState, useEffect, useRef } from 'react';

// Enhanced VS Code Typing Component
export const VSCodeTyping = ({ text, className = "", speed = 50, delay = 0, reducedMotion = false }: { text: string; className?: string; speed?: number; delay?: number; reducedMotion?: boolean }) => {
    const [displayText, setDisplayText] = useState('');
    const [currentIndex, setCurrentIndex] = useState(0);

    useEffect(() => {
        if (reducedMotion) {
            // For reduced motion, show text immediately
            setDisplayText(text);
            setCurrentIndex(text.length);
            return;
        }

        const timer = setTimeout(() => {
            if (currentIndex < text.length) {
                setDisplayText(prev => prev + text[currentIndex]);
                setCurrentIndex(prev => prev + 1);
            }
        }, delay + (currentIndex * speed));

        return () => clearTimeout(timer);
    }, [currentIndex, text, speed, delay, reducedMotion]);

    // Function to render text with different styles based on content
    const renderStyledText = (text: string) => {
        const lines = text.split('\n');
        return lines.map((line, lineIndex) => {
            if (line.trim() === '') {
                return <br key={lineIndex} />;
            }
            
            let lineClass = '';
            
            // Check if we're in VS Code editor (About Me section) - all text should be small
            const isVSCodeEditor = text.includes("// Hatem Rabea Hamde") || text.includes("const dev =") || text.includes("console.log");
            
            if (isVSCodeEditor) {
                // All text in VS Code editor should be small
                if (line.includes("//")) {
                    lineClass = 'text-gray-400 dark:text-gray-500 text-[10px] font-mono';
                } else if (line.includes("const") || line.includes("let") || line.includes("var")) {
                    lineClass = 'text-blue-400 dark:text-blue-300 text-[10px] font-mono';
                } else if (line.includes(":") && line.includes('"')) {
                    lineClass = 'text-green-400 dark:text-green-300 text-[10px] font-mono';
                } else if (line.includes("console.log")) {
                    lineClass = 'text-yellow-400 dark:text-yellow-300 text-[10px] font-mono';
                } else {
                    lineClass = 'text-gray-300 dark:text-gray-400 text-[10px] font-mono';
                }
            } else if (line.includes("Hi, I'm")) {
                lineClass = 'text-gray-900 dark:text-white text-4xl md:text-5xl lg:text-6xl font-black tracking-tight leading-none drop-shadow-lg transform hover:scale-105 transition-transform duration-1000';
            } else if (line.includes("Hatem Rabea Hamde")) {
                lineClass = 'text-gray-700 dark:text-gray-300 text-4xl md:text-5xl lg:text-6xl font-black tracking-wider leading-none drop-shadow-md transform hover:scale-105 transition-transform duration-1000 bg-gradient-to-r from-gray-800 to-gray-600 dark:from-gray-200 dark:to-gray-400 bg-clip-text text-transparent';
            } else if (line.includes("Junior Full-Stack Developer")) {
                lineClass = 'text-gray-600 dark:text-gray-400 text-2xl md:text-3xl font-bold tracking-wide uppercase letter-spacing-wider drop-shadow-sm transform hover:scale-105 transition-transform duration-1000 border-b-2 border-gray-300 dark:border-gray-600 pb-2';
            } else {
                lineClass = 'text-gray-600 dark:text-gray-300 text-lg leading-relaxed max-w-2xl font-medium tracking-wide drop-shadow-sm transform hover:scale-102 transition-transform duration-1000 italic';
            }
            
            return (
                <div key={lineIndex} className={lineClass}>
                    {line}
                </div>
            );
        });
    };

    return (
        <div className={`font-mono ${className}`}>
            {renderStyledText(displayText)}
        </div>
    );
};

//   Text Components
export const ScrambledText = ({ text, className = "", speed = 50 }: { text: string; className?: string; speed?: number }) => {
    const [displayText, setDisplayText] = useState('');
    const [isAnimating, setIsAnimating] = useState(false);
    const intervalRef = useRef<NodeJS.Timeout | null>(null);

    const scrambleChars = '!@#$%^&*()_+-=[]{}|;:,.<>?';

    useEffect(() => {
        if (isAnimating) return;

        setIsAnimating(true);
        let iterations = 0;
        const maxIterations = 3;

        intervalRef.current = setInterval(() => {
            setDisplayText(
                text
                    .split('')
                    .map((char, index) => {
                        if (index < iterations) {
                            return text[index];
                        }
                        return scrambleChars[Math.floor(Math.random() * scrambleChars.length)];
                    })
                    .join('')
            );

            if (iterations >= text.length) {
                clearInterval(intervalRef.current!);
                setIsAnimating(false);
            }

            iterations += 1 / maxIterations;
        }, speed);

        return () => {
            if (intervalRef.current) {
                clearInterval(intervalRef.current);
            }
        };
    }, [text, speed, isAnimating]);

    return <span className={className}>{displayText}</span>;
};

export const BlurText = ({ text, className = "", delay = 0 }: { text: string; className?: string; delay?: number }) => {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => {
            setIsVisible(true);
        }, delay);

        return () => clearTimeout(timer);
    }, [delay]);

    return (
        <span 
            className={`transition-all duration-1000 ${isVisible ? 'blur-0 opacity-100' : 'blur-sm opacity-0'} ${className}`}
        >
            {text}
        </span>
    );
};

export const GlitchText = ({ text, className = "" }: { text: string; className?: string }) => {
    const [isGlitching, setIsGlitching] = useState(false);

    useEffect(() => {
        const interval = setInterval(() => {
            setIsGlitching(true);
            setTimeout(() => setIsGlitching(false), 200);
        }, 3000);

        return () => clearInterval(interval);
    }, []);

    return (
        <span 
            className={`relative inline-block ${className} ${isGlitching ? 'animate-pulse' : ''}`}
            style={{
                textShadow: isGlitching 
                    ? '2px 0 #ff0000, -2px 0 #00ff00, 0 2px #0000ff, 0 -2px #ffff00'
                    : 'none'
            }}
        >
            {text}
        </span>
    );
};

export const ShinyText = ({ text, className = "" }: { text: string; className?: string }) => {
    return (
        <span className={`relative inline-block ${className}`}>
            {text}
            <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-0 hover:opacity-20 transition-opacity duration-500 animate-pulse">
                {text}
            </span>
        </span>
    );
};

export const TypewriterText = ({ text, className = "", speed = 100 }: { text: string; className?: string; speed?: number }) => {
    const [displayText, setDisplayText] = useState('');
    const [currentIndex, setCurrentIndex] = useState(0);

    useEffect(() => {
        if (currentIndex < text.length) {
            const timeout = setTimeout(() => {
                setDisplayText(prev => prev + text[currentIndex]);
                setCurrentIndex(prev => prev + 1);
            }, speed);

            return () => clearTimeout(timeout);
        }
    }, [currentIndex, text, speed]);

    return <span className={className}>{displayText}</span>;
};
