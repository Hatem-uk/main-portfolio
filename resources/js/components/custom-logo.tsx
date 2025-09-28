import { cn } from '@/lib/utils';
import { getImageUrl, handleImageError } from '../lib/imageUtils';

interface CustomLogoProps {
    className?: string;
    size?: 'sm' | 'md' | 'lg';
    showText?: boolean;
}

export default function CustomLogo({ className, size = 'md', showText = false }: CustomLogoProps) {
    const sizeClasses = {
        sm: 'h-6 w-6',
        md: 'h-8 w-8',
        lg: 'h-12 w-12'
    };

    return (
        <div className={cn('flex items-center space-x-2', className)}>
            <img 
                src={getImageUrl("/logo.jpg")} 
                alt="Custom Logo" 
                className={cn(
                    'rounded-md object-cover',
                    sizeClasses[size]
                )}
                onError={(e) => handleImageError(e)}
            />
            {showText && (
                <span className="text-sm font-semibold text-foreground">
                    Portfolio
                </span>
            )}
        </div>
    );
}
