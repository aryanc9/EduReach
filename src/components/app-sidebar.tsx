
'use client';

import {
  BookOpen,
  Home,
  LayoutDashboard,
  PlaySquare,
  Sparkles,
  GraduationCap,
  Users,
} from 'lucide-react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import {
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from '@/components/ui/sidebar';
import { Separator } from './ui/separator';

const menuItems = [
  {
    href: '/dashboard',
    label: 'Dashboard',
    icon: LayoutDashboard,
  },
  {
    href: '/courses',
    label: 'Courses',
    icon: BookOpen,
  },
  {
    href: '/all-recordings',
    label: 'All Recordings',
    icon: PlaySquare,
  },
  {
    href: '/ai-tools',
    label: 'AI Tools',
    icon: Sparkles,
  },
];

const facultyMenuItems = [
    {
        href: '/faculty/dashboard',
        label: 'Faculty Dashboard',
        icon: Users,
    },
    {
        href: '/faculty/schedule',
        label: 'Schedule Lecture',
        icon: Users,
    }
]

export function AppSidebar() {
  const pathname = usePathname();

  return (
    <Sidebar>
      <SidebarHeader>
        <div className="flex items-center gap-2 p-2">
          <GraduationCap className="h-8 w-8 text-primary" />
          <h1 className="text-2xl font-bold font-headline">EduReach</h1>
        </div>
      </SidebarHeader>
      <Separator />
      <SidebarContent>
        <SidebarMenu>
          {menuItems.map((item) => (
            <SidebarMenuItem key={item.href}>
              <Link href={item.href} passHref>
                <SidebarMenuButton
                  asChild
                  isActive={pathname.startsWith(item.href)}
                  tooltip={item.label}
                >
                  <div>
                    <item.icon />
                    <span>{item.label}</span>
                  </div>
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
        <Separator className='my-4' />
        <p className="px-4 text-sm font-semibold text-muted-foreground mb-2">Faculty Zone</p>
        <SidebarMenu>
          {facultyMenuItems.map((item) => (
            <SidebarMenuItem key={item.href}>
              <Link href={item.href} passHref>
                <SidebarMenuButton
                  asChild
                  isActive={pathname.startsWith(item.href)}
                  tooltip={item.label}
                >
                  <div>
                    <item.icon />
                    <span>{item.label}</span>
                  </div>
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
    </Sidebar>
  );
}
