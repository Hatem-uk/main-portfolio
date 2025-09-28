# 🚀 Laravel Portfolio - Full-Stack Developer Portfolio

A modern, responsive portfolio website built with Laravel 12, React 19, TypeScript, and Tailwind CSS. Features a dynamic admin dashboard, project showcase, client testimonials, and contact system.

## ✨ Features

### 🎨 **Frontend Portfolio**
- **Modern Design**: Clean, professional layout with dark/light mode toggle
- **Interactive Hero Section**: Animated typing effects with video integration
- **Project Showcase**: Dynamic project gallery with image lightbox
- **Technical Skills**: Animated skill bars and technology showcase
- **Client Testimonials**: Dynamic testimonials with star ratings
- **Contact Form**: Integrated contact system with form validation
- **Responsive Design**: Mobile-first approach with Tailwind CSS

### 🔧 **Admin Dashboard**
- **Project Management**: Create, edit, and manage portfolio projects
- **Testimonial Management**: Add and manage client testimonials
- **Analytics Dashboard**: Overview of projects, testimonials, and contacts
- **File Upload**: Image upload for projects and testimonial logos
- **User Authentication**: Secure admin access with Laravel authentication

### 🛠️ **Technical Features**
- **Inertia.js Integration**: Seamless SPA experience with Laravel backend
- **TypeScript Support**: Full type safety throughout the application
- **Centralized API Management**: Axios configuration with base URL support
- **Image Optimization**: Smart image handling with fallbacks
- **Storage Management**: Laravel storage links for file management
- **CSRF Protection**: Built-in security with Laravel CSRF tokens

## 🏗️ **Tech Stack**

### **Backend**
- **Laravel 12.29.0** - PHP Framework
- **PHP 8.2+** - Server-side language
- **SQLite** - Database (easily configurable for MySQL/PostgreSQL)
- **Inertia.js** - SPA bridge between Laravel and React

### **Frontend**
- **React 19** - UI Framework
- **TypeScript** - Type-safe JavaScript
- **Tailwind CSS 4** - Utility-first CSS framework
- **Vite** - Build tool and development server
- **Axios** - HTTP client for API calls

### **UI Components**
- **Radix UI** - Accessible component primitives
- **Lucide React** - Beautiful icon library
- **Headless UI** - Unstyled, accessible UI components
- **GSAP** - Animation library for smooth transitions

### **Development Tools**
- **ESLint** - Code linting
- **Prettier** - Code formatting
- **TypeScript ESLint** - TypeScript-specific linting
- **Pest** - PHP testing framework

## 📋 **Prerequisites**

Before you begin, ensure you have the following installed:
- **PHP 8.2 or higher**
- **Node.js 18+ (Current: v22.19.0)**
- **npm 10+ (Current: 10.9.3)**
- **Composer** - PHP dependency manager

## 🚀 **Installation**

### 1. **Clone the Repository**
```bash
git clone <repository-url>
cd portfolio-project
```

### 2. **Install PHP Dependencies**
```bash
composer install
```

### 3. **Install Node.js Dependencies**
```bash
npm install
```

### 4. **Environment Configuration**
```bash
cp .env.example .env
php artisan key:generate
```

### 5. **Database Setup**
```bash
# Create SQLite database (default)
touch database/database.sqlite

# Or configure MySQL/PostgreSQL in .env
# DB_CONNECTION=mysql
# DB_HOST=127.0.0.1
# DB_PORT=3306
# DB_DATABASE=portfolio
# DB_USERNAME=root
# DB_PASSWORD=
```

### 6. **Run Database Migrations**
```bash
php artisan migrate
```

### 7. **Create Storage Link**
```bash
php artisan storage:link
```

### 8. **Seed Database (Optional)**
```bash
php artisan db:seed
```

## 🔧 **Configuration**

### **Environment Variables**
```env
# Application
APP_NAME="Your Portfolio"
APP_ENV=local
APP_DEBUG=true
APP_URL=http://localhost:8000

# Database (SQLite by default)
DB_CONNECTION=sqlite

# Frontend API Base URL
VITE_API_BASE_URL=http://localhost:8000
```

### **Base URL Configuration**
The application uses a centralized base URL system for API calls and assets:

```typescript
// Development
VITE_API_BASE_URL=http://localhost:8000

// Production
VITE_API_BASE_URL=https://yourdomain.com
```

## 🏃‍♂️ **Running the Application**

### **Development Mode**
```bash
# Terminal 1: Start Laravel development server
php artisan serve

# Terminal 2: Start Vite development server
npm run dev
```

The application will be available at `http://localhost:8000`

### **Production Build**
```bash
# Build assets for production
npm run build

# Start production server
php artisan serve --env=production
```

