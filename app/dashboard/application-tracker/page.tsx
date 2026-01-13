'use client';

import React from 'react';
import { Search, Filter, ExternalLink, Building2, User, Calendar } from 'lucide-react';

const ALL_APPLICATIONS = [
  { id: '1', student: 'John Doe', company: 'Google', role: 'Software Engineer', status: 'Shortlisted', date: 'Oct 15, 2023' },
  { id: '2', student: 'Sarah Smith', company: 'Microsoft', role: 'Frontend Developer', status: 'Interviewing', date: 'Oct 14, 2023' },
  { id: '3', student: 'Mike Johnson', company: 'Amazon', role: 'Data Scientist', status: 'Applied', date: 'Oct 14, 2023' },
  { id: '4', student: 'Emily Brown', company: 'Meta', role: 'Product Designer', status: 'Rejected', date: 'Oct 12, 2023' },
];

export default function ApplicationTrackerPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Global Application Tracker</h1>
          <p className="text-gray-500">Monitor all student applications across the platform</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-4 border-b border-gray-100 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search by student, company or role..."
              className="pl-10 pr-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none w-full"
            />
          </div>
          <div className="flex items-center space-x-2">
            <button className="flex items-center px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 text-sm font-medium">
              <Filter className="h-4 w-4 mr-2" /> Filter
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-gray-50 text-gray-500 text-xs uppercase tracking-wider">
                <th className="px-6 py-4 font-semibold">Student</th>
                <th className="px-6 py-4 font-semibold">Company & Role</th>
                <th className="px-6 py-4 font-semibold">Status</th>
                <th className="px-6 py-4 font-semibold">Applied Date</th>
                <th className="px-6 py-4 font-semibold text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {ALL_APPLICATIONS.map((app) => (
                <tr key={app.id} className="hover:bg-gray-50 transition">
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center text-gray-500">
                        <User className="h-4 w-4" />
                      </div>
                      <span className="font-bold text-gray-900">{app.student}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div>
                      <p className="font-bold text-gray-900 flex items-center">
                        <Building2 className="h-3 w-3 mr-1 text-gray-400" /> {app.company}
                      </p>
                      <p className="text-xs text-gray-500">{app.role}</p>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 text-xs font-bold rounded-full ${
                      app.status === 'Shortlisted' ? 'bg-green-100 text-green-800' : 
                      app.status === 'Rejected' ? 'bg-red-100 text-red-800' : 'bg-blue-100 text-blue-800'
                    }`}>
                      {app.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-500">
                    <div className="flex items-center"><Calendar className="h-3 w-3 mr-1" /> {app.date}</div>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="p-2 hover:bg-blue-50 text-blue-600 rounded-lg transition">
                      <ExternalLink className="h-4 w-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
