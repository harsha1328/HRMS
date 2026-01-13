'use client';

import React from 'react';
import { Shield, Users, Settings, Activity, TrendingUp, UserCheck, UserX, AlertTriangle } from 'lucide-react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  LineChart, Line, AreaChart, Area, PieChart, Pie, Cell 
} from 'recharts';
import { motion } from 'framer-motion';

const USER_STATS = [
  { name: 'Mon', students: 400, hr: 240, coord: 100 },
  { name: 'Tue', students: 300, hr: 139, coord: 120 },
  { name: 'Wed', students: 200, hr: 980, coord: 150 },
  { name: 'Thu', students: 278, hr: 390, coord: 180 },
  { name: 'Fri', students: 189, hr: 480, coord: 200 },
  { name: 'Sat', students: 239, hr: 380, coord: 220 },
  { name: 'Sun', students: 349, hr: 430, coord: 250 },
];

const ROLE_DISTRIBUTION = [
  { name: 'Students', value: 1240, color: '#3B82F6' },
  { name: 'HR', value: 85, color: '#10B981' },
  { name: 'Coordinators', value: 12, color: '#8B5CF6' },
  { name: 'Admins', value: 3, color: '#EF4444' },
];

export default function AdminDashboard() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">System Overview</h1>
          <p className="text-gray-500 mt-1">Real-time monitoring of the HRMS ecosystem.</p>
        </div>
        <div className="flex items-center space-x-3">
          <button className="px-4 py-2 bg-white border border-gray-200 rounded-xl text-sm font-bold text-gray-700 hover:bg-gray-50 transition shadow-sm">
            Download Report
          </button>
          <button className="px-4 py-2 bg-blue-600 rounded-xl text-sm font-bold text-white hover:bg-blue-700 transition shadow-lg shadow-blue-200">
            System Settings
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          icon={<Users className="text-blue-600" />} 
          label="Total Users" 
          value="2,450" 
          trend="+12.5%" 
          color="blue"
        />
        <StatCard 
          icon={<UserCheck className="text-green-600" />} 
          label="Active Sessions" 
          value="452" 
          trend="+8.2%" 
          color="green"
        />
        <StatCard 
          icon={<Activity className="text-purple-600" />} 
          label="System Health" 
          value="99.9%" 
          trend="Stable" 
          color="purple"
        />
        <StatCard 
          icon={<AlertTriangle className="text-red-600" />} 
          label="Security Alerts" 
          value="0" 
          trend="None" 
          color="red"
        />
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Activity Chart */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="lg:col-span-2 bg-white p-8 rounded-3xl shadow-sm border border-gray-100"
        >
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-xl font-bold text-gray-900">User Activity Trends</h3>
            <select className="bg-gray-50 border-none text-sm font-bold text-gray-500 rounded-lg px-3 py-1 outline-none">
              <option>Last 7 Days</option>
              <option>Last 30 Days</option>
            </select>
          </div>
          <div className="h-[350px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={USER_STATS}>
                <defs>
                  <linearGradient id="colorStudents" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#3B82F6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F3F4F6" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#9CA3AF', fontSize: 12}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#9CA3AF', fontSize: 12}} />
                <Tooltip 
                  contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                />
                <Area type="monotone" dataKey="students" stroke="#3B82F6" strokeWidth={3} fillOpacity={1} fill="url(#colorStudents)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Distribution Chart */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100"
        >
          <h3 className="text-xl font-bold text-gray-900 mb-8">Role Distribution</h3>
          <div className="h-[250px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={ROLE_DISTRIBUTION}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {ROLE_DISTRIBUTION.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-6 space-y-3">
            {ROLE_DISTRIBUTION.map((role) => (
              <div key={role.name} className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="w-3 h-3 rounded-full mr-3" style={{ backgroundColor: role.color }}></div>
                  <span className="text-sm font-medium text-gray-600">{role.name}</span>
                </div>
                <span className="text-sm font-bold text-gray-900">{role.value}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Recent Activity Table */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden"
      >
        <div className="p-8 border-b border-gray-100 flex items-center justify-between">
          <h3 className="text-xl font-bold text-gray-900">Recent System Logs</h3>
          <button className="text-sm font-bold text-blue-600 hover:underline">View All Logs</button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-gray-50 text-gray-400 text-xs uppercase tracking-wider">
                <th className="px-8 py-4 font-bold">Event</th>
                <th className="px-8 py-4 font-bold">User</th>
                <th className="px-8 py-4 font-bold">Status</th>
                <th className="px-8 py-4 font-bold">Timestamp</th>
                <th className="px-8 py-4 font-bold text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {[
                { event: 'System Update', user: 'Admin', status: 'Success', time: '2 mins ago', color: 'green' },
                { event: 'New HR Registered', user: 'Jane Smith', status: 'Pending', time: '15 mins ago', color: 'yellow' },
                { event: 'Failed Login', user: 'Unknown', status: 'Blocked', time: '1 hour ago', color: 'red' },
                { event: 'Database Backup', user: 'System', status: 'Success', time: '3 hours ago', color: 'green' },
              ].map((log, i) => (
                <tr key={i} className="hover:bg-gray-50 transition">
                  <td className="px-8 py-5">
                    <div className="flex items-center">
                      <div className={`w-2 h-2 rounded-full mr-3 bg-${log.color}-500`}></div>
                      <span className="font-bold text-gray-900">{log.event}</span>
                    </div>
                  </td>
                  <td className="px-8 py-5 text-sm text-gray-600 font-medium">{log.user}</td>
                  <td className="px-8 py-5">
                    <span className={`px-3 py-1 text-xs font-bold rounded-full bg-${log.color}-100 text-${log.color}-700`}>
                      {log.status}
                    </span>
                  </td>
                  <td className="px-8 py-5 text-sm text-gray-400">{log.time}</td>
                  <td className="px-8 py-5 text-right">
                    <button className="text-gray-400 hover:text-gray-600">
                      <Settings className="h-5 w-5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  );
}

function StatCard({ icon, label, value, trend, color }: { icon: React.ReactNode, label: string, value: string, trend: string, color: string }) {
  const colorClasses = {
    blue: 'bg-blue-50 text-blue-600',
    green: 'bg-green-50 text-green-600',
    purple: 'bg-purple-50 text-purple-600',
    red: 'bg-red-50 text-red-600',
  };

  return (
    <motion.div 
      whileHover={{ y: -5 }}
      className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 transition-all"
    >
      <div className="flex items-center justify-between mb-4">
        <div className={`p-3 rounded-2xl ${colorClasses[color as keyof typeof colorClasses]}`}>
          {icon}
        </div>
        <div className={`flex items-center text-xs font-bold px-2 py-1 rounded-lg ${
          trend.startsWith('+') ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'
        }`}>
          {trend.startsWith('+') && <TrendingUp className="h-3 w-3 mr-1" />}
          {trend}
        </div>
      </div>
      <p className="text-sm font-bold text-gray-400 uppercase tracking-wider">{label}</p>
      <p className="text-3xl font-extrabold text-gray-900 mt-1">{value}</p>
    </motion.div>
  );
}
