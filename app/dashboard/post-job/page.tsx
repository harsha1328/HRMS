'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Search, Filter, MapPin, Briefcase, DollarSign, Calendar } from 'lucide-react';

const MOCK_JOBS = [
  {
    id: '1',
    title: 'Software Engineer',
    company: 'Google',
    location: 'Mountain View, CA',
    type: 'Full-time',
    salary: '$150k - $200k',
    postedAt: '2 days ago',
    logo: 'G',
    color: 'bg-blue-100 text-blue-600'
  },
  {
    id: '2',
    title: 'Frontend Developer',
    company: 'Microsoft',
    location: 'Redmond, WA',
    type: 'Full-time',
    salary: '$140k - $180k',
    postedAt: '3 days ago',
    logo: 'M',
    color: 'bg-purple-100 text-purple-600'
  },
  {
    id: '3',
    title: 'Data Scientist',
    company: 'Amazon',
    location: 'Seattle, WA',
    type: 'Full-time',
    salary: '$160k - $210k',
    postedAt: '1 week ago',
    logo: 'A',
    color: 'bg-orange-100 text-orange-600'
  },
  {
    id: '4',
    title: 'Product Designer',
    company: 'Meta',
    location: 'Menlo Park, CA',
    type: 'Contract',
    salary: '$130k - $170k',
    postedAt: '5 days ago',
    logo: 'M',
    color: 'bg-indigo-100 text-indigo-600'
  }
];

export default function JobListPage() {
  const [searchTerm, setSearchTerm] = useState('');

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Available Jobs</h1>
          <p className="text-gray-500">Find your next career opportunity</p>
        </div>
        <div className="flex items-center space-x-2">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search jobs..."
              className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none w-full md:w-64"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <button className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50">
            <Filter className="h-5 w-5 text-gray-600" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {MOCK_JOBS.map((job) => (
          <div key={job.id} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition group">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center space-x-4">
                <div className={`w-12 h-12 rounded-lg flex items-center justify-center text-xl font-bold ${job.color}`}>
                  {job.logo}
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900 group-hover:text-blue-600 transition">{job.title}</h3>
                  <p className="text-gray-600 font-medium">{job.company}</p>
                </div>
              </div>
              <span className="px-3 py-1 text-xs font-medium bg-blue-50 text-blue-700 rounded-full">
                {job.type}
              </span>
            </div>
            
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="flex items-center text-sm text-gray-500">
                <MapPin className="h-4 w-4 mr-2" />
                {job.location}
              </div>
              <div className="flex items-center text-sm text-gray-500">
                <DollarSign className="h-4 w-4 mr-2" />
                {job.salary}
              </div>
              <div className="flex items-center text-sm text-gray-500">
                <Briefcase className="h-4 w-4 mr-2" />
                {job.type}
              </div>
              <div className="flex items-center text-sm text-gray-500">
                <Calendar className="h-4 w-4 mr-2" />
                Posted {job.postedAt}
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <Link 
                href={`/dashboard/jobs/${job.id}`}
                className="flex-1 text-center py-2 px-4 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition"
              >
                View Details
              </Link>
              <button className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition">
                <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
                </svg>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
