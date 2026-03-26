"use client";

import React, { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { ComparisonService, SavedComparison } from '@/lib/storage';
import { ROLES, SKILLS, Skill } from '@/lib/data';
import { Button, Card, Badge, Modal } from '@/components/ui';
import { motion } from 'framer-motion';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { CheckCircle, XCircle, ExternalLink, Clock, BarChart2, BookOpen, Share2, Download, AlertCircle, ArrowRight } from 'lucide-react';

export default function AnalysisPage() {
  const params = useParams();
  const router = useRouter();
  const comparisonId = params.comparisonId as string;
  
  const [comparison, setComparison] = useState<SavedComparison | null>(null);
  const [selectedSkill, setSelectedSkill] = useState<Skill | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    const data = ComparisonService.getComparison(comparisonId);
    if (data) {
      setComparison(data);
    } else {
      // Handle not found
      router.push('/dashboard');
    }
  }, [comparisonId, router]);

  if (!comparison) return <div className="pt-24 text-center">Loading analysis...</div>;

  const role = ROLES.find(r => r.id === comparison.roleId);
  if (!role) return null;

  // Calculate skills
  const requiredSkills = role.requiredSkillIds.map(id => SKILLS.find(s => s.id === id)).filter(Boolean) as Skill[];
  const userSkills = comparison.skillIds;
  
  const matchedSkills = requiredSkills.filter(s => userSkills.includes(s.id));
  const missingSkills = requiredSkills.filter(s => !userSkills.includes(s.id));
  
  const matchPercentage = comparison.percentageMatch;

  // Chart Data
  const chartData = [
    { name: 'Matched', value: matchedSkills.length, color: '#10b981' }, // Emerald-500
    { name: 'Missing', value: missingSkills.length, color: '#ef4444' }, // Red-500
  ];

  const handleSkillClick = (skill: Skill) => {
    setSelectedSkill(skill);
    setIsModalOpen(true);
  };

  return (
    <div className="min-h-screen pt-24 pb-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <Badge variant="outline">Analysis Result</Badge>
              <span className="text-slate-500 text-sm">Generated on {new Date(comparison.updatedAt).toLocaleDateString()}</span>
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">
              {role.name} Gap Analysis
            </h1>
            <p className="text-slate-400">
              You have <span className="text-white font-semibold">{matchedSkills.length}</span> out of <span className="text-white font-semibold">{requiredSkills.length}</span> required skills.
            </p>
          </div>
          <div className="flex gap-3">
            <Button variant="secondary" onClick={() => router.push('/dashboard')}>
              Dashboard
            </Button>
            <Button onClick={() => router.push(`/roles/${role.id}/skills`)}>
              Update Skills
            </Button>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Left Column: Visuals & Stats */}
          <div className="lg:col-span-1 space-y-6">
            {/* Score Card */}
            <Card className="text-center py-8 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-b from-indigo-500/5 to-transparent pointer-events-none" />
              <h3 className="text-lg font-medium text-slate-400 mb-6">Match Score</h3>
              
              <div className="relative w-48 h-48 mx-auto mb-6">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={chartData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={80}
                      paddingAngle={5}
                      dataKey="value"
                      stroke="none"
                    >
                      {chartData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>
                <div className="absolute inset-0 flex items-center justify-center flex-col">
                  <span className="text-4xl font-bold text-white">{matchPercentage}%</span>
                  <span className="text-xs text-slate-500 uppercase tracking-wider">Match</span>
                </div>
              </div>

              <div className="flex justify-center gap-6 text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-emerald-500" />
                  <span className="text-slate-300">{matchedSkills.length} Have</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500" />
                  <span className="text-slate-300">{missingSkills.length} Need</span>
                </div>
              </div>
            </Card>

            {/* Quick Stats */}
            <Card className="p-6">
              <h3 className="text-lg font-semibold text-white mb-4">Role Insights</h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center py-2 border-b border-white/5">
                  <span className="text-slate-400">Salary Range</span>
                  <span className="text-white font-medium">{role.salaryRange}</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-white/5">
                  <span className="text-slate-400">Est. Learning Time</span>
                  <span className="text-white font-medium">~{missingSkills.length * 2} weeks</span>
                </div>
                <div className="flex justify-between items-center py-2">
                  <span className="text-slate-400">Difficulty</span>
                  <span className="text-white font-medium">Intermediate</span>
                </div>
              </div>
            </Card>
          </div>

          {/* Right Column: Skills Lists */}
          <div className="lg:col-span-2 space-y-8">
            
            {/* Missing Skills (Priority) */}
            <div>
              <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                <AlertCircle className="text-red-400" />
                Skills to Learn ({missingSkills.length})
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {missingSkills.map((skill, index) => (
                  <motion.div
                    key={skill.id}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                    onClick={() => handleSkillClick(skill)}
                  >
                    <Card className="h-full hover:bg-slate-800/80 cursor-pointer transition-all border-l-4 border-l-red-500 group">
                      <div className="flex justify-between items-start mb-2">
                        <h4 className="font-semibold text-white group-hover:text-red-400 transition-colors">
                          {skill.name}
                        </h4>
                        <Badge variant="outline" className="text-xs">{skill.difficulty}</Badge>
                      </div>
                      <p className="text-sm text-slate-400 line-clamp-2 mb-3">
                        {skill.description}
                      </p>
                      <div className="flex items-center text-xs text-indigo-400 font-medium">
                        View Resources <ArrowRight size={12} className="ml-1 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </Card>
                  </motion.div>
                ))}
                {missingSkills.length === 0 && (
                  <div className="col-span-full p-8 text-center bg-emerald-500/10 rounded-2xl border border-emerald-500/20">
                    <CheckCircle className="w-12 h-12 text-emerald-500 mx-auto mb-3" />
                    <h4 className="text-xl font-bold text-white mb-1">You're Ready!</h4>
                    <p className="text-emerald-200/80">You have all the required skills for this role.</p>
                  </div>
                )}
              </div>
            </div>

            {/* Matched Skills */}
            <div>
              <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                <CheckCircle className="text-emerald-400" />
                Skills You Have ({matchedSkills.length})
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {matchedSkills.map((skill) => (
                  <div key={skill.id} className="p-4 rounded-xl bg-slate-900/30 border border-white/5 flex items-center justify-between opacity-75">
                    <span className="font-medium text-slate-300">{skill.name}</span>
                    <CheckCircle size={16} className="text-emerald-500" />
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Skill Detail Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={selectedSkill?.name || ''}
      >
        {selectedSkill && (
          <div className="space-y-6">
            <div>
              <p className="text-slate-300 leading-relaxed">
                {selectedSkill.description}
              </p>
            </div>

            <div className="flex gap-4">
              <div className="bg-slate-800/50 p-3 rounded-lg flex-1">
                <span className="text-xs text-slate-500 block mb-1">Difficulty</span>
                <span className="font-medium text-white">{selectedSkill.difficulty}</span>
              </div>
              <div className="bg-slate-800/50 p-3 rounded-lg flex-1">
                <span className="text-xs text-slate-500 block mb-1">Est. Time</span>
                <span className="font-medium text-white">{selectedSkill.learningTime}</span>
              </div>
            </div>

            <div>
              <h4 className="font-semibold text-white mb-3 flex items-center gap-2">
                <BookOpen size={18} className="text-indigo-400" />
                Recommended Resources
              </h4>
              <div className="space-y-3">
                {selectedSkill.resources.map((resource, idx) => (
                  <a
                    key={idx}
                    href={resource.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block p-3 rounded-lg bg-slate-800 hover:bg-slate-700 transition-colors border border-white/5 hover:border-indigo-500/30 group"
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="text-xs text-indigo-400 font-medium mb-0.5 block">{resource.type}</span>
                        <span className="text-slate-200 font-medium group-hover:text-white">{resource.title}</span>
                      </div>
                      <ExternalLink size={16} className="text-slate-500 group-hover:text-white" />
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}

