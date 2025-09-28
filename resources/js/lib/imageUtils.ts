/**
 * Utility functions for handling image URLs with base URL support
 */

// Get the base URL for assets

/**
 * Get the base URL for assets
 * This uses the same logic as axios configuration
 */
const getAssetBaseURL = (): string => {
    // In development, use the VITE_API_BASE_URL if set, otherwise use window.location.origin
    if (import.meta.env.DEV && import.meta.env.VITE_API_BASE_URL) {
        return import.meta.env.VITE_API_BASE_URL;
    }
    
    // In production or when no env var is set, use window.location.origin
    if (typeof window !== 'undefined') {
        return window.location.origin;
    }
    
    // Fallback for SSR
    return '';
};

/**
 * Get base URL that adapts to the current route context
 * @param forceRoute - Force a specific route context ('public', 'admin', 'api')
 * @returns Base URL appropriate for the current context
 */
export const getContextualBaseURL = (forceRoute?: 'public' | 'admin' | 'api'): string => {
    const baseURL = getAssetBaseURL();
    
    if (!baseURL || typeof window === 'undefined') {
        return baseURL;
    }
    
    // Determine current route context
    const currentPath = window.location.pathname;
    let routeContext = forceRoute;
    
    if (!routeContext) {
        if (currentPath.startsWith('/admin')) {
            routeContext = 'admin';
        } else if (currentPath.startsWith('/api')) {
            routeContext = 'api';
        } else {
            routeContext = 'public';
        }
    }
    
    // For assets (images, etc.), we typically want the public base URL
    // regardless of admin/API context, since assets are served from public directory
    return baseURL;
};

/**
 * Creates a complete image URL by combining the base URL with the image path
 * @param imagePath - The image path (e.g., '/image1.jpg', '/portfolio.png', 'storage/testimonials/logo.jpg')
 * @returns Complete URL for the image
 */
