# Base URL and Route Dependencies

## Current Configuration

The base URL configuration is **partially route-aware** but designed to work consistently across all routes.

## How Base URL Works

### **Environment-Based Configuration**
```env
# .env file
VITE_API_BASE_URL=http://127.0.0.1:8000
```

### **Base URL Resolution Logic**

1. **Development Mode**:
   - Uses `VITE_API_BASE_URL` if set
   - Falls back to `window.location.origin`

2. **Production Mode**:
   - Uses `window.location.origin` (current domain)

3. **SSR/Server-Side**:
   - Falls back to empty string

## Route Context Detection

The system can detect the current route context:

### **Route Detection**
```typescript
// Current route detection logic
const currentPath = window.location.pathname;

if (currentPath.startsWith('/admin')) {
    routeContext = 'admin';        // /admin/dashboard, /admin/testimonials
} else if (currentPath.startsWith('/api')) {
    routeContext = 'api';          // /api/testimonials, /api/projects
} else {
    routeContext = 'public';       // /, /project/slug
}
```

### **Your Route Structure**
```
Public Routes:
├── / (portfolio home)
├── /project/{slug} (project detail)
└── /api/* (public API endpoints)

Admin Routes:
├── /admin/dashboard
├── /admin/testimonials
└── /admin/projects

API Routes:
├── /api/testimonials
├── /api/projects
└── /api/portfolio-data
```

## Base URL Usage by Context

### **For Assets (Images, CSS, JS)**
```typescript
// Always uses the same base URL regardless of route
const imageUrl = getImageUrl("/image1.jpg");
// Result: http://127.0.0.1:8000/image1.jpg (same on all routes)
```

### **For API Calls**
```typescript
// API calls use the same base URL regardless of route
const response = await apiClient.get('/api/testimonials');
// Result: http://127.0.0.1:8000/api/testimonials (same on all routes)
```

## Why Same Base URL for All Routes?

### **Assets (Images, CSS, JS)**
- **Public assets** are served from the same domain
- **Storage files** are accessible via the same storage link
- **No route dependency** needed for asset URLs

### **API Calls**
- **All API endpoints** are on the same domain
- **Laravel handles routing** internally
- **No route dependency** needed for API URLs

## Advanced Usage (Optional)

If you need route-specific base URLs, you can use the contextual functions:

```typescript
import { getContextualBaseURL, getContextualApiBaseURL } from '../lib/imageUtils';

// Force specific context
const adminBaseURL = getContextualBaseURL('admin');
const publicBaseURL = getContextualBaseURL('public');
const apiBaseURL = getContextualApiBaseURL('api');
```

## Current Behavior

### **Development**
```env
VITE_API_BASE_URL=http://127.0.0.1:8000
```
- All routes use: `http://127.0.0.1:8000`

### **Production**
```env
# No VITE_API_BASE_URL set
```
- All routes use: `https://yourdomain.com` (from window.location.origin)

## Benefits

1. **Consistency**: Same base URL across all routes
2. **Simplicity**: No complex route-dependent logic
3. **Reliability**: Works regardless of current route
4. **Performance**: No runtime route detection overhead
5. **Maintainability**: Single configuration point

## Recommendation

The current setup is **optimal** for your Laravel application because:
- All assets are served from the same domain
- All API endpoints are on the same domain
- Laravel handles internal routing
- No need for route-dependent base URLs

---

**Conclusion**: Base URL is **not route-dependent** and works consistently across all routes, which is the correct approach for your Laravel application.
