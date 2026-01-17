"use client";

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { ROLES } from '../../lib/data';
import { Card, Badge, Input } from '../../components/ui';
import { motion } from 'framer-motion';
import { Search, Briefcase, Code, Database, PenTool, TrendingUp, Smartphone, Server } from 'lucide-react';

const CATEGORIES = ['All', 'Frontend', 'Backend', 'Data', 'Design', 'Business'];

const CategoryIcon = ({ category }: { category: string }) => {
  switch (category) {
    case 'Frontend': return <Code size={18} />;
    case 'Backend': return <Server size={18} />;
    case 'Data': return <Database size={18} />;
    case 'Design': return <PenTool size={18} />;
    case 'Business': return <TrendingUp size={18} />;
    case 'Mobile': return <Smartphone size={18} />;
    default: return <Briefcase size={18} />;
  }
};

export default function RoleSelectionPage() {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredRoles = useMemo(() => {
    return ROLES.filter(role => {
      const matchesSearch = role.name.toLowerCase().includes(search.toLowerCase()) || 
                            role.description.toLowerCase().includes(search.toLowerCase());
      const matchesCategory = selectedCategory === 'All' || role.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [search, selectedCategory]);

  return (
    <div className="min-h-screen pt-24 pb-12 px-4 sm:px-6 lg:px-8 relative">
      {/* Background */}
      <div className="absolute top-0 left-0 w-full h-96 bg-gradient-to-b from-indigo-900/20 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-12">
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-bold text-white mb-4"
          >
            Choose Your Target Role
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-slate-400 max-w-2xl mx-auto"
          >
            Select a role to analyze your skill gap and get a personalized learning roadmap.
          </motion.p>
        </div>

        {/* Filters */}
        <div className="flex flex-col md:flex-row gap-6 mb-10 items-center justify-between">
          <div className="flex gap-2 overflow-x-auto pb-2 w-full md:w-auto no-scrollbar">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
                  selectedCategory === cat
                    ? 'bg-indigo-500 text-white shadow-lg shadow-indigo-500/25'
                    : 'bg-slate-800/50 text-slate-400 hover:bg-slate-800 hover:text-white border border-white/5'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
          
          <div className="w-full md:w-72 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
            <input
              type="text"
              placeholder="Search roles..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-slate-900/50 border border-slate-700 rounded-xl pl-10 pr-4 py-2.5 text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
            />
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredRoles.map((role, index) => (
            <motion.div
              key={role.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <Link href={`/roles/${role.id}/skills`}>
                <Card className="h-full hover:bg-slate-800/50 hover:border-indigo-500/30 transition-all group cursor-pointer relative overflow-hidden">
                  {role.isPopular && (
                    <div className="absolute top-4 right-4">
                      <Badge variant="warning" className="shadow-lg shadow-amber-500/10">Popular</Badge>
                    </div>
                  )}
                  
                  <div className="mb-4">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500/20 to-purple-500/20 flex items-center justify-center text-indigo-400 mb-4 group-hover:scale-110 transition-transform duration-300">
                      <CategoryIcon category={role.category} />
                    </div>
                    <h3 className="text-xl font-bold text-white mb-2 group-hover:text-indigo-400 transition-colors">
                      {role.name}
                    </h3>
                    <p className="text-slate-400 text-sm line-clamp-2 mb-4">
                      {role.description}
                    </p>
                  </div>

                  <div className="flex items-center justify-between text-sm text-slate-500 border-t border-white/5 pt-4">
                    <span className="flex items-center gap-1">
                      <Briefcase size={14} />
                      {role.requiredSkillIds.length} Skills
                    </span>
                    {role.salaryRange && (
                      <span className="text-slate-400 font-medium">
                        {role.salaryRange}
                      </span>
                    )}
                  </div>
                </Card>
              </Link>
            </motion.div>
          ))}
        </div>

        {filteredRoles.length === 0 && (
          <div className="text-center py-20">
            <div className="w-16 h-16 bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="text-slate-500" size={24} />
            </div>
            <h3 className="text-lg font-medium text-white mb-2">No roles found</h3>
            <p className="text-slate-400">Try adjusting your search or category filter.</p>
          </div>
        )}
      </div>
    </div>
  );
}