export const getImageUrl = (imagePath: string): string => {
    // If the imagePath is already a complete URL, return it as is
    if (imagePath.startsWith('http://') || imagePath.startsWith('https://')) {
        return imagePath;
    }
    
    // Handle storage paths - Laravel storage files should be accessed via /storage/ URL
    if (imagePath.startsWith('storage/')) {
        const baseURL = getAssetBaseURL();
        return `${baseURL}/${imagePath}`;
    }
    
    // Handle Laravel storage paths that don't have the storage/ prefix
    if (imagePath.includes('/storage/') || imagePath.startsWith('app/')) {
        const baseURL = getAssetBaseURL();
        // Convert Laravel storage path to web-accessible URL
        const webPath = imagePath.replace(/^.*\/storage\//, '/storage/').replace(/^app\//, '/storage/');
        return `${baseURL}${webPath}`;
    }
    
    // Handle regular public assets (images in public directory)
    const normalizedPath = imagePath.startsWith('/') ? imagePath : `/${imagePath}`;
    const baseURL = getAssetBaseURL();
    return `${baseURL}${normalizedPath}`;
};

/**
 * Creates a complete asset URL for any public asset
 * @param assetPath - The asset path (e.g., '/css/style.css', '/js/app.js')
 * @returns Complete URL for the asset
 */
export const getAssetUrl = (assetPath: string): string => {
    return getImageUrl(assetPath);
};

/**
 * Helper function specifically for Laravel storage URLs
 * @param storagePath - The storage path (e.g., 'testimonials/logos/abc123.jpg' or full URL)
 * @returns Complete URL for the storage file
 */
export const getStorageUrl = (storagePath: string): string => {
    // If it's already a complete URL, return as is
    if (storagePath.startsWith('http://') || storagePath.startsWith('https://')) {
        return storagePath;
    }
    
    // If it already starts with /storage/, just add base URL
    if (storagePath.startsWith('/storage/')) {
        const baseURL = getAssetBaseURL();
        return `${baseURL}${storagePath}`;
    }
    
    // Handle base_url/storage/app/public pattern
    const baseURL = getAssetBaseURL();
    
    // If path starts with base_url/storage/app/public, extract the relative path
    if (storagePath.startsWith(`${baseURL}/storage/app/public/`)) {
        const relativePath = storagePath.replace(`${baseURL}/storage/app/public/`, '');
        return `${baseURL}/storage/${relativePath}`;
    }
    
    // If path starts with /storage/app/public/, extract the relative path
    if (storagePath.startsWith('/storage/app/public/')) {
        const relativePath = storagePath.replace('/storage/app/public/', '');
        return `${baseURL}/storage/${relativePath}`;
    }
    
    // Handle specific patterns for projects and testimonials
    if (storagePath.includes('projects.gallery') || storagePath.includes('projects/gallery')) {
        // Handle project gallery paths
        let cleanPath = storagePath.replace(/.*projects\.gallery/, 'projects/gallery');
        cleanPath = cleanPath.replace(/.*projects\/gallery/, 'projects/gallery');
        cleanPath = cleanPath.replace(/^\/+/, '');
        return `${baseURL}/storage/${cleanPath}`;
    }
    
    if (storagePath.includes('testimonials.client_logo') || storagePath.includes('testimonials/logos')) {
        // Handle testimonial logo paths
        let cleanPath = storagePath.replace(/.*testimonials\.client_logo/, 'testimonials/logos');
        cleanPath = cleanPath.replace(/.*testimonials\/logos/, 'testimonials/logos');
        cleanPath = cleanPath.replace(/^\/+/, '');
        return `${baseURL}/storage/${cleanPath}`;
    }
    
    // Default: Remove any leading slashes or storage/ prefix for relative paths
    const cleanPath = storagePath.replace(/^\/+/, '').replace(/^storage\//, '');
    return `${baseURL}/storage/${cleanPath}`;
};

/**
 * Default fallback images with base URL
 */
export const FALLBACK_IMAGES = {
    PORTFOLIO: getImageUrl('/portfolio.png'),
    LOGO: getImageUrl('/logo.jpg'),
    IMAGE1: getImageUrl('/image1.jpg'),
    IMAGE2: getImageUrl('/image2.jpg'),
    IMAGE3: getImageUrl('/image3.jpg'),
    TESTIMONIAL_LOGO: getImageUrl('/portfolio.png'), // Fallback for testimonial logos
} as const;

/**
 * Helper function to get a fallback image with error handling
 * @param imagePath - The primary image path
 * @param fallback - The fallback image path (defaults to portfolio.png)
 * @returns Complete URL for the image or fallback
 */
export const getImageWithFallback = (imagePath: string | null | undefined, fallback: string = '/portfolio.png'): string => {
    if (!imagePath) {
        return getImageUrl(fallback);
    }
    
    // Handle storage paths specifically (testimonials, projects, uploads)
    if (imagePath.includes('storage/') || 
        imagePath.includes('testimonials/') || 
        imagePath.includes('projects/') ||
        imagePath.includes('gallery/') ||
        imagePath.includes('logos/') ||
        imagePath.includes('projects.gallery') ||
        imagePath.includes('testimonials.client_logo')) {
        return getStorageUrl(imagePath);
    }
    
    return getImageUrl(imagePath);
};

/**
 * Helper function for handling image load errors
 * Sets the src to a fallback image
 * @param event - The error event from img onError
 * @param fallback - The fallback image path (defaults to portfolio.png)
 */
export const handleImageError = (event: React.SyntheticEvent<HTMLImageElement, Event>, fallback: string = '/portfolio.png'): void => {
    const img = event.currentTarget;
    
    // Log the error for debugging
    if (import.meta.env.DEV) {
        console.warn('🖼️ Image failed to load:', img.src);
    }
    
    // If this is a testimonial logo that failed, use testimonial-specific fallback
    if (img.src.includes('testimonials') || img.src.includes('storage/')) {
        img.src = FALLBACK_IMAGES.TESTIMONIAL_LOGO;
        img.alt = 'Default Logo';
    } else {
        img.src = getImageUrl(fallback);
    }
    
    // Add a class to indicate this is a fallback image
    img.classList.add('fallback-image');
};
