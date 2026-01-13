'use client';

import React from 'react';
import { Shield, Lock, Check, X, Plus, MoreVertical } from 'lucide-react';

const ROLES = [
  { name: 'Student', users: 1240, permissions: ['Apply Jobs', 'View Results', 'Update Profile'] },
  { name: 'HR / Recruiter', users: 85, permissions: ['Post Jobs', 'Manage Applicants', 'Schedule Interviews'] },
  { name: 'Coordinator', users: 12, permissions: ['Verify Jobs', 'Manage Eligibility', 'Generate Reports'] },
  { name: 'Super Admin', users: 3, permissions: ['All Permissions'] },
];

export default function RoleManagementPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Role Management</h1>
          <p className="text-gray-500">Define and manage system access levels</p>
        </div>
        <button className="bg-blue-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-blue-700 transition flex items-center">
          <Plus className="h-4 w-4 mr-2" /> Create New Role
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {ROLES.map((role) => (
          <div key={role.name} className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition group">
            <div className="flex items-start justify-between mb-6">
              <div className="flex items-center space-x-4">
                <div className="p-3 bg-blue-50 rounded-xl text-blue-600">
                  <Shield className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900">{role.name}</h3>
                  <p className="text-sm text-gray-500">{role.users} Users assigned</p>
                </div>
              </div>
              <button className="p-2 hover:bg-gray-100 rounded-lg transition">
                <MoreVertical className="h-5 w-5 text-gray-400" />
              </button>
            </div>

            <div className="space-y-3">
              <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Permissions</p>
              <div className="flex flex-wrap gap-2">
                {role.permissions.map((perm) => (
                  <span key={perm} className="px-3 py-1 bg-gray-50 text-gray-600 text-xs font-medium rounded-lg flex items-center">
                    <Check className="h-3 w-3 mr-1 text-green-500" /> {perm}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-gray-50 flex justify-between items-center">
              <button className="text-sm font-bold text-blue-600 hover:underline">Edit Permissions</button>
              <button className="text-sm font-bold text-gray-400 hover:text-red-500 flex items-center">
                <Lock className="h-3 w-3 mr-1" /> Restricted
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
