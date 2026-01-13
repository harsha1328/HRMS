'use client';

import React from 'react';
import { FileText, Search, Filter, Download, Clock, User, Shield } from 'lucide-react';

const LOGS = [
  { id: '1', action: 'User Login', user: 'john@example.com', ip: '192.168.1.1', time: '2 mins ago', status: 'Success' },
  { id: '2', action: 'Job Posted', user: 'jane@google.com', ip: '192.168.1.45', time: '15 mins ago', status: 'Success' },
  { id: '3', action: 'Settings Updated', user: 'admin@hrms.com', ip: '10.0.0.5', time: '1 hour ago', status: 'Success' },
  { id: '4', action: 'Failed Login Attempt', user: 'unknown@user.com', ip: '45.67.89.12', time: '2 hours ago', status: 'Failed' },
];

export default function AuditLogsPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Audit Logs</h1>
          <p className="text-gray-500">Track all system activities and security events</p>
        </div>
        <button className="bg-gray-100 text-gray-700 px-6 py-2 rounded-lg font-medium hover:bg-gray-200 transition flex items-center">
          <Download className="h-4 w-4 mr-2" /> Export Logs
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-4 border-b border-gray-100 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search logs..."
              className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none w-full"
            />
          </div>
          <button className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50">
            <Filter className="h-5 w-5 text-gray-600" />
          </button>
        </div>

        <div className="divide-y divide-gray-100">
          {LOGS.map((log) => (
            <div key={log.id} className="p-4 hover:bg-gray-50 transition flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className={`p-2 rounded-lg ${log.status === 'Failed' ? 'bg-red-50 text-red-600' : 'bg-blue-50 text-blue-600'}`}>
                  <FileText className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-bold text-gray-900">{log.action}</p>
                  <div className="flex items-center mt-1 space-x-4 text-xs text-gray-500">
                    <span className="flex items-center"><User className="h-3 w-3 mr-1" /> {log.user}</span>
                    <span className="flex items-center"><Shield className="h-3 w-3 mr-1" /> {log.ip}</span>
                    <span className="flex items-center"><Clock className="h-3 w-3 mr-1" /> {log.time}</span>
                  </div>
                </div>
              </div>
              <span className={`px-3 py-1 text-xs font-bold rounded-full ${
                log.status === 'Success' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
              }`}>
                {log.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
