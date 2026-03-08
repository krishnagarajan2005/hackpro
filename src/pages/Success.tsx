/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { CheckCircle, ArrowRight, Download, Share2 } from 'lucide-react';

export const Success: React.FC = () => {
  const { t } = useLanguage();
  const applicationId = `ASNA-${Math.floor(100000 + Math.random() * 900000)}`;

  const steps = [
    { label: t.success.timeline.submitted, status: 'completed', date: 'Today' },
    { label: t.success.timeline.review, status: 'current', date: 'Expected: 2-3 days' },
    { label: t.success.timeline.verification, status: 'pending', date: 'Pending' },
    { label: t.success.timeline.approved, status: 'pending', date: 'Pending' },
  ];

  return (
    <div className="max-w-3xl mx-auto px-4 py-20 text-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white dark:bg-[#122B4A] rounded-[40px] border border-gray-100 dark:border-white/5 p-12 shadow-2xl"
      >
        <div className="w-24 h-24 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center text-green-600 mx-auto mb-8">
          <CheckCircle size={56} />
        </div>

        <h1 className="text-4xl font-bold text-[#0A3D62] dark:text-[#ECF0F1] mb-4">{t.success.title}</h1>
        <p className="text-gray-500 dark:text-gray-400 mb-8">
          {t.success.id}: <span className="font-bold text-[#0A3D62] dark:text-[#ECF0F1]">{applicationId}</span>
        </p>

        <div className="flex flex-wrap justify-center gap-4 mb-12">
          <button className="px-6 py-3 bg-gray-50 dark:bg-white/5 rounded-2xl text-sm font-bold flex items-center gap-2 hover:bg-gray-100 transition-all">
            <Download size={18} /> Download Receipt
          </button>
          <button className="px-6 py-3 bg-gray-50 dark:bg-white/5 rounded-2xl text-sm font-bold flex items-center gap-2 hover:bg-gray-100 transition-all">
            <Share2 size={18} /> Share Status
          </button>
        </div>

        <div className="max-w-md mx-auto mb-12">
          <div className="relative">
            {steps.map((step, i) => (
              <div key={i} className="flex items-start gap-6 mb-8 last:mb-0">
                <div className="relative flex flex-col items-center">
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center z-10 ${
                    step.status === 'completed' ? 'bg-green-500 text-white' :
                    step.status === 'current' ? 'bg-blue-500 text-white' : 'bg-gray-200 dark:bg-white/10 text-gray-400'
                  }`}>
                    {step.status === 'completed' ? <CheckCircle size={14} /> : <div className="w-2 h-2 bg-current rounded-full" />}
                  </div>
                  {i < steps.length - 1 && (
                    <div className={`w-0.5 h-12 absolute top-6 ${
                      step.status === 'completed' ? 'bg-green-500' : 'bg-gray-200 dark:bg-white/10'
                    }`} />
                  )}
                </div>
                <div className="text-left">
                  <p className={`font-bold text-sm ${
                    step.status === 'pending' ? 'text-gray-400' : 'text-[#0A3D62] dark:text-[#ECF0F1]'
                  }`}>{step.label}</p>
                  <p className="text-[10px] text-gray-500 uppercase tracking-widest font-bold">{step.date}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <Link
          to="/dashboard"
          className="inline-flex items-center gap-2 px-10 py-4 bg-[#0A3D62] dark:bg-[#4DA3FF] text-white rounded-2xl font-bold hover:opacity-90 transition-all shadow-lg shadow-blue-900/20"
        >
          {t.success.backToDashboard} <ArrowRight size={20} />
        </Link>
      </motion.div>
    </div>
  );
};
