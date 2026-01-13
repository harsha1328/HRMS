'use client';

import React from 'react';
import { Users, Briefcase, Calendar, TrendingUp } from 'lucide-react';

export default function HRDashboard() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard icon={<Briefcase className="text-blue-600" />} label="Active Jobs" value="8" />
        <StatCard icon={<Users className="text-green-600" />} label="Total Applicants" value="450" />
        <StatCard icon={<Calendar className="text-yellow-600" />} label="Interviews Today" value="12" />
        <StatCard icon={<TrendingUp className="text-purple-600" />} label="Hired" value="24" />
      </div>

      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
        <h3 className="text-lg font-bold mb-4">Recent Job Postings</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="text-gray-400 text-sm uppercase tracking-wider border-b">
                <th className="pb-3 font-medium">Job Title</th>
                <th className="pb-3 font-medium">Applicants</th>
                <th className="pb-3 font-medium">Status</th>
                <th className="pb-3 font-medium">Posted Date</th>
                <th className="pb-3 font-medium">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {[1, 2, 3].map((i) => (
                <tr key={i} className="hover:bg-gray-50 transition">
                  <td className="py-4 font-medium">Senior Product Designer</td>
                  <td className="py-4">124</td>
                  <td className="py-4">
                    <span className="px-2 py-1 text-xs font-medium bg-green-100 text-green-800 rounded-full">Active</span>
                  </td>
                  <td className="py-4 text-gray-500">Oct 12, 2023</td>
                  <td className="py-4">
                    <button className="text-blue-600 hover:underline text-sm font-medium">View Details</button>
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

function StatCard({ icon, label, value }: { icon: React.ReactNode, label: string, value: string }) {
  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center space-x-4">
      <div className="p-3 bg-gray-50 rounded-lg">{icon}</div>
      <div>
        <p className="text-sm text-gray-500 font-medium">{label}</p>
        <p className="text-2xl font-bold text-gray-900">{value}</p>
      </div>
    </div>
  );
}
