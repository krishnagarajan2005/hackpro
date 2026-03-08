/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Search, Bot, FileText, CheckCircle, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export const HowItWorks: React.FC = () => {
  const steps = [
    {
      title: 'Discovery',
      desc: 'Browse through our extensive database of central and state government schemes or use our AI search.',
      icon: <Search className="text-blue-500" />,
    },
    {
      title: 'AI Consultation',
      desc: 'Chat with our AI assistant to check your eligibility based on your age, income, and location.',
      icon: <Bot className="text-teal-500" />,
    },
    {
      title: 'Guided Application',
      desc: 'Apply for schemes with step-by-step guidance from our AI, ensuring all documents are correct.',
      icon: <FileText className="text-orange-500" />,
    },
    {
      title: 'Real-time Tracking',
      desc: 'Monitor your application status from submission to approval through your personal dashboard.',
      icon: <CheckCircle className="text-green-500" />,
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-20">
      <div className="text-center mb-20">
        <h1 className="text-4xl md:text-5xl font-bold text-[#0A3D62] dark:text-[#ECF0F1] mb-6">How It Works</h1>
        <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
          Our platform simplifies the complex world of government schemes using advanced AI technology.
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
        {steps.map((step, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="relative p-8 bg-white dark:bg-[#122B4A] rounded-3xl border border-gray-100 dark:border-white/5 shadow-sm"
          >
            <div className="w-12 h-12 bg-gray-50 dark:bg-white/5 rounded-2xl flex items-center justify-center mb-6">
              {step.icon}
            </div>
            <div className="absolute top-8 right-8 text-4xl font-bold text-gray-100 dark:text-white/5">0{i + 1}</div>
            <h3 className="text-xl font-bold text-[#0A3D62] dark:text-[#ECF0F1] mb-3">{step.title}</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{step.desc}</p>
          </motion.div>
        ))}
      </div>

      <div className="bg-[#0A3D62] rounded-[40px] p-12 text-white text-center">
        <h2 className="text-3xl font-bold mb-6">Ready to get started?</h2>
        <p className="text-blue-100 mb-10 max-w-xl mx-auto">
          Join thousands of citizens who have successfully accessed government benefits through ASNA.
        </p>
        <Link
          to="/assistant"
          className="inline-flex items-center gap-2 px-10 py-4 bg-[#17A589] text-white rounded-full font-bold hover:bg-[#148F77] transition-all"
        >
          Start AI Consultation <ArrowRight size={20} />
        </Link>
      </div>
    </div>
  );
};
