'use client';

import React from 'react';
import { Activity, Users, Server, ShieldAlert, Download, TrendingUp } from 'lucide-react';

export default function AdminReportsPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">System Analytics</h1>
          <p className="text-gray-500">Monitor platform performance and user activity</p>
        </div>
        <button className="bg-blue-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-blue-700 transition flex items-center">
          <Download className="h-4 w-4 mr-2" /> Export System Log
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <StatCard icon={<Activity className="text-blue-600" />} label="API Requests" value="1.2M" trend="+5%" />
        <StatCard icon={<Users className="text-green-600" />} label="Active Sessions" value="452" trend="+12%" />
        <StatCard icon={<Server className="text-purple-600" />} label="Server Load" value="24%" trend="-2%" />
        <StatCard icon={<ShieldAlert className="text-red-600" />} label="Security Alerts" value="0" trend="0" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
          <h3 className="text-lg font-bold text-gray-900 mb-6 flex items-center">
            <TrendingUp className="h-5 w-5 mr-2 text-blue-600" /> User Growth (Last 30 Days)
          </h3>
          <div className="h-64 flex items-end justify-between gap-2">
            {[30, 45, 35, 60, 75, 50, 90, 85, 100, 95].map((height, i) => (
              <div key={i} className="flex-1 bg-blue-100 rounded-t-lg relative group">
                <div 
                  className="absolute bottom-0 left-0 w-full bg-blue-600 rounded-t-lg transition-all group-hover:bg-blue-700" 
                  style={{ height: `${height}%` }}
                ></div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
          <h3 className="text-lg font-bold text-gray-900 mb-6">System Health</h3>
          <div className="space-y-6">
            <HealthItem label="Database" status="Healthy" color="bg-green-500" />
            <HealthItem label="Storage" status="85% Full" color="bg-yellow-500" />
            <HealthItem label="Auth Service" status="Healthy" color="bg-green-500" />
            <HealthItem label="Email Server" status="Healthy" color="bg-green-500" />
          </div>
        </div>
      </div>
    </div>
  );
}

function StatCard({ icon, label, value, trend }: { icon: React.ReactNode, label: string, value: string, trend: string }) {
  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
      <div className="flex items-center justify-between mb-2">
        <div className="p-2 bg-gray-50 rounded-lg">{icon}</div>
        <span className={`text-xs font-bold ${trend.startsWith('+') ? 'text-green-600' : trend.startsWith('-') ? 'text-red-600' : 'text-gray-400'}`}>
          {trend}
        </span>
      </div>
      <p className="text-sm text-gray-500 font-medium">{label}</p>
      <p className="text-2xl font-bold text-gray-900">{value}</p>
    </div>
  );
}

function HealthItem({ label, status, color }: { label: string, status: string, color: string }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-sm font-medium text-gray-700">{label}</span>
      <div className="flex items-center">
        <span className="text-xs text-gray-500 mr-2">{status}</span>
        <div className={`w-2 h-2 rounded-full ${color}`}></div>
      </div>
    </div>
  );
}
