# Storage Path Pattern Handling

## Updated ImageUtils.ts

The `getStorageUrl()` function now handles multiple path patterns:

### 1. **Base URL + Storage/App/Public Pattern**
```typescript
// Input: "http://127.0.0.1:8000/storage/app/public/testimonials/logos/file.jpg"
// Output: "http://127.0.0.1:8000/storage/testimonials/logos/file.jpg"

// Input: "http://127.0.0.1:8000/storage/app/public/projects/gallery/file.png"
// Output: "http://127.0.0.1:8000/storage/projects/gallery/file.png"
```

### 2. **Projects Gallery Pattern**
```typescript
// Input: "projects.gallery/futureapp/image.png"
// Output: "http://127.0.0.1:8000/storage/projects/gallery/futureapp/image.png"

// Input: "projects/gallery/parking/logo.jpg"
// Output: "http://127.0.0.1:8000/storage/projects/gallery/parking/logo.jpg"
```

### 3. **Testimonials Client Logo Pattern**
```typescript
// Input: "testimonials.client_logo/abc123.jpg"
// Output: "http://127.0.0.1:8000/storage/testimonials/logos/abc123.jpg"

// Input: "testimonials/logos/xyz789.png"
// Output: "http://127.0.0.1:8000/storage/testimonials/logos/xyz789.png"
```

### 4. **Direct Storage Paths**
```typescript
// Input: "testimonials/logos/file.jpg"
// Output: "http://127.0.0.1:8000/storage/testimonials/logos/file.jpg"

// Input: "/storage/testimonials/logos/file.jpg"
// Output: "http://127.0.0.1:8000/storage/testimonials/logos/file.jpg"
```

### 5. **Complete URLs**
```typescript
// Input: "https://example.com/storage/file.jpg"
// Output: "https://example.com/storage/file.jpg" (unchanged)
```

## Usage Examples

```typescript
import { getStorageUrl, getImageWithFallback } from '../lib/imageUtils';

// Handle different path patterns
const projectImage = getStorageUrl('projects.gallery/futureapp/mockup.png');
const testimonialLogo = getStorageUrl('testimonials.client_logo/abc123.jpg');
const directPath = getStorageUrl('testimonials/logos/file.jpg');
const fullUrl = getStorageUrl('http://127.0.0.1:8000/storage/app/public/projects/gallery/image.png');

// With fallback handling
const imageWithFallback = getImageWithFallback(project.image);
const logoWithFallback = getImageWithFallback(testimonial.client_logo);
```

## Pattern Matching Logic

The function processes paths in this order:

1. **Complete URLs** (http/https) → Return as-is
2. **Direct storage paths** (/storage/) → Add base URL
3. **Base URL + storage/app/public** → Convert to /storage/
4. **Projects gallery patterns** → Map to projects/gallery/
5. **Testimonials logo patterns** → Map to testimonials/logos/
6. **Default relative paths** → Add /storage/ prefix

## Environment Configuration

Works with your base URL setting:
```env
VITE_API_BASE_URL=http://127.0.0.1:8000
```

All generated URLs will use this base URL for consistency.
