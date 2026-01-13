'use client';

import React from 'react';
import { useAuth } from '@/lib/context/AuthContext';
import StudentDashboard from '@/components/dashboard/StudentDashboard';
import HRDashboard from '@/components/dashboard/HRDashboard';
import CoordinatorDashboard from '@/components/dashboard/CoordinatorDashboard';
import AdminDashboard from '@/components/dashboard/AdminDashboard';

export default function DashboardPage() {
  const { user } = useAuth();

  if (!user) return null;

  switch (user.role) {
    case 'student':
      return <StudentDashboard />;
    case 'hr':
      return <HRDashboard />;
    case 'coordinator':
      return <CoordinatorDashboard />;
    case 'admin':
      return <AdminDashboard />;
    default:
      return <div>Unauthorized</div>;
  }
}