## 📁 **Project Structure**

```
├── app/
│   ├── Http/Controllers/
│   │   ├── Dashboard/          # Admin controllers
│   │   └── Portfolio/          # Public controllers
│   ├── Models/                 # Eloquent models
│   └── Http/Resources/         # API resources
├── database/
│   ├── migrations/             # Database migrations
│   ├── seeders/               # Database seeders
│   └── database.sqlite        # SQLite database
├── resources/
│   ├── js/
│   │   ├── components/        # Reusable React components
│   │   ├── lib/              # Utility libraries
│   │   │   ├── axios.ts      # API configuration
│   │   │   └── imageUtils.ts # Image handling utilities
│   │   ├── pages/            # React pages
│   │   │   ├── dashboard/    # Admin pages
│   │   │   └── react-portfolio/ # Portfolio sections
│   │   └── views/            # Blade templates
│   └── css/                  # Stylesheets
├── routes/
│   ├── web.php               # Web routes
│   ├── api.php               # API routes
│   ├── admin.php             # Admin routes
│   └── portfolio.php         # Portfolio routes
├── storage/
│   └── app/public/           # File storage
│       ├── projects/         # Project images
│       └── testimonials/     # Testimonial logos
└── public/
    ├── build/                # Compiled assets
    └── storage -> ../storage/app/public # Storage symlink
```

## 🎯 **Key Features Explained**

### **Centralized API Management**
```typescript
// resources/js/lib/axios.ts
import apiClient from '../lib/axios';

// All API calls use centralized configuration
const response = await apiClient.get('/api/testimonials');
```

### **Smart Image Handling**
```typescript
// resources/js/lib/imageUtils.ts
import { getImageUrl, getStorageUrl } from '../lib/imageUtils';

// Public assets
const publicImage = getImageUrl('/image1.jpg');

// Storage files
const storageImage = getStorageUrl('testimonials/logos/file.jpg');
```

### **Route Organization**
- **Public Routes** (`/`): Portfolio homepage and project details
- **Admin Routes** (`/admin/*`): Dashboard and management interface
- **API Routes** (`/api/*`): RESTful API endpoints

## 🔐 **Authentication**

### **Admin Access**
```bash
# Create admin user
php artisan make:command CreateAdminUser
```

### **Default Admin Credentials** (Development)
- **Email**: admin@example.com
- **Password**: password

## 📊 **Database Schema**

### **Projects Table**
- `id`, `title`, `slug`, `description`
- `technologies` (JSON), `features` (JSON)
- `gallery` (JSON), `link`, `github`
- `status`, `is_featured`

### **Testimonials Table**
- `id`, `client_name`, `content`
- `rating`, `client_logo`
- `created_at`, `updated_at`

### **Contacts Table**
- `id`, `name`, `email`
- `phone`, `subject`, `message`
- `created_at`, `updated_at`

## 🧪 **Testing**

```bash
# Run PHP tests
php artisan test

# Run specific test suite
php artisan test --filter=TestimonialTest
```

## 📦 **Available Scripts**

```bash
# Development
npm run dev          # Start Vite dev server
npm run build        # Build for production
npm run build:ssr    # Build with SSR support

# Code Quality
npm run lint         # Run ESLint
npm run format       # Format code with Prettier
npm run types        # TypeScript type checking
```

## 🚀 **Deployment**

### **Production Checklist**
- [ ] Set `APP_ENV=production`
- [ ] Set `APP_DEBUG=false`
- [ ] Configure production database
- [ ] Set up storage symlink
- [ ] Run `npm run build`
- [ ] Configure web server (Apache/Nginx)
- [ ] Set up SSL certificate

### **Environment Variables for Production**
```env
APP_ENV=production
APP_DEBUG=false
APP_URL=https://yourdomain.com
VITE_API_BASE_URL=https://yourdomain.com

DB_CONNECTION=mysql
DB_HOST=your-db-host
DB_DATABASE=your-db-name
DB_USERNAME=your-db-user
DB_PASSWORD=your-db-password
```

## 🤝 **Contributing**

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 **License**

This project is open-sourced software licensed under the [MIT license](https://opensource.org/licenses/MIT).

## 🙏 **Acknowledgments**

- **Laravel Framework** - The amazing PHP framework
- **React Team** - For the incredible UI library
- **Tailwind CSS** - For the utility-first CSS framework
- **Inertia.js** - For seamless SPA experience
- **Vite** - For the lightning-fast build tool

## 📞 **Support**

If you have any questions or need help with the project:

- **Issues**: Open an issue on GitHub
- **Documentation**: Check the inline code documentation
- **Email**: [Your Email]

---

**Built with ❤️ using Laravel, React, and modern web technologies.**
