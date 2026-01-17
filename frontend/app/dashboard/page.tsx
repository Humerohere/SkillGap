"use client";

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useAuth } from '../../context/AuthContext';
import { ComparisonService, SavedComparison } from '../../lib/storage';
import { ROLES } from '../../lib/data';
import { Button, Card, Badge } from '../../components/ui';
import { motion } from 'framer-motion';
import { Plus, ArrowRight, Trash2, TrendingUp, Award, Target } from 'lucide-react';

export default function DashboardPage() {
  const { user } = useAuth();
  const [comparisons, setComparisons] = useState<SavedComparison[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (user) {
      const data = ComparisonService.getUserComparisons(user.id);
      setComparisons(data);
      setIsLoading(false);
    }
  }, [user]);

  const handleDelete = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    e.stopPropagation();
    if (confirm('Are you sure you want to delete this analysis?')) {
      ComparisonService.deleteComparison(id);
      setComparisons(prev => prev.filter(c => c.id !== id));
    }
  };

  if (!user) return null; // Auth guard handles redirect

  return (
    <div className="min-h-screen pt-24 pb-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        
        {/* Welcome Section */}
        <div className="mb-10">
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">
            Hello, {user.name.split(' ')[0]} 👋
          </h1>
          <p className="text-slate-400">
            Here's an overview of your career goals and skill progress.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <Card className="p-6 flex items-center gap-4 bg-gradient-to-br from-indigo-900/40 to-slate-900/40">
            <div className="w-12 h-12 rounded-full bg-indigo-500/20 flex items-center justify-center text-indigo-400">
              <Target size={24} />
            </div>
            <div>
              <p className="text-slate-400 text-sm">Roles Analyzed</p>
              <p className="text-2xl font-bold text-white">{comparisons.length}</p>
            </div>
          </Card>
          
          <Card className="p-6 flex items-center gap-4 bg-gradient-to-br from-teal-900/40 to-slate-900/40">
            <div className="w-12 h-12 rounded-full bg-teal-500/20 flex items-center justify-center text-teal-400">
              <Award size={24} />
            </div>
            <div>
              <p className="text-slate-400 text-sm">Top Match</p>
              <p className="text-2xl font-bold text-white">
                {comparisons.length > 0 
                  ? `${Math.max(...comparisons.map(c => c.percentageMatch))}%` 
                  : '0%'}
              </p>
            </div>
          </Card>

          <Card className="p-6 flex items-center gap-4 bg-gradient-to-br from-purple-900/40 to-slate-900/40">
            <div className="w-12 h-12 rounded-full bg-purple-500/20 flex items-center justify-center text-purple-400">
              <TrendingUp size={24} />
            </div>
            <div>
              <p className="text-slate-400 text-sm">Active Goals</p>
              <p className="text-2xl font-bold text-white">{comparisons.length}</p>
            </div>
          </Card>
        </div>

        {/* Comparisons List */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-white">Your Analyses</h2>
          <Link href="/roles">
            <Button size="sm">
              <Plus size={16} className="mr-2" /> Analyze New Role
            </Button>
          </Link>
        </div>

        {comparisons.length === 0 ? (
          <Card className="p-12 text-center border-dashed border-2 border-slate-800 bg-transparent">
            <div className="w-16 h-16 bg-slate-800/50 rounded-full flex items-center justify-center mx-auto mb-4">
              <Target className="text-slate-500" size={32} />
            </div>
            <h3 className="text-lg font-medium text-white mb-2">No analyses yet</h3>
            <p className="text-slate-400 mb-6 max-w-md mx-auto">
              Start by selecting a target role to see where your skills stand and what you need to learn next.
            </p>
            <Link href="/roles">
              <Button>Explore Roles</Button>
            </Link>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {comparisons.map((comp, index) => {
              const role = ROLES.find(r => r.id === comp.roleId);
              if (!role) return null;

              return (
                <motion.div
                  key={comp.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Link href={`/analysis/${comp.id}`}>
                    <Card className="h-full hover:bg-slate-800/50 transition-all group relative overflow-hidden">
                      <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-indigo-500 to-teal-500" />
                      
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <h3 className="text-lg font-bold text-white group-hover:text-indigo-400 transition-colors">
                            {role.name}
                          </h3>
                          <span className="text-xs text-slate-500">
                            Updated {new Date(comp.updatedAt).toLocaleDateString()}
                          </span>
                        </div>
                        <button
                          onClick={(e) => handleDelete(e, comp.id)}
                          className="text-slate-600 hover:text-red-400 transition-colors p-1"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>

                      <div className="mb-6">
                        <div className="flex justify-between text-sm mb-2">
                          <span className="text-slate-400">Match Score</span>
                          <span className="text-white font-bold">{comp.percentageMatch}%</span>
                        </div>
                        <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-gradient-to-r from-indigo-500 to-teal-500 transition-all duration-1000"
                            style={{ width: `${comp.percentageMatch}%` }}
                          />
                        </div>
                      </div>

                      <div className="flex items-center justify-between text-sm">
                        <Badge variant={comp.percentageMatch > 70 ? 'success' : 'warning'}>
                          {comp.percentageMatch > 70 ? 'On Track' : 'Gap Identified'}
                        </Badge>
                        <span className="flex items-center text-indigo-400 font-medium group-hover:translate-x-1 transition-transform">
                          View Details <ArrowRight size={14} className="ml-1" />
                        </span>
                      </div>
                    </Card>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

