'use client';

import React, { useState } from 'react';
import { Building2, Globe, Mail, MapPin, Users, Edit, Camera, Plus, Trash2 } from 'lucide-react';

export default function CompanyProfilePage() {
  const [isEditing, setIsEditing] = useState(false);

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">Company Profile</h1>
        <button 
          onClick={() => setIsEditing(!isEditing)}
          className="px-6 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition flex items-center"
        >
          <Edit className="h-4 w-4 mr-2" /> {isEditing ? 'Save Changes' : 'Edit Profile'}
        </button>
      </div>

      {/* Header Card */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="h-48 bg-gradient-to-r from-blue-600 to-indigo-700 relative">
          <button className="absolute bottom-4 right-4 p-2 bg-white/20 hover:bg-white/30 rounded-lg text-white backdrop-blur-sm transition">
            <Camera className="h-5 w-5" />
          </button>
        </div>
        <div className="px-8 pb-8">
          <div className="relative flex justify-between items-end -mt-12 mb-6">
            <div className="relative">
              <div className="w-32 h-32 bg-white rounded-2xl shadow-lg border-4 border-white flex items-center justify-center text-4xl font-bold text-blue-600">
                G
              </div>
              <button className="absolute bottom-0 right-0 p-2 bg-white rounded-full shadow-md border border-gray-100 hover:bg-gray-50">
                <Camera className="h-4 w-4 text-gray-600" />
              </button>
            </div>
          </div>
          <div className="space-y-2">
            <h2 className="text-3xl font-bold text-gray-900">Google</h2>
            <p className="text-gray-500 text-lg">Organizing the world's information and making it universally accessible and useful.</p>
            <div className="flex flex-wrap gap-4 mt-4">
              <span className="flex items-center text-sm text-gray-600"><Globe className="h-4 w-4 mr-2 text-gray-400" /> google.com</span>
              <span className="flex items-center text-sm text-gray-600"><MapPin className="h-4 w-4 mr-2 text-gray-400" /> Mountain View, CA</span>
              <span className="flex items-center text-sm text-gray-600"><Users className="h-4 w-4 mr-2 text-gray-400" /> 10,000+ Employees</span>
              <span className="flex items-center text-sm text-gray-600"><Building2 className="h-4 w-4 mr-2 text-gray-400" /> Technology</span>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <section className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
            <h3 className="text-lg font-bold text-gray-900 mb-4">About Us</h3>
            <p className="text-gray-600 leading-relaxed">
              Google is a global leader in technology, focusing on improving the ways people connect with information. Our innovations in web search and advertising have made our website a top internet property and our brand one of the most recognized in the world.
            </p>
          </section>

          <section className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-bold text-gray-900">Company Culture</h3>
              <button className="text-blue-600 text-sm font-bold flex items-center"><Plus className="h-4 w-4 mr-1" /> Add Item</button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {['Innovation First', 'User Centric', 'Diversity & Inclusion', 'Open Communication'].map((item) => (
                <div key={item} className="p-4 bg-gray-50 rounded-xl flex items-center justify-between group">
                  <span className="font-medium text-gray-700">{item}</span>
                  <button className="text-gray-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition"><Trash2 className="h-4 w-4" /></button>
                </div>
              ))}
            </div>
          </section>
        </div>

        <div className="space-y-8">
          <section className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Contact Details</h3>
            <div className="space-y-4">
              <div>
                <label className="text-xs font-bold text-gray-400 uppercase">Hiring Email</label>
                <p className="text-gray-900 font-medium">careers@google.com</p>
              </div>
              <div>
                <label className="text-xs font-bold text-gray-400 uppercase">Phone</label>
                <p className="text-gray-900 font-medium">+1 (650) 253-0000</p>
              </div>
              <div>
                <label className="text-xs font-bold text-gray-400 uppercase">Headquarters</label>
                <p className="text-gray-900 font-medium">1600 Amphitheatre Parkway, Mountain View, CA 94043</p>
              </div>
            </div>
          </section>

          <section className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Social Links</h3>
            <div className="space-y-3">
              <button className="w-full py-2 px-4 border border-gray-200 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition flex items-center">
                LinkedIn
              </button>
              <button className="w-full py-2 px-4 border border-gray-200 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition flex items-center">
                Twitter
              </button>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
