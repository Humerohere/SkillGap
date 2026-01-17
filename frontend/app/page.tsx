"use client";

import React from 'react';
import Link from 'next/link';
import { Button } from '../components/ui';
import { motion } from 'framer-motion';
import { ArrowRight, Target, Zap, BarChart2, Layers } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useRouter } from 'next/navigation';

export default function LandingPage() {
  const { user } = useAuth();
  const router = useRouter();

  // If user is logged in, we might want to redirect them to dashboard, 
  // but for a landing page it's often better to let them choose to go to dashboard.
  // However, the "Get Started" button should go to dashboard if logged in.

  const handleGetStarted = () => {
    if (user) {
      router.push('/dashboard');
    } else {
      router.push('/register');
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 overflow-hidden">
      
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center px-4 pt-20">
        {/* Animated Backgrounds */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-indigo-600/20 rounded-full blur-[120px] animate-pulse" />
          <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-teal-500/10 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: '2s' }} />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-purple-600/10 rounded-full blur-[120px]" />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-8 backdrop-blur-sm">
              <span className="flex h-2 w-2 rounded-full bg-teal-400 animate-pulse"></span>
              <span className="text-sm text-slate-300 font-medium">The smartest way to upskill</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6">
              <span className="block text-white mb-2">Bridge the gap between</span>
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 via-purple-400 to-teal-400">
                skills and your dream job
              </span>
            </h1>
            
            <p className="text-xl text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed">
              Stop guessing what to learn next. SkillGap analyzes your current skills against real job requirements to build your personalized career roadmap.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button 
                size="lg" 
                onClick={handleGetStarted}
                className="w-full sm:w-auto min-w-[200px] shadow-indigo-500/25 shadow-xl"
              >
                {user ? 'Go to Dashboard' : 'Start Free Analysis'} <ArrowRight className="ml-2" size={20} />
              </Button>
              <Link href="/roles" className="w-full sm:w-auto">
                <Button variant="secondary" size="lg" className="w-full sm:w-auto">
                  Explore Roles
                </Button>
              </Link>
            </div>
          </motion.div>

          {/* Floating UI Elements (Mockups) */}
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="mt-20 relative mx-auto max-w-4xl"
          >
            <div className="relative bg-slate-900/80 backdrop-blur-xl border border-white/10 rounded-2xl p-2 shadow-2xl shadow-indigo-500/20">
              <div className="absolute -top-10 -right-10 w-24 h-24 bg-gradient-to-br from-teal-400 to-emerald-500 rounded-2xl rotate-12 blur-2xl opacity-40" />
              <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full blur-3xl opacity-40" />
              
              <img 
                src="https://placehold.co/1200x600/1e293b/ffffff?text=SkillGap+Dashboard+Preview" 
                alt="App Dashboard" 
                className="rounded-xl w-full h-auto border border-white/5"
              />
              
              {/* Floating Badge 1 */}
              <motion.div 
                animate={{ y: [0, -10, 0] }}
                transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                className="absolute -right-8 top-1/4 bg-slate-800/90 backdrop-blur-md p-4 rounded-xl border border-white/10 shadow-xl hidden md:block"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-emerald-500/20 flex items-center justify-center text-emerald-400">
                    <Target size={20} />
                  </div>
                  <div>
                    <p className="text-xs text-slate-400">Match Score</p>
                    <p className="text-lg font-bold text-white">85%</p>
                  </div>
                </div>
              </motion.div>

              {/* Floating Badge 2 */}
              <motion.div 
                animate={{ y: [0, 10, 0] }}
                transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 1 }}
                className="absolute -left-8 bottom-1/4 bg-slate-800/90 backdrop-blur-md p-4 rounded-xl border border-white/10 shadow-xl hidden md:block"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-indigo-500/20 flex items-center justify-center text-indigo-400">
                    <Zap size={20} />
                  </div>
                  <div>
                    <p className="text-xs text-slate-400">Skills Gained</p>
                    <p className="text-lg font-bold text-white">+12</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-32 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">How it works</h2>
            <p className="text-xl text-slate-400 max-w-2xl mx-auto">
              Three simple steps to clarify your career path and start learning what matters.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Layers,
                title: "Select a Role",
                desc: "Choose from 20+ curated roles in Tech, Data, and Design to see what the market demands.",
                color: "from-blue-500 to-cyan-500"
              },
              {
                icon: Target,
                title: "Check Your Skills",
                desc: "Input your current skills to instantly see where you stand against industry standards.",
                color: "from-indigo-500 to-purple-500"
              },
              {
                icon: BarChart2,
                title: "Get Your Roadmap",
                desc: "Receive a visual gap analysis and a curated list of resources to fill those gaps.",
                color: "from-fuchsia-500 to-pink-500"
              }
            ].map((feature, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.2 }}
                className="group relative p-8 rounded-3xl bg-slate-900/50 border border-white/5 hover:bg-slate-800/50 transition-all duration-300"
              >
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                  <feature.icon className="text-white" size={28} />
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">{feature.title}</h3>
                <p className="text-slate-400 leading-relaxed">
                  {feature.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-indigo-900/20 to-slate-950 pointer-events-none" />
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-8">
            Ready to accelerate your career?
          </h2>
          <p className="text-xl text-slate-400 mb-10">
            Join thousands of job seekers who are learning exactly what they need to land their dream role.
          </p>
          <Button 
            size="lg" 
            onClick={handleGetStarted}
            className="px-12 py-6 text-lg shadow-2xl shadow-indigo-500/30"
          >
            Start Your Free Analysis
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-white/5 bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 text-center text-slate-500">
          <p>&copy; {new Date().getFullYear()} SkillGap. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

