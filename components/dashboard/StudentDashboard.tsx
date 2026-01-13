'use client';

import React from 'react';
import { Briefcase, CheckCircle, Clock, FileText } from 'lucide-react';

export default function StudentDashboard() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard icon={<Briefcase className="text-blue-600" />} label="Total Jobs" value="124" />
        <StatCard icon={<FileText className="text-green-600" />} label="Applications" value="12" />
        <StatCard icon={<Clock className="text-yellow-600" />} label="Pending" value="5" />
        <StatCard icon={<CheckCircle className="text-purple-600" />} label="Offers" value="2" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h3 className="text-lg font-bold mb-4">Recent Applications</h3>
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg transition">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600 font-bold">G</div>
                  <div>
                    <p className="font-semibold">Software Engineer</p>
                    <p className="text-sm text-gray-500">Google • Applied 2 days ago</p>
                  </div>
                </div>
                <span className="px-3 py-1 text-xs font-medium bg-yellow-100 text-yellow-800 rounded-full">Under Review</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h3 className="text-lg font-bold mb-4">Upcoming Interviews</h3>
          <div className="space-y-4">
            {[1, 2].map((i) => (
              <div key={i} className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg transition">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center text-purple-600 font-bold">M</div>
                  <div>
                    <p className="font-semibold">Frontend Developer</p>
                    <p className="text-sm text-gray-500">Microsoft • Oct 24, 10:00 AM</p>
                  </div>
                </div>
                <button className="text-blue-600 text-sm font-medium hover:underline">Join Link</button>
              </div>
            ))}
          </div>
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
