'use client';

import React, { createContext, useContext, useState } from 'react';

interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  type: string;
  salary: string;
  postedAt: string;
  status: 'active' | 'closed' | 'pending';
}

interface JobContextType {
  jobs: Job[];
  addJob: (job: Job) => void;
  updateJob: (id: string, updates: Partial<Job>) => void;
  deleteJob: (id: string) => void;
}

const JobContext = createContext<JobContextType | undefined>(undefined);

export function JobProvider({ children }: { children: React.ReactNode }) {
  const [jobs, setJobs] = useState<Job[]>([
    { id: '1', title: 'Software Engineer', company: 'Google', location: 'Mountain View, CA', type: 'Full-time', salary: '$150k', postedAt: '2 days ago', status: 'active' },
    { id: '2', title: 'Frontend Developer', company: 'Microsoft', location: 'Redmond, WA', type: 'Full-time', salary: '$140k', postedAt: '3 days ago', status: 'active' },
  ]);

  const addJob = (job: Job) => setJobs([...jobs, job]);
  const updateJob = (id: string, updates: Partial<Job>) => {
    setJobs(jobs.map(j => j.id === id ? { ...j, ...updates } : j));
  };
  const deleteJob = (id: string) => setJobs(jobs.filter(j => j.id !== id));

  return (
    <JobContext.Provider value={{ jobs, addJob, updateJob, deleteJob }}>
      {children}
    </JobContext.Provider>
  );
}

export const useJobs = () => {
  const context = useContext(JobContext);
  if (!context) throw new Error('useJobs must be used within a JobProvider');
  return context;
};
