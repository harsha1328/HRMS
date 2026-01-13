'use client';

import React from 'react';
import Link from 'next/link';
import Navbar from '@/components/shared/Navbar';
import { ArrowRight, CheckCircle, Users, Briefcase, Shield } from 'lucide-react';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl md:text-7xl font-extrabold text-gray-900 mb-6 tracking-tight">
            The Future of <span className="text-blue-600">Campus Placements</span>
          </h1>
          <p className="text-xl text-gray-600 mb-10 max-w-3xl mx-auto">
            A unified platform for students, recruiters, and coordinators to streamline the entire hiring process.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link href="/register" className="bg-blue-600 text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-blue-700 transition flex items-center justify-center">
              Get Started <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
            <Link href="/login" className="bg-gray-100 text-gray-900 px-8 py-4 rounded-full font-semibold text-lg hover:bg-gray-200 transition">
              Sign In
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Everything you need in one place</h2>
            <p className="text-gray-600">Tailored experiences for every stakeholder in the ecosystem.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <FeatureCard 
              icon={<Users className="w-8 h-8 text-blue-600" />}
              title="For Students"
              description="Build your profile, track applications, and land your dream job with ease."
            />
            <FeatureCard 
              icon={<Briefcase className="w-8 h-8 text-green-600" />}
              title="For Recruiters"
              description="Post jobs, manage applicants, and schedule interviews seamlessly."
            />
            <FeatureCard 
              icon={<Shield className="w-8 h-8 text-purple-600" />}
              title="For Coordinators"
              description="Verify job postings, manage eligibility, and track placement statistics."
            />
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <StatItem value="10k+" label="Students Placed" />
            <StatItem value="500+" label="Partner Companies" />
            <StatItem value="95%" label="Placement Rate" />
            <StatItem value="24/7" label="Support" />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p className="mb-4 text-gray-400">© 2024 HRMS Portal. All rights reserved.</p>
          <div className="flex justify-center space-x-6">
            <a href="#" className="hover:text-blue-400">Privacy Policy</a>
            <a href="#" className="hover:text-blue-400">Terms of Service</a>
            <a href="#" className="hover:text-blue-400">Contact Us</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
  return (
    <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition">
      <div className="mb-4">{icon}</div>
      <h3 className="text-xl font-bold mb-2">{title}</h3>
      <p className="text-gray-600">{description}</p>
    </div>
  );
}

function StatItem({ value, label }: { value: string, label: string }) {
  return (
    <div>
      <div className="text-4xl font-bold text-blue-600 mb-1">{value}</div>
      <div className="text-gray-600 font-medium">{label}</div>
    </div>
  );
}
