import axios from 'axios';

// Get base URL from environment variable or fallback to window.location.origin
const getBaseURL = (): string => {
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
 * Get contextual base URL for API calls
 * @param forceContext - Force a specific context ('public', 'admin', 'api')
 * @returns Base URL appropriate for the current context
 */
export const getContextualApiBaseURL = (forceContext?: 'public' | 'admin' | 'api'): string => {
    const baseURL = getBaseURL();
    
    if (!baseURL || typeof window === 'undefined') {
        return baseURL;
    }
    
    // Determine current route context
    const currentPath = window.location.pathname;
    let routeContext = forceContext;
    
    if (!routeContext) {
        if (currentPath.startsWith('/admin')) {
            routeContext = 'admin';
        } else if (currentPath.startsWith('/api')) {
            routeContext = 'api';
        } else {
            routeContext = 'public';
        }
    }
    
    // For API calls, we typically want the same base URL regardless of context
    // since all API routes are relative to the same domain
    return baseURL;
};

// Create axios instance with base configuration
const apiClient = axios.create({
    baseURL: getBaseURL(),
    timeout: 30000, // 30 seconds timeout
    headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
    },
});

// Add CSRF token to requests if available
if (typeof document !== 'undefined') {
    const token = document.querySelector('meta[name="csrf-token"]')?.getAttribute('content');
    if (token) {
        apiClient.defaults.headers.common['X-CSRF-TOKEN'] = token;
    }
}

// Request interceptor
apiClient.interceptors.request.use(
    (config) => {
        // Log request in development
        if (import.meta.env.DEV) {
            console.log(`🚀 API Request: ${config.method?.toUpperCase()} ${config.url}`);
        }
        return config;
    },
    (error) => {
        console.error('❌ Request Error:', error);
        return Promise.reject(error);
    }
);

// Response interceptor
apiClient.interceptors.response.use(
    (response) => {
        // Log response in development
        if (import.meta.env.DEV) {
            console.log(`✅ API Response: ${response.config.method?.toUpperCase()} ${response.config.url}`, response.data);
        }
        return response;
    },
    (error) => {
        // Log error in development
        if (import.meta.env.DEV) {
            console.error(`❌ API Error: ${error.config?.method?.toUpperCase()} ${error.config?.url}`, error.response?.data);
        }
        
        // Handle common error cases
        if (error.response?.status === 401) {
            // Unauthorized - could redirect to login
            console.warn('⚠️ Unauthorized request');
        } else if (error.response?.status === 403) {
            // Forbidden
            console.warn('⚠️ Forbidden request');
        } else if (error.response?.status >= 500) {
            // Server error
            console.error('🚨 Server error:', error.response?.data);
        }
        
        return Promise.reject(error);
    }
);

export default apiClient;

// Export the original axios for cases where you need it
export { axios };
