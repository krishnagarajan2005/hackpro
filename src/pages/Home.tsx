/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { ArrowRight, Shield, Zap, Globe, CheckCircle } from 'lucide-react';

export const Home: React.FC = () => {
  const { t } = useLanguage();

  return (
    <div className="relative overflow-hidden">
      {/* Hero Section */}
      <section className="relative pt-20 pb-32 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-5xl md:text-7xl font-bold text-[#0A3D62] dark:text-[#ECF0F1] mb-6 tracking-tight">
              {t.home.heroTitle}
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto mb-10 leading-relaxed">
              {t.home.heroSubtitle}
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to="/assistant"
                className="px-8 py-4 bg-[#0A3D62] dark:bg-[#4DA3FF] text-white rounded-full font-semibold flex items-center gap-2 hover:opacity-90 transition-all shadow-lg shadow-blue-900/20"
              >
                {t.home.getStarted} <ArrowRight size={20} />
              </Link>
              <Link
                to="/schemes"
                className="px-8 py-4 bg-white dark:bg-white/10 text-[#0A3D62] dark:text-[#ECF0F1] border border-gray-200 dark:border-white/10 rounded-full font-semibold hover:bg-gray-50 dark:hover:bg-white/5 transition-all"
              >
                {t.home.explore}
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Decorative elements */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10 pointer-events-none">
          <div className="absolute top-20 left-10 w-64 h-64 bg-blue-400/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-10 w-96 h-96 bg-teal-400/10 rounded-full blur-3xl" />
        </div>
      </section>

      {/* Stats/Trust Section */}
      <section className="py-16 bg-white/40 dark:bg-black/20 backdrop-blur-sm border-y border-gray-200 dark:border-white/5">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { label: 'Active Schemes', value: '500+' },
            { label: 'Citizens Assisted', value: '2M+' },
            { label: 'Success Rate', value: '98%' },
            { label: 'Languages', value: '12+' },
          ].map((stat, i) => (
            <div key={i} className="text-center">
              <div className="text-3xl font-bold text-[#0A3D62] dark:text-[#4DA3FF] mb-1">{stat.value}</div>
              <div className="text-sm text-gray-500 dark:text-gray-400 uppercase tracking-wider">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-[#0A3D62] dark:text-[#ECF0F1] mb-4">
              Why Choose Our Platform?
            </h2>
            <p className="text-gray-600 dark:text-gray-400">
              Designed for transparency, accessibility, and speed.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: 'Intelligent Matching',
                desc: 'Our AI analyzes your profile to find schemes you are actually eligible for.',
                icon: <Zap className="text-yellow-500" />,
              },
              {
                title: 'Secure & Private',
                desc: 'Your data is encrypted and handled with the highest government security standards.',
                icon: <Shield className="text-blue-500" />,
              },
              {
                title: 'Multi-lingual Support',
                desc: 'Access information in your preferred language for better understanding.',
                icon: <Globe className="text-teal-500" />,
              },
            ].map((feature, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -5 }}
                className="p-8 bg-white dark:bg-[#122B4A] rounded-3xl border border-gray-100 dark:border-white/5 shadow-sm"
              >
                <div className="w-12 h-12 bg-gray-50 dark:bg-white/5 rounded-2xl flex items-center justify-center mb-6">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-[#0A3D62] dark:text-[#ECF0F1] mb-3">{feature.title}</h3>
                <p className="text-gray-600 dark:text-gray-400 leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works preview */}
      <section className="py-24 px-4 bg-[#0A3D62] text-white overflow-hidden relative">
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-8">Ready to find your scheme?</h2>
              <div className="space-y-6">
                {[
                  'Chat with our AI Assistant to check eligibility',
                  'Browse through hundreds of central and state schemes',
                  'Apply seamlessly with guided step-by-step assistance',
                  'Track your application status in real-time',
                ].map((step, i) => (
                  <div key={i} className="flex items-start gap-4">
                    <div className="w-6 h-6 bg-[#17A589] rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <CheckCircle size={14} />
                    </div>
                    <p className="text-lg text-blue-100">{step}</p>
                  </div>
                ))}
              </div>
              <Link
                to="/assistant"
                className="mt-10 inline-block px-8 py-4 bg-[#17A589] text-white rounded-full font-semibold hover:bg-[#148F77] transition-all"
              >
                Start AI Consultation
              </Link>
            </div>
            <div className="relative">
              <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl p-8 shadow-2xl">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 bg-[#4DA3FF] rounded-full" />
                  <div>
                    <div className="text-sm font-bold">AI Assistant</div>
                    <div className="text-[10px] text-blue-200 uppercase tracking-widest">Online</div>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="bg-white/5 p-4 rounded-2xl rounded-tl-none max-w-[80%]">
                    Hello! I can help you find government schemes. What is your age?
                  </div>
                  <div className="bg-[#4DA3FF] p-4 rounded-2xl rounded-tr-none ml-auto max-w-[80%] text-white">
                    I am 24 years old.
                  </div>
                  <div className="bg-white/5 p-4 rounded-2xl rounded-tl-none max-w-[80%]">
                    Great! And what is your annual family income?
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-blue-500/10 to-transparent" />
      </section>
    </div>
  );
};
