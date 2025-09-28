# Axios Base URL Configuration

This document explains how to configure and use the centralized axios configuration with base URL support in the React portfolio application.

## Overview

The application now uses a centralized axios configuration located at `resources/js/lib/axios.ts`. This provides:

- Centralized base URL configuration
- Environment variable support
- CSRF token handling
- Request/response interceptors
- Error handling
- Development logging

## Configuration

### Environment Variables

The axios configuration supports the `VITE_API_BASE_URL` environment variable:

```env
# .env file
VITE_API_BASE_URL=http://localhost:8000
```

### Base URL Resolution

The base URL is resolved in the following order:

1. **Development with VITE_API_BASE_URL**: Uses the environment variable if set
2. **Fallback**: Uses `window.location.origin` (current domain)
3. **SSR Fallback**: Empty string for server-side rendering

### Usage

Instead of importing axios directly, import the configured apiClient:

```typescript
// ❌ Old way
import axios from 'axios';

// ✅ New way
import apiClient from '../lib/axios';
```

Then use apiClient for all API calls:

```typescript
// GET request
const response = await apiClient.get('/api/testimonials');

// POST request
const response = await apiClient.post('/api/testimonials', data);

// With headers
const response = await apiClient.post('/api/testimonials', formData, {
    headers: {
        'Content-Type': 'multipart/form-data',
    },
});
```

## Features

### Automatic CSRF Token

The configuration automatically adds CSRF tokens from the meta tag:

```html
<meta name="csrf-token" content="{{ csrf_token() }}">
```

### Request/Response Interceptors

- **Request Logging**: Logs all API requests in development mode
- **Response Logging**: Logs all API responses in development mode
- **Error Handling**: Handles common HTTP errors (401, 403, 5xx)

### Timeout Configuration

Default timeout is set to 30 seconds for all requests.

## Updated Files

The following files have been updated to use the new configuration:

1. `resources/js/pages/portfolio.tsx`
2. `resources/js/components/TestimonialForm.tsx`
3. `resources/js/pages/dashboard/testimonials/Create.tsx`

## Environment Setup

### Development

For development, you can set the base URL in your `.env` file:

```env
VITE_API_BASE_URL=http://localhost:8000
```

### Production

For production, set the appropriate production URL:

```env
VITE_API_BASE_URL=https://your-production-domain.com
```

### No Environment Variable

If no `VITE_API_BASE_URL` is set, the system will automatically use `window.location.origin`, which works for most cases where the frontend and backend are served from the same domain.

## Image URL Handling

The application now includes centralized image URL handling with base URL support:

### Image Utilities (`resources/js/lib/imageUtils.ts`)

```typescript
import { getImageUrl, getStorageUrl, getImageWithFallback, handleImageError, FALLBACK_IMAGES } from '../lib/imageUtils';

// Get complete image URL with base URL for public assets
const imageUrl = getImageUrl('/image1.jpg');

// Get storage URL for Laravel storage files (testimonials, uploads, etc.)
const storageUrl = getStorageUrl('testimonials/logos/abc123.jpg');

// Get image with fallback (automatically handles storage vs public assets)
const imageWithFallback = getImageWithFallback(project.image);

// Handle image load errors
<img src={imageUrl} onError={(e) => handleImageError(e)} />

// Use predefined fallback images
const logoUrl = FALLBACK_IMAGES.LOGO;
const testimonialLogoUrl = FALLBACK_IMAGES.TESTIMONIAL_LOGO;
```

### Features

- **Base URL Integration**: Images use the same base URL configuration as API calls
- **Laravel Storage Support**: Automatic handling of Laravel storage URLs (`/storage/` paths)
- **Fallback Handling**: Automatic fallback to default images when loading fails
- **Error Recovery**: Graceful handling of broken image links
- **Environment Support**: Works with `VITE_API_BASE_URL` environment variable
- **Smart Path Detection**: Automatically detects storage vs public asset paths

### Updated Components

All image paths in the following components now use the centralized image utilities:

1. `HeroSection.tsx` - Hero images
2. `ProjectsSection.tsx` - Project gallery images
3. `ProjectDetail.tsx` - Project screenshots
4. `custom-logo.tsx` - Logo images
5. `portfolio.tsx` - Lightbox fallback images
6. `ReviewsScroll.tsx` - Testimonial logos (storage URLs)
7. `Dashboard.tsx` - Testimonial logos in dashboard
8. `testimonials/Index.tsx` - Testimonial logos in admin panel

## Benefits

1. **Centralized Configuration**: All axios settings and image URLs in one place
2. **Environment Flexibility**: Easy switching between development and production URLs
3. **Automatic CSRF**: No need to manually add CSRF tokens
4. **Better Error Handling**: Centralized error handling and logging
5. **Development Experience**: Request/response logging in development mode
6. **Type Safety**: Full TypeScript support
7. **Image Reliability**: Consistent image loading with fallbacks
8. **Base URL Consistency**: Images and API calls use the same base URL configuration

## Migration Notes

- All existing axios imports have been replaced with apiClient imports
- The old axios configuration code has been removed from individual files
- CSRF token handling is now automatic
- All API calls now go through the centralized configuration
- All image paths now use the centralized image utilities
- Fallback images are handled automatically with base URL support
- Image error handling is now centralized and consistent

## Troubleshooting

### Base URL Not Working

1. Check that `VITE_API_BASE_URL` is set correctly in your `.env` file
2. Restart your development server after changing environment variables
3. Check the browser console for any configuration errors

### CSRF Token Issues

1. Ensure the CSRF meta tag is present in your HTML head
2. Check that the token is being set correctly in the axios headers

### CORS Issues

If you're using a different domain for your API, ensure CORS is properly configured on your Laravel backend.
