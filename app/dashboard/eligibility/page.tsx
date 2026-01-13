'use client';

import React from 'react';
import { ShieldCheck, Plus, Trash2, Settings2, GraduationCap, AlertCircle } from 'lucide-react';

export default function EligibilityManagerPage() {
  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Eligibility Manager</h1>
          <p className="text-gray-500">Define criteria for student participation in drives</p>
        </div>
        <button className="bg-blue-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-blue-700 transition flex items-center">
          <Plus className="h-4 w-4 mr-2" /> Create New Rule
        </button>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {/* Global Criteria */}
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-bold text-gray-900 flex items-center">
              <Settings2 className="h-5 w-5 mr-2 text-blue-600" /> Global Criteria
            </h3>
            <span className="px-3 py-1 bg-blue-50 text-blue-700 text-xs font-bold rounded-full">Active</span>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-4 bg-gray-50 rounded-xl">
              <p className="text-xs font-bold text-gray-400 uppercase mb-1">Min. CGPA</p>
              <p className="text-2xl font-bold text-gray-900">7.5</p>
            </div>
            <div className="p-4 bg-gray-50 rounded-xl">
              <p className="text-xs font-bold text-gray-400 uppercase mb-1">Max. Backlogs</p>
              <p className="text-2xl font-bold text-gray-900">0</p>
            </div>
            <div className="p-4 bg-gray-50 rounded-xl">
              <p className="text-xs font-bold text-gray-400 uppercase mb-1">Attendance</p>
              <p className="text-2xl font-bold text-gray-900">75%</p>
            </div>
          </div>

          <div className="mt-6 p-4 border border-blue-100 bg-blue-50 rounded-xl flex items-start">
            <AlertCircle className="h-5 w-5 text-blue-600 mr-3 mt-0.5" />
            <p className="text-sm text-blue-700">
              These rules apply to all job postings by default unless overridden by specific job criteria.
            </p>
          </div>
        </div>

        {/* Department Specific */}
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
          <h3 className="text-lg font-bold text-gray-900 mb-6">Department Restrictions</h3>
          <div className="space-y-4">
            {['Computer Science', 'Information Technology', 'Electronics'].map((dept) => (
              <div key={dept} className="flex items-center justify-between p-4 border rounded-xl hover:border-blue-200 transition">
                <div className="flex items-center">
                  <GraduationCap className="h-5 w-5 text-gray-400 mr-3" />
                  <span className="font-medium text-gray-700">{dept}</span>
                </div>
                <div className="flex items-center space-x-4">
                  <span className="text-sm text-green-600 font-bold">Allowed</span>
                  <button className="text-gray-400 hover:text-red-500"><Trash2 className="h-4 w-4" /></button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
