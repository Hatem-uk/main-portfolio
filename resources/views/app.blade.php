<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">

        {{-- Inline script to detect saved theme preference and apply it immediately --}}
        <script>
            (function() {
                const savedTheme = localStorage.getItem('theme');
                const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
                
                // Apply saved theme or system preference
                if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
                    document.documentElement.classList.add('dark');
                } else {
                    document.documentElement.classList.remove('dark');
                }
            })();
        </script>

        {{-- Console message on page load --}}
        <script>
            console.log('%c🚀 Welcome to My Portfolio!', 'color: #3b82f6; font-size: 20px; font-weight: bold;');
            console.log('%cPage has been reloaded successfully!', 'color: #10b981; font-size: 14px;');
            console.log('%cDeveloped with Laravel & React', 'color: #f59e0b; font-size: 12px;');
            console.log('=====================================');
        </script>

        {{-- Performance monitoring script --}}
        <script>
            // Record start time
            const startTime = performance.now();
            
            // Function to log performance metrics
            function logPerformanceMetrics() {
                const endTime = performance.now();
                const loadTime = endTime - startTime;
                
                // Get navigation timing
                const navigation = performance.getEntriesByType('navigation')[0];
                const loadEventEnd = navigation.loadEventEnd;
                const domContentLoaded = navigation.domContentLoadedEventEnd;
                const firstPaint = performance.getEntriesByType('paint').find(entry => entry.name === 'first-paint');
                const firstContentfulPaint = performance.getEntriesByType('paint').find(entry => entry.name === 'first-contentful-paint');
                
                console.group('%c📊 Performance Metrics', 'color: #8b5cf6; font-size: 16px; font-weight: bold;');
                
                // Total load time
                console.log(`%c⏱️ Total Load Time: ${loadTime.toFixed(2)}ms`, 'color: #ef4444; font-weight: bold;');
                
                // Navigation timing
                if (navigation) {
                    console.log(`%c🌐 DNS Lookup: ${(navigation.domainLookupEnd - navigation.domainLookupStart).toFixed(2)}ms`, 'color: #f97316;');
                    console.log(`%c🔗 TCP Connection: ${(navigation.connectEnd - navigation.connectStart).toFixed(2)}ms`, 'color: #f97316;');
                    console.log(`%c📡 Request/Response: ${(navigation.responseEnd - navigation.requestStart).toFixed(2)}ms`, 'color: #f97316;');
                    console.log(`%c🎨 DOM Processing: ${(navigation.domComplete - navigation.domLoading).toFixed(2)}ms`, 'color: #f97316;');
                }
                
                // Paint timing
                if (firstPaint) {
                    console.log(`%c🎭 First Paint: ${firstPaint.startTime.toFixed(2)}ms`, 'color: #06b6d4;');
                }
                if (firstContentfulPaint) {
                    console.log(`%c🎨 First Contentful Paint: ${firstContentfulPaint.startTime.toFixed(2)}ms`, 'color: #06b6d4;');
                }
                
                // Resource timing
                const resources = performance.getEntriesByType('resource');
                const slowResources = resources.filter(resource => resource.duration > 100);
                
                if (slowResources.length > 0) {
                    console.group('%c🐌 Slow Resources (>100ms)', 'color: #ef4444;');
                    slowResources.forEach(resource => {
                        console.log(`%c${resource.name.split('/').pop()}: ${resource.duration.toFixed(2)}ms`, 'color: #ef4444;');
                    });
                    console.groupEnd();
                }
                
                // Performance grade
                let grade = 'A+';
                let gradeColor = '#10b981';
                if (loadTime > 3000) {
                    grade = 'C';
                    gradeColor = '#ef4444';
                } else if (loadTime > 1500) {
                    grade = 'B';
                    gradeColor = '#f59e0b';
                }
                
                console.log(`%c🏆 Performance Grade: ${grade}`, `color: ${gradeColor}; font-size: 14px; font-weight: bold;`);
                console.groupEnd();
            }
            
            // Log metrics when page is fully loaded
            if (document.readyState === 'complete') {
                setTimeout(logPerformanceMetrics, 100);
            } else {
                window.addEventListener('load', () => {
                    setTimeout(logPerformanceMetrics, 100);
                });
            }
            
            // Also log on DOM content loaded
            document.addEventListener('DOMContentLoaded', () => {
                const domTime = performance.now() - startTime;
                console.log(`%c📄 DOM Ready: ${domTime.toFixed(2)}ms`, 'color: #10b981;');
            });
        </script>

        {{-- Inline style to set the HTML background color based on our theme in app.css --}}
        <style>
            html {
                background-color: oklch(1 0 0);
            }

            html.dark {
                background-color: oklch(0.145 0 0);
            }
        </style>

        <title inertia>{{ config('app.name', 'Portfolio') }}</title>

        <link rel="icon" href="/logo.jpg" sizes="any">
        <link rel="icon" href="/logo.jpg" type="image/jpeg">
        <link rel="apple-touch-icon" href="/logo.jpg">

        <link rel="preconnect" href="https://fonts.bunny.net">
        <link href="https://fonts.bunny.net/css?family=instrument-sans:400,500,600" rel="stylesheet" />

        @viteReactRefresh
        @vite(['resources/js/app.tsx', "resources/js/pages/{$page['component']}.tsx"])
        @inertiaHead
    </head>
    <body class="font-sans antialiased">
        @inertia
    </body>
</html>
