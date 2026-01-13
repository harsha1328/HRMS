'use client';

import React from 'react';
import Navbar from '@/components/shared/Navbar';
import Sidebar from '@/components/shared/Sidebar';
import { Bell, CheckCircle, Briefcase, Calendar, Info, MoreVertical } from 'lucide-react';

const NOTIFICATIONS = [
  {
    id: '1',
    title: 'Application Shortlisted',
    message: 'Your application for Software Engineer at Google has been shortlisted.',
    time: '2 hours ago',
    type: 'success',
    icon: <CheckCircle className="h-5 w-5 text-green-600" />
  },
  {
    id: '2',
    title: 'New Job Posting',
    message: 'Microsoft just posted a new Frontend Developer role.',
    time: '5 hours ago',
    type: 'info',
    icon: <Briefcase className="h-5 w-5 text-blue-600" />
  },
  {
    id: '3',
    title: 'Interview Scheduled',
    message: 'Your interview with Amazon is scheduled for tomorrow at 10:00 AM.',
    time: '1 day ago',
    type: 'warning',
    icon: <Calendar className="h-5 w-5 text-orange-600" />
  }
];

export default function NotificationsPage() {
  const [isSidebarOpen, setIsSidebarOpen] = React.useState(false);

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar onMenuClick={() => setIsSidebarOpen(!isSidebarOpen)} />
      <Sidebar isOpen={isSidebarOpen} />
      
      <div className="p-4 sm:ml-64 pt-20">
        <div className="max-w-3xl mx-auto space-y-6">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold text-gray-900">Notifications</h1>
            <button className="text-sm font-bold text-blue-600 hover:underline">Mark all as read</button>
          </div>

          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="divide-y divide-gray-100">
              {NOTIFICATIONS.map((notif) => (
                <div key={notif.id} className="p-6 hover:bg-gray-50 transition flex items-start space-x-4">
                  <div className="mt-1">{notif.icon}</div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <h3 className="font-bold text-gray-900">{notif.title}</h3>
                      <span className="text-xs text-gray-400">{notif.time}</span>
                    </div>
                    <p className="text-gray-600 text-sm mt-1">{notif.message}</p>
                  </div>
                  <button className="p-1 hover:bg-gray-100 rounded-lg transition">
                    <MoreVertical className="h-4 w-4 text-gray-400" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
