'use client';

import React from 'react';
import { ShieldCheck, CheckCircle, XCircle, Eye, Search, Filter, Building2, Calendar } from 'lucide-react';

const PENDING_JOBS = [
  {
    id: '1',
    title: 'Data Scientist',
    company: 'Amazon',
    postedBy: 'HR Jane Smith',
    date: 'Oct 14, 2023',
    salary: '$160k - $210k',
    type: 'Full-time'
  },
  {
    id: '2',
    title: 'Cloud Architect',
    company: 'Microsoft',
    postedBy: 'HR Mike Ross',
    date: 'Oct 13, 2023',
    salary: '$180k - $240k',
    type: 'Full-time'
  },
  {
    id: '3',
    title: 'UX Research Intern',
    company: 'Adobe',
    postedBy: 'HR Sarah Lee',
    date: 'Oct 12, 2023',
    salary: '$40/hr',
    type: 'Internship'
  }
];

export default function VerifyJobsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Verify Job Postings</h1>
        <p className="text-gray-500">Review and approve jobs before they go live for students</p>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-4 border-b border-gray-100 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search pending jobs..."
              className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none w-full"
            />
          </div>
          <button className="flex items-center px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 text-sm font-medium">
            <Filter className="h-4 w-4 mr-2" /> Filter
          </button>
        </div>

        <div className="divide-y divide-gray-100">
          {PENDING_JOBS.map((job) => (
            <div key={job.id} className="p-6 hover:bg-gray-50 transition flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center">
                  <Building2 className="h-6 w-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900">{job.title}</h3>
                  <div className="flex flex-wrap items-center mt-1 gap-4 text-sm text-gray-500">
                    <span className="font-medium text-gray-700">{job.company}</span>
                    <span className="flex items-center"><Calendar className="h-3 w-3 mr-1" /> {job.date}</span>
                    <span className="px-2 py-0.5 bg-gray-100 rounded text-xs">{job.type}</span>
                  </div>
                  <p className="text-xs text-gray-400 mt-2">Posted by: {job.postedBy}</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <button className="p-2 hover:bg-blue-50 text-blue-600 rounded-lg transition" title="View Details">
                  <Eye className="h-5 w-5" />
                </button>
                <button className="px-4 py-2 bg-green-600 text-white rounded-lg text-sm font-bold hover:bg-green-700 transition flex items-center">
                  <CheckCircle className="h-4 w-4 mr-2" /> Approve
                </button>
                <button className="px-4 py-2 border border-red-200 text-red-600 rounded-lg text-sm font-bold hover:bg-red-50 transition flex items-center">
                  <XCircle className="h-4 w-4 mr-2" /> Reject
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
