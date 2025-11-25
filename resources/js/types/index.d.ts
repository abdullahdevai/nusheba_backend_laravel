import { InertiaLinkProps } from '@inertiajs/react';
import { LucideIcon } from 'lucide-react';

/**
 * Global route helper function from ziggy-js
 * Used to generate URLs for named routes
 * 
 * @example
 * route('posts.show', { id: 1 }) // => /posts/1
 * route('posts.show', 1) // => /posts/1
 * route('posts.create') // => /posts/create
 */
declare global {
    function route(
        name: string,
        params?: Record<string, any> | string | number,
        absolute?: boolean,
    ): string;
    
    interface Window {
        route: typeof route;
    }
}

export interface Auth {
    user: User;
}

export interface BreadcrumbItem {
    title: string;
    href: string;
}

export interface NavGroup {
    title: string;
    items: NavItem[];
}

export interface NavItem {
    title: string;
    href: NonNullable<InertiaLinkProps['href']>;
    icon?: LucideIcon | null;
    isActive?: boolean;
}

export interface SharedData {
    name: string;
    quote: { message: string; author: string };
    auth: Auth;
    sidebarOpen: boolean;
    [key: string]: unknown;
}

export interface User {
    id: number;
    name: string;
    email: string;
    avatar?: string;
    email_verified_at: string | null;
    two_factor_enabled?: boolean;
    created_at: string;
    updated_at: string;
    [key: string]: unknown; // This allows for additional properties...
}
