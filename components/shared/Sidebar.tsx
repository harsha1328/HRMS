'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/lib/context/AuthContext';
import { 
  LayoutDashboard, 
  Briefcase, 
  UserCircle, 
  FileText, 
  Users, 
  Settings, 
  ClipboardList,
  History,
  Calendar,
  ShieldCheck,
  BarChart3,
  Trophy,
  Shield
} from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export default function Sidebar({ isOpen }: { isOpen: boolean }) {
  const { user } = useAuth();
  const pathname = usePathname();

  if (!user) return null;

  const menuItems = {
    student: [
      { name: 'Dashboard', icon: LayoutDashboard, href: '/dashboard' },
      { name: 'Jobs', icon: Briefcase, href: '/jobs' },
      { name: 'My Applications', icon: ClipboardList, href: '/applications' },
      { name: 'Placement History', icon: History, href: '/history' },
      { name: 'Profile', icon: UserCircle, href: '/profile' },
    ],
    hr: [
      { name: 'Dashboard', icon: LayoutDashboard, href: '/dashboard' },
      { name: 'Post Job', icon: Briefcase, href: '/dashboard/post-job' },
      { name: 'Manage Jobs', icon: ClipboardList, href: '/dashboard/manage-jobs' },
      { name: 'Interviews', icon: Calendar, href: '/dashboard/interviews' },
      { name: 'Selection Results', icon: Trophy, href: '/dashboard/selection-results' },
      { name: 'Company Profile', icon: UserCircle, href: '/dashboard/company-profile' },
    ],
    coordinator: [
      { name: 'Dashboard', icon: LayoutDashboard, href: '/dashboard' },
      { name: 'Verify Jobs', icon: ShieldCheck, href: '/dashboard/verify-jobs' },
      { name: 'Eligibility Manager', icon: Settings, href: '/dashboard/eligibility' },
      { name: 'Student Assignment', icon: Users, href: '/dashboard/assignments' },
      { name: 'Application Tracker', icon: ClipboardList, href: '/dashboard/application-tracker' },
      { name: 'Reports', icon: BarChart3, href: '/dashboard/reports' },
    ],
    admin: [
      { name: 'Dashboard', icon: LayoutDashboard, href: '/dashboard' },
      { name: 'User Management', icon: Users, href: '/dashboard/users' },
      { name: 'Role Management', icon: Shield, href: '/dashboard/roles' },
      { name: 'System Settings', icon: Settings, href: '/dashboard/settings' },
      { name: 'Audit Logs', icon: FileText, href: '/dashboard/logs' },
      { name: 'System Reports', icon: BarChart3, href: '/dashboard/admin-reports' },
    ],
  };

  const currentMenu = menuItems[user.role as keyof typeof menuItems] || [];

  return (
    <aside
      className={cn(
        "fixed top-0 left-0 z-40 w-64 h-screen pt-20 transition-transform bg-white border-r border-gray-200 sm:translate-x-0 dark:bg-gray-800 dark:border-gray-700",
        !isOpen && "-translate-x-full"
      )}
    >
      <div className="h-full px-3 pb-4 overflow-y-auto bg-white dark:bg-gray-800">
        <ul className="space-y-2 font-medium">
          {currentMenu.map((item) => (
            <li key={item.name}>
              <Link
                href={item.href}
                className={cn(
                  "flex items-center p-2 text-gray-900 rounded-lg dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700 group",
                  pathname === item.href && "bg-blue-50 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400"
                )}
              >
                <item.icon className={cn(
                  "w-5 h-5 text-gray-500 transition duration-75 dark:text-gray-400 group-hover:text-gray-900 dark:group-hover:text-white",
                  pathname === item.href && "text-blue-600 dark:text-blue-400"
                )} />
                <span className="ms-3">{item.name}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
}
