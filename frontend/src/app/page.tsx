"use client";

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Navbar from '@/components/Navbar';
import { AuroraBackground } from '@/components/AuroraBackground';
import { motion } from 'framer-motion';
import { Upload, ArrowRight, Zap, TrendingUp, ShieldCheck, CheckCircle2, Loader2 } from 'lucide-react';

export default function Home() {
  const [file, setFile] = useState<File | null>(null);
  const [isScanning, setIsScanning] = useState(false);
  const router = useRouter();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleScan = async () => {
    if (!file) return;
    setIsScanning(true);

    try {
      const formData = new FormData();
      formData.append('file', file);
      formData.append('user_id', 'guest_user'); // Temporary guest ID until Auth is added

      const response = await fetch('http://localhost:8000/api/scan', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        throw new Error('Scan failed');
      }

      const data = await response.json();
      
      // Store result in localStorage to access it on the Dashboard page
      localStorage.setItem('scanResult', JSON.stringify(data));
      
      router.push('/dashboard');
    } catch (error) {
      console.error('Error scanning resume:', error);
      alert('Something went wrong. Please ensure the backend is running and you have a valid Gemini API key.');
    } finally {
      setIsScanning(false);
    }
  };

  return (
    <main className="relative min-h-screen text-white overflow-hidden selection:bg-brand-accent selection:text-black">
      {/* Exact BizFlows Aurora Background Layer */}
      <AuroraBackground />
      
      {/* Main Content Overlay */}
      <div className="relative z-10 flex flex-col">
        <Navbar />
        
        {/* Hero Section */}
        <section className="pt-40 pb-20 px-6 min-h-[90vh] flex flex-col items-center justify-center">
          <div className="max-w-7xl mx-auto text-center">
            
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            >
              <span className="px-4 py-2 rounded-full border border-white/10 bg-white/5 text-brand-accent text-xs font-bold tracking-widest uppercase mb-8 inline-block shadow-lg backdrop-blur-md">
                Professional AI Resume Auditor
              </span>
              
              <h1 className="text-6xl md:text-8xl lg:text-9xl font-display font-bold mb-6 aurora-heading">
                BEAT THE <span className="text-stroke">ATS.</span>
              </h1>
              
              <h2 className="text-3xl md:text-5xl font-sans font-bold mb-10 text-brand-secondary">
                GET THE <span className="text-white">JOB.</span>
              </h2>
              
              <p className="max-w-2xl mx-auto text-brand-secondary text-lg md:text-xl mb-12 leading-relaxed font-sans">
                Don't let a robot reject your dream career. Get a professional ATS audit and actionable steps to improve your resume instantly.
              </p>
            </motion.div>

            {/* Premium Glassmorphism Upload Zone */}
            <motion.div 
              id="upload-section"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-2xl mx-auto w-full scroll-mt-32"
            >
              <div className="glass-aurora rounded-[2.5rem] p-12 relative overflow-hidden group shadow-2xl transition-all duration-500 hover:shadow-brand-accent/20">
                <input 
                  type="file" 
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10" 
                  onChange={handleFileChange}
                  accept=".pdf,.docx"
                  disabled={isScanning}
                />
                <div className="flex flex-col items-center gap-6">
                  <div className="w-24 h-24 bg-white/5 border border-white/10 rounded-3xl flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all duration-500 shadow-inner group-hover:scale-110">
                    <Upload size={40} className="transition-transform duration-500" />
                  </div>
                  
                  <div className="text-center z-20">
                    <p className="text-2xl font-bold mb-2 font-display tracking-tight group-hover:text-brand-accent transition-colors">
                      {file ? file.name : "Upload Your Resume"}
                    </p>
                    <p className="text-brand-secondary text-sm font-sans">
                      PDF or DOCX • Max 5MB
                    </p>
                  </div>
                  
                  {file && (
                    <button 
                      onClick={handleScan}
                      disabled={isScanning}
                      className="mt-4 px-8 py-4 rounded-full bg-white text-black font-bold flex items-center gap-2 btn-glow hover:scale-105 z-20 font-sans tracking-wide disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {isScanning ? (
                        <><Loader2 size={20} className="animate-spin" /> SCANNING...</>
                      ) : (
                        <>ANALYZE RESUME <ArrowRight size={20} /></>
                      )}
                    </button>
                  )}
                </div>
              </div>
            </motion.div>

          </div>
        </section>

        {/* Features Section */}
        <section className="py-32 px-6 border-t border-white/5 relative z-10 bg-brand-dark/50 backdrop-blur-3xl">
          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
            <FeatureCard 
              icon={<Zap size={24} className="text-yellow-400" />}
              title="Instant Audit"
              desc="Get your ATS score and detailed feedback in under 30 seconds."
            />
            <FeatureCard 
              icon={<TrendingUp size={24} className="text-green-400" />}
              title="Progress Tracker"
              desc="Compare improvements across multiple scans automatically."
            />
            <FeatureCard 
              icon={<ShieldCheck size={24} className="text-brand-accent" />}
              title="Deterministic AI"
              desc="Mathematical scoring logic that guarantees consistent results."
            />
          </div>
        </section>
      </div>
    </main>
  );
}

function FeatureCard({ icon, title, desc }: { icon: React.ReactNode, title: string, desc: string }) {
  return (
    <div className="glass-aurora p-10 rounded-[2rem] group hover:-translate-y-2 transition-all duration-500 cursor-default">
      <div className="w-16 h-16 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 group-hover:bg-white/10 transition-all duration-500 shadow-inner">
        {icon}
      </div>
      <h3 className="text-2xl font-bold mb-4 font-display uppercase tracking-tight group-hover:text-brand-accent transition-colors">{title}</h3>
      <p className="text-brand-secondary text-base leading-relaxed font-sans">{desc}</p>
    </div>
  );
}
