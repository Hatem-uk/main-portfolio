import { useState, useEffect } from 'react';

// Enhanced Sound Effects Hook with immediate initialization
export const useSound = () => {
    const [audioContext, setAudioContext] = useState<AudioContext | null>(null);
    const [isInitialized, setIsInitialized] = useState(false);

    // Initialize audio context immediately
    useEffect(() => {
        if (typeof window !== 'undefined' && window.AudioContext) {
            try {
                const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
                setAudioContext(ctx);
                setIsInitialized(true);
            } catch (error) {
                console.log('Audio context initialization failed:', error);
            }
        }
    }, []);

    const playClickSound = () => {
        if (!audioContext) return;
        
        // Resume context if suspended
        if (audioContext.state === 'suspended') {
            audioContext.resume().then(() => {
                playSound(800, 400, 0.1);
            });
        } else {
            playSound(800, 400, 0.1);
        }
    };

    const playHoverSound = () => {
        if (!audioContext) return;
        
        if (audioContext.state === 'suspended') {
            audioContext.resume().then(() => {
                playSound(600, 800, 0.05);
            });
        } else {
            playSound(600, 800, 0.05);
        }
    };

    const playSuccessSound = () => {
        if (!audioContext) return;
        
        if (audioContext.state === 'suspended') {
            audioContext.resume().then(() => {
                playChord();
            });
        } else {
            playChord();
        }
    };

    const playSound = (startFreq: number, endFreq: number, duration: number) => {
        if (!audioContext) return;
        
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        oscillator.frequency.setValueAtTime(startFreq, audioContext.currentTime);
        oscillator.frequency.exponentialRampToValueAtTime(endFreq, audioContext.currentTime + duration);
        
        gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + duration);
        
        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + duration);
    };

    const playChord = () => {
        if (!audioContext) return;
        
        // Create a pleasant success chord
        [523.25, 659.25, 783.99].forEach((freq, i) => {
            const oscillator = audioContext.createOscillator();
            const gainNode = audioContext.createGain();
            
            oscillator.connect(gainNode);
            gainNode.connect(audioContext.destination);
            
            oscillator.frequency.setValueAtTime(freq, audioContext.currentTime + i * 0.1);
            
            gainNode.gain.setValueAtTime(0.1, audioContext.currentTime + i * 0.1);
            gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + i * 0.1 + 0.3);
            
            oscillator.start(audioContext.currentTime + i * 0.1);
            oscillator.stop(audioContext.currentTime + i * 0.1 + 0.3);
        });
    };

    return { playClickSound, playHoverSound, playSuccessSound };
};
