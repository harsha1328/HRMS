'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Mail, Lock, User, ArrowRight, GraduationCap, Briefcase, Shield, Building2, Hash, BookOpen } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function RegisterPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<'student' | 'hr' | 'coordinator' | 'admin'>('student');
  
  // Role specific fields
  const [company, setCompany] = useState('');
  const [department, setDepartment] = useState('');
  const [idNumber, setIdNumber] = useState('');

  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    router.push('/login');
  };

  const roleConfig = {
    student: { label: 'Student', icon: GraduationCap, color: 'indigo' },
    hr: { label: 'Recruiter', icon: Briefcase, color: 'emerald' },
    coordinator: { label: 'Coordinator', icon: User, color: 'purple' },
    admin: { label: 'Admin', icon: Shield, color: 'rose' },
  };

  return (
    <div className="min-h-screen flex overflow-hidden bg-white">
      {/* Left Side - Visual Branding */}
      <div className={`hidden lg:flex lg:w-1/2 relative items-center justify-center p-12 transition-colors duration-500 ${
        role === 'student' ? 'bg-indigo-600' : 
        role === 'hr' ? 'bg-emerald-600' : 
        role === 'coordinator' ? 'bg-purple-600' : 'bg-rose-600'
      }`}>
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 right-0 w-96 h-96 bg-white rounded-full translate-x-1/2 -translate-y-1/2 blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-black rounded-full -translate-x-1/2 translate-y-1/2 blur-3xl"></div>
        </div>
        
        <div className="relative z-10 max-w-lg text-white">
          <motion.div
            key={role}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <h1 className="text-5xl font-bold leading-tight mb-6">
              Join as a <span className="opacity-80">{roleConfig[role].label}</span>
            </h1>
            <p className="text-xl opacity-90 mb-8">
              {role === 'student' && "Access thousands of job opportunities and build your professional career."}
              {role === 'hr' && "Find the best talent for your company from our elite pool of students."}
              {role === 'coordinator' && "Streamline the placement process and manage student eligibility with ease."}
              {role === 'admin' && "Maintain system integrity and oversee the entire HRMS ecosystem."}
            </p>
            
            <div className="grid grid-cols-2 gap-6">
              <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/20">
                <h3 className="text-3xl font-bold mb-1">
                  {role === 'student' ? '10k+' : role === 'hr' ? '500+' : '50+'}
                </h3>
                <p className="opacity-70 text-sm">
                  {role === 'student' ? 'Active Students' : role === 'hr' ? 'Partner Companies' : 'Institutions'}
                </p>
              </div>
              <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/20">
                <h3 className="text-3xl font-bold mb-1">95%</h3>
                <p className="opacity-70 text-sm">Success Rate</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Right Side - Register Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 md:p-16 bg-gray-50 overflow-y-auto">
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="max-w-md w-full space-y-8 py-12"
        >
          <div className="text-center lg:text-left">
            <Link href="/" className="inline-block mb-6">
              <span className="text-3xl font-bold text-gray-900">
                HRMS<span className={
                  role === 'student' ? 'text-indigo-600' : 
                  role === 'hr' ? 'text-emerald-600' : 
                  role === 'coordinator' ? 'text-purple-600' : 'text-rose-600'
                }>Portal</span>
              </span>
            </Link>
            <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight">Create account</h2>
            <p className="mt-2 text-gray-600">Select your role and fill in the details.</p>
          </div>

          {/* Role Selector */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 p-1.5 bg-gray-200 rounded-2xl">
            {(Object.keys(roleConfig) as Array<keyof typeof roleConfig>).map((r) => {
              const Icon = roleConfig[r].icon;
              return (
                <button
                  key={r}
                  type="button"
                  onClick={() => setRole(r)}
                  className={`flex flex-col items-center justify-center py-3 rounded-xl text-[10px] font-bold transition-all ${
                    role === r 
                      ? 'bg-white text-gray-900 shadow-sm' 
                      : 'text-gray-500 hover:text-gray-700'
                  }`}
                >
                  <Icon className={`h-5 w-5 mb-1 ${role === r ? 'text-indigo-600' : 'text-gray-400'}`} />
                  {roleConfig[r].label}
                </button>
              );
            })}
          </div>

          <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
            <div className="space-y-4">
              <div className="space-y-1">
                <label className="text-sm font-bold text-gray-700 ml-1">Full Name</label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <input
                    type="text"
                    required
                    className="block w-full pl-12 pr-4 py-3.5 bg-white border border-gray-200 rounded-2xl text-gray-900 focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition outline-none"
                    placeholder="John Doe"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-sm font-bold text-gray-700 ml-1">Email Address</label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <input
                    type="email"
                    required
                    className="block w-full pl-12 pr-4 py-3.5 bg-white border border-gray-200 rounded-2xl text-gray-900 focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition outline-none"
                    placeholder="name@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={role}
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="space-y-4 overflow-hidden"
                >
                  {role === 'student' && (
                    <>
                      <div className="space-y-1">
                        <label className="text-sm font-bold text-gray-700 ml-1">Department</label>
                        <div className="relative">
                          <BookOpen className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                          <input type="text" required className="block w-full pl-12 pr-4 py-3.5 bg-white border border-gray-200 rounded-2xl text-gray-900 focus:ring-2 focus:ring-indigo-500 outline-none" placeholder="Computer Science" value={department} onChange={(e) => setDepartment(e.target.value)} />
                        </div>
                      </div>
                      <div className="space-y-1">
                        <label className="text-sm font-bold text-gray-700 ml-1">Roll Number</label>
                        <div className="relative">
                          <Hash className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                          <input type="text" required className="block w-full pl-12 pr-4 py-3.5 bg-white border border-gray-200 rounded-2xl text-gray-900 focus:ring-2 focus:ring-indigo-500 outline-none" placeholder="CS2023001" value={idNumber} onChange={(e) => setIdNumber(e.target.value)} />
                        </div>
                      </div>
                    </>
                  )}
                  {role === 'hr' && (
                    <div className="space-y-1">
                      <label className="text-sm font-bold text-gray-700 ml-1">Company Name</label>
                      <div className="relative">
                        <Building2 className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                        <input type="text" required className="block w-full pl-12 pr-4 py-3.5 bg-white border border-gray-200 rounded-2xl text-gray-900 focus:ring-2 focus:ring-indigo-500 outline-none" placeholder="Google Inc." value={company} onChange={(e) => setCompany(e.target.value)} />
                      </div>
                    </div>
                  )}
                  {(role === 'coordinator' || role === 'admin') && (
                    <div className="space-y-1">
                      <label className="text-sm font-bold text-gray-700 ml-1">Staff ID / Admin Code</label>
                      <div className="relative">
                        <Shield className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                        <input type="text" required className="block w-full pl-12 pr-4 py-3.5 bg-white border border-gray-200 rounded-2xl text-gray-900 focus:ring-2 focus:ring-indigo-500 outline-none" placeholder={role === 'admin' ? 'ADM-XXXX' : 'STF-XXXX'} value={idNumber} onChange={(e) => setIdNumber(e.target.value)} />
                      </div>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>

              <div className="space-y-1">
                <label className="text-sm font-bold text-gray-700 ml-1">Password</label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <input
                    type="password"
                    required
                    className="block w-full pl-12 pr-4 py-3.5 bg-white border border-gray-200 rounded-2xl text-gray-900 focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition outline-none"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                </div>
              </div>
            </div>

            <button
              type="submit"
              className={`w-full flex justify-center items-center py-4 px-4 border border-transparent text-base font-bold rounded-2xl text-white transition-all shadow-lg ${
                role === 'student' ? 'bg-indigo-600 hover:bg-indigo-700 shadow-indigo-200' : 
                role === 'hr' ? 'bg-emerald-600 hover:bg-emerald-700 shadow-emerald-200' : 
                role === 'coordinator' ? 'bg-purple-600 hover:bg-purple-700 shadow-purple-200' : 'bg-rose-600 hover:bg-rose-700 shadow-rose-200'
              }`}
            >
              Create {roleConfig[role].label} Account
              <ArrowRight className="ml-2 h-5 w-5" />
            </button>
          </form>

          <p className="text-center text-sm text-gray-600">
            Already have an account?{' '}
            <Link href="/login" className="font-bold text-indigo-600 hover:underline">
              Sign in
            </Link>
          </p>
        </motion.div>
      </div>
    </div>
  );
}
