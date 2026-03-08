/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';
import { SCHEMES } from '../constants';
import { Search, Filter, Calendar, ArrowRight, Bookmark, BookmarkCheck } from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const Schemes: React.FC = () => {
  const { t } = useLanguage();
  const { savedSchemes, toggleSaveScheme } = useAuth();
  const [filter, setFilter] = useState<'All' | 'Central' | 'State' | 'Saved'>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredSchemes = SCHEMES.filter((scheme) => {
    const matchesFilter =
      filter === 'All' ||
      (filter === 'Central' && scheme.category === 'Central') ||
      (filter === 'State' && scheme.category === 'State') ||
      (filter === 'Saved' && savedSchemes.includes(scheme.id));

    const matchesSearch =
      scheme.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      scheme.description.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesFilter && matchesSearch;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
        <div>
          <h1 className="text-3xl font-bold text-[#0A3D62] dark:text-[#ECF0F1] mb-2">{t.schemes.title}</h1>
          <p className="text-gray-600 dark:text-gray-400">Discover and apply for benefits you are entitled to.</p>
        </div>

        <div className="relative w-full md:w-96">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
          <input
            type="text"
            placeholder="Search schemes..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-3 bg-white dark:bg-[#122B4A] border border-gray-200 dark:border-white/10 rounded-2xl focus:ring-2 focus:ring-[#0A3D62] outline-none transition-all"
          />
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-2 mb-8">
        {(['All', 'Central', 'State', 'Saved'] as const).map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={cn(
              "px-6 py-2 rounded-full text-sm font-medium transition-all",
              filter === f
                ? "bg-[#0A3D62] dark:bg-[#4DA3FF] text-white shadow-md"
                : "bg-white dark:bg-[#122B4A] text-gray-600 dark:text-gray-400 border border-gray-200 dark:border-white/10 hover:bg-gray-50 dark:hover:bg-white/5"
            )}
          >
            {f === 'All' ? t.schemes.filterAll : f === 'Central' ? t.schemes.filterCentral : f === 'State' ? t.schemes.filterState : t.schemes.filterSaved}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        <AnimatePresence mode="popLayout">
          {filteredSchemes.map((scheme) => (
            <motion.div
              key={scheme.id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              whileHover={{ y: -4 }}
              className="group bg-white dark:bg-[#122B4A] rounded-3xl border border-gray-100 dark:border-white/5 p-6 shadow-sm hover:shadow-xl transition-all flex flex-col"
            >
              <div className="flex justify-between items-start mb-4">
                <span className={cn(
                  "px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider",
                  scheme.category === 'Central'
                    ? "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300"
                    : "bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-300"
                )}>
                  {scheme.category}
                </span>
                <button
                  onClick={() => toggleSaveScheme(scheme.id)}
                  className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-white/5 transition-colors"
                >
                  {savedSchemes.includes(scheme.id) ? (
                    <BookmarkCheck className="text-[#17A589]" size={20} />
                  ) : (
                    <Bookmark className="text-gray-400" size={20} />
                  )}
                </button>
              </div>

              <h3 className="text-xl font-bold text-[#0A3D62] dark:text-[#ECF0F1] mb-3 line-clamp-2">
                {scheme.name}
              </h3>

              <p className="text-sm text-gray-600 dark:text-gray-400 mb-6 line-clamp-3 flex-grow">
                {scheme.benefit}
              </p>

              <div className="space-y-3 mb-6">
                <div className="flex items-center gap-2 text-xs text-gray-500">
                  <Calendar size={14} />
                  <span>{t.schemes.deadline}: {scheme.deadline}</span>
                </div>
              </div>

              <div className="flex gap-3">
                <Link
                  to={`/scheme/${scheme.id}`}
                  className="flex-1 px-4 py-2 text-center text-sm font-semibold text-[#0A3D62] dark:text-[#4DA3FF] border border-[#0A3D62] dark:border-[#4DA3FF] rounded-xl hover:bg-[#0A3D62] hover:text-white dark:hover:bg-[#4DA3FF] dark:hover:text-white transition-all"
                >
                  {t.schemes.viewDetails}
                </Link>
                <Link
                  to={`/apply/${scheme.id}`}
                  className="flex-1 px-4 py-2 text-center text-sm font-semibold bg-[#17A589] text-white rounded-xl hover:bg-[#148F77] transition-all shadow-lg shadow-teal-900/10"
                >
                  {t.schemes.apply}
                </Link>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {filteredSchemes.length === 0 && (
        <div className="text-center py-20">
          <div className="text-gray-400 mb-4">No schemes found matching your criteria.</div>
          <button
            onClick={() => {setFilter('All'); setSearchQuery('');}}
            className="text-[#0A3D62] dark:text-[#4DA3FF] font-semibold underline"
          >
            Clear all filters
          </button>
        </div>
      )}
    </div>
  );
};
