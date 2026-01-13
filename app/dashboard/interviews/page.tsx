'use client';

import React from 'react';
import { Calendar as CalendarIcon, Clock, User, Video, MoreVertical, ChevronLeft, ChevronRight } from 'lucide-react';

const INTERVIEWS = [
  {
    id: '1',
    candidate: 'John Doe',
    role: 'Senior Product Designer',
    date: 'Oct 24, 2023',
    time: '10:00 AM - 11:00 AM',
    type: 'Video Call',
    status: 'Upcoming'
  },
  {
    id: '2',
    candidate: 'Sarah Smith',
    role: 'Frontend Developer',
    date: 'Oct 24, 2023',
    time: '02:00 PM - 03:00 PM',
    type: 'Technical Round',
    status: 'Upcoming'
  },
  {
    id: '3',
    candidate: 'Mike Johnson',
    role: 'Backend Engineer',
    date: 'Oct 25, 2023',
    time: '11:30 AM - 12:30 PM',
    type: 'Final Round',
    status: 'Upcoming'
  }
];

export default function InterviewSchedulePage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Interview Schedule</h1>
          <p className="text-gray-500">Manage your upcoming candidate interviews</p>
        </div>
        <button className="bg-blue-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-blue-700 transition">
          Schedule New
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Calendar Sidebar (Simplified) */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-bold text-gray-900">October 2023</h3>
              <div className="flex space-x-2">
                <button className="p-1 hover:bg-gray-100 rounded"><ChevronLeft className="h-4 w-4" /></button>
                <button className="p-1 hover:bg-gray-100 rounded"><ChevronRight className="h-4 w-4" /></button>
              </div>
            </div>
            <div className="grid grid-cols-7 gap-2 text-center text-xs font-bold text-gray-400 mb-2">
              <span>S</span><span>M</span><span>T</span><span>W</span><span>T</span><span>F</span><span>S</span>
            </div>
            <div className="grid grid-cols-7 gap-2 text-center">
              {Array.from({ length: 31 }).map((_, i) => (
                <button 
                  key={i} 
                  className={`py-2 text-sm rounded-lg transition ${
                    i + 1 === 24 ? 'bg-blue-600 text-white font-bold' : 'hover:bg-gray-50 text-gray-700'
                  }`}
                >
                  {i + 1}
                </button>
              ))}
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <h3 className="font-bold text-gray-900 mb-4">Quick Stats</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-500">Total Today</span>
                <span className="font-bold text-gray-900">4</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-500">Pending Feedback</span>
                <span className="font-bold text-orange-600">2</span>
              </div>
            </div>
          </div>
        </div>

        {/* Interview List */}
        <div className="lg:col-span-2 space-y-4">
          <h3 className="font-bold text-gray-900">Upcoming Interviews</h3>
          {INTERVIEWS.map((interview) => (
            <div key={interview.id} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-between group hover:border-blue-200 transition">
              <div className="flex items-center space-x-6">
                <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center">
                  <CalendarIcon className="h-6 w-6 text-blue-600" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900">{interview.candidate}</h4>
                  <p className="text-sm text-gray-500">{interview.role}</p>
                  <div className="flex items-center mt-2 space-x-4 text-xs text-gray-400">
                    <span className="flex items-center"><Clock className="h-3 w-3 mr-1" /> {interview.time}</span>
                    <span className="flex items-center"><Video className="h-3 w-3 mr-1" /> {interview.type}</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <button className="px-4 py-2 text-sm font-bold text-blue-600 hover:bg-blue-50 rounded-lg transition">
                  Join Meeting
                </button>
                <button className="p-2 hover:bg-gray-100 rounded-lg transition">
                  <MoreVertical className="h-5 w-5 text-gray-400" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
