"use client";

import React, { useEffect, useState } from 'react';
import Navbar from '@/components/Navbar';
import { motion } from 'framer-motion';
import { CheckCircle2, XCircle, ArrowUpRight, History, Info, Sparkles, AlertCircle } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function Dashboard() {
  const [resultData, setResultData] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const data = localStorage.getItem('scanResult');
    if (data) {
      setResultData(JSON.parse(data));
      setIsLoading(false);
    } else {
      setIsLoading(false);
    }
  }, []);

  if (isLoading) {
    return (
      <main className="min-h-screen bg-brand-dark text-white pt-28 px-6 flex items-center justify-center">
         <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-brand-accent"></div>
      </main>
    );
  }

  if (!resultData) {
    return (
      <main className="min-h-screen bg-brand-dark text-white pt-28 px-6 flex flex-col items-center justify-center text-center">
        <AlertCircle size={48} className="text-red-500 mb-4" />
        <h2 className="text-2xl font-bold font-display mb-2">No Scan Data Found</h2>
        <p className="text-brand-secondary mb-6">Please upload a resume to see your dashboard.</p>
        <button 
          onClick={() => router.push('/')}
          className="bg-brand-accent text-black px-6 py-3 rounded-full font-bold btn-glow"
        >
          Go Back
        </button>
      </main>
    );
  }

  const currentResult = resultData.result || resultData;
  const score = currentResult.overall_score || 0;
  const positives = currentResult.feedback?.positives || [];
  const negatives = currentResult.feedback?.negatives || [];
  const comparison = currentResult.comparison_feedback || "This is your first scan. Upload again in the future to see your progress.";

  return (
    <main className="min-h-screen bg-black text-white selection:bg-cyan-500 selection:text-black pt-28 px-6">
      <Navbar />
      
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: Score & Comparison */}
        <div className="lg:col-span-4 space-y-8">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="glass-aurora p-8 rounded-3xl text-center"
          >
            <h2 className="text-gray-400 text-sm font-bold uppercase tracking-widest mb-6">ATS Score</h2>
            <div className="relative inline-block">
              <svg className="w-40 h-40 transform -rotate-90">
                <circle cx="80" cy="80" r="70" stroke="currentColor" strokeWidth="8" fill="transparent" className="text-white/5" />
                <circle 
                  cx="80" cy="80" r="70" stroke="currentColor" strokeWidth="8" fill="transparent" 
                  strokeDasharray={440} 
                  strokeDashoffset={440 - (440 * score) / 100} 
                  className="text-brand-accent transition-all duration-1000"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-5xl font-display font-bold">{score}</span>
                <span className="text-xs text-gray-400">out of 100</span>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="glass-aurora p-8 rounded-3xl"
          >
            <div className="flex items-center gap-2 mb-4 text-brand-accent">
              <History size={18} />
              <h3 className="font-bold uppercase text-xs tracking-wider">AI Comparison</h3>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed italic">
              "{comparison}"
            </p>
          </motion.div>
        </div>

        {/* Right Column: Detailed Feedback */}
        <div className="lg:col-span-8 space-y-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-aurora p-10 rounded-3xl"
          >
            <div className="flex justify-between items-start mb-10">
              <div>
                <h2 className="text-3xl font-display font-bold mb-2">Detailed Analysis</h2>
                <p className="text-gray-500 text-sm">Automated feedback based on recruiter-standard ATS rules.</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-10">
              <div>
                <h4 className="flex items-center gap-2 font-bold mb-6 text-green-400 text-sm uppercase tracking-widest">
                  <CheckCircle2 size={16} /> What's Working
                </h4>
                <ul className="space-y-4">
                  {positives.map((item: string, idx: number) => (
                    <li key={idx} className="flex gap-3 text-sm text-gray-300">
                      <span className="text-green-500/50">•</span> {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="flex items-center gap-2 font-bold mb-6 text-red-400 text-sm uppercase tracking-widest">
                  <XCircle size={16} /> Needs Improvement
                </h4>
                <ul className="space-y-4">
                  {negatives.map((item: string, idx: number) => (
                    <li key={idx} className="flex gap-3 text-sm text-gray-300">
                      <span className="text-red-500/50">•</span> {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {currentResult.feedback?.improvement_steps?.length > 0 && (
              <div className="pt-10 border-t border-white/5">
                <h4 className="flex items-center gap-2 font-bold mb-6 text-brand-accent text-sm uppercase tracking-widest">
                  <Sparkles size={16} /> Step-by-Step Improvement Plan
                </h4>
                <div className="space-y-4">
                  {currentResult.feedback.improvement_steps.map((step: string, idx: number) => (
                    <div key={idx} className="flex gap-4 p-4 rounded-2xl bg-white/5 border border-white/5 items-center">
                      <span className="w-8 h-8 rounded-full bg-brand-accent/20 text-brand-accent flex items-center justify-center font-bold text-xs">
                        {idx + 1}
                      </span>
                      <p className="text-sm text-gray-300">{step}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </main>
  );
}

function TrendingUp({ size, className }: { size: number, className?: string }) {
  return (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      width={size} height={size} 
      viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" 
      className={className}
    >
      <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
      <polyline points="17 6 23 6 23 12" />
    </svg>
  );
}
