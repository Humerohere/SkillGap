"use client";

import React, { useState, useEffect, useMemo } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { ROLES, SKILLS, Skill } from '../../../lib/data';
import { SkillsService, ComparisonService } from '../../../lib/storage';
import { useAuth } from '../../../context/AuthContext';
import { Button, Card, Badge } from '../../../components/ui';
import { motion } from 'framer-motion';
import { Check, ArrowRight, AlertCircle } from 'lucide-react';

export default function SkillsInputPage() {
  const params = useParams();
  const router = useRouter();
  const { user } = useAuth();
  const roleId = params.roleId as string;
  
  const role = ROLES.find(r => r.id === roleId);
  
  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Load user's existing skills on mount
  useEffect(() => {
    if (user) {
      const existingSkills = SkillsService.getUserSkills(user.id);
      setSelectedSkills(existingSkills);
    }
  }, [user]);

  const toggleSkill = (skillId: string) => {
    setSelectedSkills(prev => 
      prev.includes(skillId) 
        ? prev.filter(id => id !== skillId)
        : [...prev, skillId]
    );
  };

  const handleSubmit = async () => {
    if (!user) {
      router.push('/login');
      return;
    }

    setIsSubmitting(true);
    try {
      // 1. Save user's skills globally
      SkillsService.updateUserSkills(user.id, selectedSkills);
      
      // 2. Create/Update comparison for this role
      const comparison = ComparisonService.saveComparison(user.id, roleId, selectedSkills);
      
      // 3. Redirect to analysis
      // Simulate small delay for UX
      await new Promise(resolve => setTimeout(resolve, 800));
      router.push(`/analysis/${comparison.id}`);
    } catch (error) {
      console.error(error);
      setIsSubmitting(false);
    }
  };

  // Group skills by category for easier selection
  const skillsByCategory = useMemo(() => {
    const grouped: Record<string, Skill[]> = {};
    SKILLS.forEach(skill => {
      if (!grouped[skill.category]) grouped[skill.category] = [];
      grouped[skill.category].push(skill);
    });
    return grouped;
  }, []);

  if (!role) return <div className="pt-24 text-center">Role not found</div>;

  return (
    <div className="min-h-screen pt-24 pb-24 px-4 sm:px-6 lg:px-8 relative">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="mb-10">
          <div className="flex items-center gap-3 mb-4">
            <Badge variant="outline">Step 2 of 3</Badge>
            <span className="text-slate-500 text-sm">Skills Assessment</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">
            What skills do you already have?
          </h1>
          <p className="text-lg text-slate-400">
            Select all the skills you currently possess. We'll compare these against the requirements for <span className="text-indigo-400 font-semibold">{role.name}</span>.
          </p>
        </div>

        {/* Skills Grid */}
        <div className="space-y-8">
          {Object.entries(skillsByCategory).map(([category, skills], catIndex) => (
            <motion.div 
              key={category}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: catIndex * 0.1 }}
            >
              <h3 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
                <span className="w-2 h-8 rounded-full bg-indigo-500 block" />
                {category}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                {skills.map((skill) => {
                  const isSelected = selectedSkills.includes(skill.id);
                  return (
                    <div
                      key={skill.id}
                      onClick={() => toggleSkill(skill.id)}
                      className={`
                        relative p-4 rounded-xl border cursor-pointer transition-all duration-200 group
                        ${isSelected 
                          ? 'bg-indigo-500/20 border-indigo-500/50 shadow-lg shadow-indigo-500/10' 
                          : 'bg-slate-900/50 border-white/5 hover:bg-slate-800 hover:border-white/10'
                        }
                      `}
                    >
                      <div className="flex items-start justify-between">
                        <div>
                          <h4 className={`font-medium mb-1 ${isSelected ? 'text-white' : 'text-slate-300 group-hover:text-white'}`}>
                            {skill.name}
                          </h4>
                          <span className="text-xs text-slate-500">{skill.difficulty}</span>
                        </div>
                        <div className={`
                          w-6 h-6 rounded-full border flex items-center justify-center transition-colors
                          ${isSelected 
                            ? 'bg-indigo-500 border-indigo-500 text-white' 
                            : 'border-slate-600 group-hover:border-slate-500'
                          }
                        `}>
                          {isSelected && <Check size={14} />}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Floating Action Bar */}
        <div className="fixed bottom-0 left-0 right-0 p-4 bg-slate-950/80 backdrop-blur-xl border-t border-white/10 z-30">
          <div className="max-w-5xl mx-auto flex items-center justify-between">
            <div className="hidden sm:block">
              <p className="text-slate-400 text-sm">
                <span className="text-white font-bold">{selectedSkills.length}</span> skills selected
              </p>
            </div>
            <div className="flex gap-4 w-full sm:w-auto">
              <Button 
                variant="ghost" 
                onClick={() => router.back()}
                className="flex-1 sm:flex-none"
              >
                Back
              </Button>
              <Button 
                onClick={handleSubmit} 
                isLoading={isSubmitting}
                className="flex-1 sm:flex-none min-w-[200px]"
              >
                Analyze Gap <ArrowRight size={18} className="ml-2" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

