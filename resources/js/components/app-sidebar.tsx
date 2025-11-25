import { NavMain } from '@/components/nav-main';
import { NavUser } from '@/components/nav-user';
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from '@/components/ui/sidebar';
import { type NavItem } from '@/types';
import { Link } from '@inertiajs/react';
import { CircleHelp, DatabaseIcon, Globe, LayoutGrid, List, MessageCircle, MessageCircleQuestion, PenTool, PhoneCall, SettingsIcon, User, Wrench } from 'lucide-react';
import AppLogo from './app-logo';

const mainNavItems: NavItem[] = [
    {
        title: 'Dashboard',
        href: route('dashboard'), 
        icon: LayoutGrid,
    },
    {
        title: 'Web Page',
        href: route('webpage.index'),
        icon: Globe,
    },
    {
        title: 'Owner Info',
        href: route('ownerInfo.index'),
        icon: User,
    },
    {
        title: 'Call Action',
        href: route('callAction.index'),
        icon: PhoneCall,
    },
    {
        title: 'Social Media',
        href: route('social-media.index'),
        icon: MessageCircle,
    },
    {
        title: 'Website Data',
        href: route('website-data.index'),
        icon: DatabaseIcon
    },
    { 
        title: 'Service',
        href: route('service.index'),
        icon: Wrench
    },
    {
        title: 'Service Details',
        href: route('service-detail.index'),
        icon: List
    },
    { 
        title: 'Home FAQ',
        href: route('home-faq.index'),
        icon: CircleHelp
    },
    {
        title: 'Hero Section',
        href: route('heroHome.index'),
        icon: PenTool,
    },
    { title: 'FAQ',
        href: route('faq.index'),
        icon: MessageCircleQuestion,
    },
    {
        title: 'Contact Us',
        href: route('contact.index'),
        icon: MessageCircle,
    },
    { title: 'Settings',
        href: '/settings',
        icon: SettingsIcon
    }

];



export function AppSidebar() {
    return (
        <Sidebar collapsible="icon" variant="inset">
            <SidebarHeader>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton size="lg" asChild>
                            <Link href={route('dashboard')} prefetch>
                                <AppLogo />
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>

            <SidebarContent>
                <NavMain items={mainNavItems} />
            </SidebarContent>

            <SidebarFooter>
                <NavUser />
            </SidebarFooter>
        </Sidebar>
    );
}
