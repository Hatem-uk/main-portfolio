import React, { useState } from 'react';
import { Head, Link } from '@inertiajs/react';
import { 
    LayoutDashboard, 
    FolderOpen, 
    MessageSquare, 
    Menu, 
    X, 
    Settings, 
    LogOut,
    Plus,
    Eye,
    Edit,
    Trash2,
    Search,
    Filter,
    MoreVertical
} from 'lucide-react';

interface DashboardLayoutProps {
    children: React.ReactNode;
    title?: string;
    user?: {
        name: string;
        email: string;
    };
}

export default function DashboardLayout({ children, title, user }: DashboardLayoutProps) {
    const [sidebarOpen, setSidebarOpen] = useState(false);

    const navigation = [
        {
            name: 'Dashboard',
            href: '/dashboard',
            icon: LayoutDashboard,
            current: false
        },
        {
            name: 'Projects',
            href: '/dashboard/projects',
            icon: FolderOpen,
            current: false,
            children: [
                { name: 'All Projects', href: '/dashboard/projects' },
                { name: 'Add Project', href: '/dashboard/projects/create' },
                { name: 'Featured Projects', href: '/dashboard/projects/featured' }
            ]
        },
        {
            name: 'Testimonials',
            href: '/dashboard/testimonials',
            icon: MessageSquare,
            current: false,
            children: [
                { name: 'All Testimonials', href: '/dashboard/testimonials' },
                { name: 'Add Testimonial', href: '/dashboard/testimonials/create' },
                { name: 'Pending Reviews', href: '/dashboard/testimonials/pending' }
            ]
        },
        {
            name: 'Settings',
            href: '/dashboard/settings',
            icon: Settings,
            current: false
        }
    ];

    return (
        <>
            <Head title={title || 'Dashboard'} />
            
            <div className="min-h-screen bg-gray-50">
                {/* Mobile sidebar */}
                <div className={`fixed inset-0 z-50 lg:hidden ${sidebarOpen ? 'block' : 'hidden'}`}>
                    <div className="fixed inset-0 bg-gray-600 bg-opacity-75" onClick={() => setSidebarOpen(false)} />
                    <div className="relative flex w-full max-w-xs flex-1 flex-col bg-white">
                        <div className="absolute top-0 right-0 -mr-12 pt-2">
                            <button
                                type="button"
                                className="ml-1 flex h-10 w-10 items-center justify-center rounded-full focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white"
                                onClick={() => setSidebarOpen(false)}
                            >
                                <X className="h-6 w-6 text-white" />
                            </button>
                        </div>
                        <div className="flex h-0 flex-1 flex-col overflow-y-auto pt-5 pb-4">
                            <div className="flex flex-shrink-0 items-center px-4">
                                <h1 className="text-xl font-bold text-gray-900">Portfolio Admin</h1>
                            </div>
                            <nav className="mt-5 flex-1 space-y-1 px-2">
                                {navigation.map((item) => (
                                    <div key={item.name}>
                                        <Link
                                            href={item.href}
                                            className="group flex items-center px-2 py-2 text-sm font-medium rounded-md text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                                        >
                                            <item.icon className="mr-3 h-5 w-5 flex-shrink-0" />
                                            {item.name}
                                        </Link>
                                        {item.children && (
                                            <div className="ml-8 space-y-1">
                                                {item.children.map((child) => (
                                                    <Link
                                                        key={child.name}
                                                        href={child.href}
                                                        className="group flex items-center px-2 py-2 text-sm font-medium rounded-md text-gray-500 hover:bg-gray-50 hover:text-gray-900"
                                                    >
                                                        {child.name}
                                                    </Link>
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                ))}
                            </nav>
                        </div>
                    </div>
                </div>

                {/* Desktop sidebar */}
                <div className="hidden lg:fixed lg:inset-y-0 lg:flex lg:w-64 lg:flex-col">
                    <div className="flex min-h-0 flex-1 flex-col bg-white shadow-lg">
                        <div className="flex flex-1 flex-col overflow-y-auto pt-5 pb-4">
                            <div className="flex flex-shrink-0 items-center px-4">
                                <h1 className="text-xl font-bold text-gray-900">Portfolio Admin</h1>
                            </div>
                            <nav className="mt-5 flex-1 space-y-1 px-2">
                                {navigation.map((item) => (
                                    <div key={item.name}>
                                        <Link
                                            href={item.href}
                                            className="group flex items-center px-2 py-2 text-sm font-medium rounded-md text-gray-600 hover:bg-gray-50 hover:text-gray-900 transition-colors duration-200"
                                        >
                                            <item.icon className="mr-3 h-5 w-5 flex-shrink-0" />
                                            {item.name}
                                        </Link>
                                        {item.children && (
                                            <div className="ml-8 space-y-1">
                                                {item.children.map((child) => (
                                                    <Link
                                                        key={child.name}
                                                        href={child.href}
                                                        className="group flex items-center px-2 py-2 text-sm font-medium rounded-md text-gray-500 hover:bg-gray-50 hover:text-gray-900 transition-colors duration-200"
                                                    >
                                                        {child.name}
                                                    </Link>
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                ))}
                            </nav>
                        </div>
                        <div className="flex flex-shrink-0 border-t border-gray-200 p-4">
                            <div className="group block w-full flex-shrink-0">
                                <div className="flex items-center">
                                    <div className="ml-3">
                                        <p className="text-sm font-medium text-gray-700 group-hover:text-gray-900">
                                            {user?.name || 'Admin User'}
                                        </p>
                                        <p className="text-xs font-medium text-gray-500 group-hover:text-gray-700">
                                            {user?.email || 'admin@example.com'}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Main content */}
                <div className="lg:pl-64 flex flex-col flex-1">
                    {/* Top bar */}
                    <div className="sticky top-0 z-10 flex h-16 flex-shrink-0 bg-white shadow">
                        <button
                            type="button"
                            className="border-r border-gray-200 px-4 text-gray-500 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-indigo-500 lg:hidden"
                            onClick={() => setSidebarOpen(true)}
                        >
                            <Menu className="h-6 w-6" />
                        </button>
                        <div className="flex flex-1 justify-between px-4">
                            <div className="flex flex-1">
                                <div className="flex w-full flex-col items-center justify-center">
                                    <h1 className="text-lg font-semibold text-gray-900">{title || 'Dashboard'}</h1>
                                </div>
                            </div>
                            <div className="ml-4 flex items-center md:ml-6">
                                <div className="relative ml-3">
                                    <div className="flex items-center space-x-4">
                                        <span className="text-sm text-gray-700">
                                            Welcome back, {user?.name || 'Admin'}!
                                        </span>
                                        <Link
                                            href="/logout"
                                            method="post"
                                            className="flex items-center text-sm text-gray-500 hover:text-gray-700 transition-colors duration-200"
                                        >
                                            <LogOut className="h-4 w-4 mr-1" />
                                            Logout
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Page content */}
                    <main className="flex-1">
                        <div className="py-6">
                            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                                {children}
                            </div>
                        </div>
                    </main>
                </div>
            </div>
        </>
    );
}
