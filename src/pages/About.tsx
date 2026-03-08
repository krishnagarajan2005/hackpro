/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Shield, Users, Globe, Zap } from 'lucide-react';

export const About: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 py-20">
      <div className="text-center mb-20">
        <h1 className="text-4xl md:text-5xl font-bold text-[#0A3D62] dark:text-[#ECF0F1] mb-6">About ASNA</h1>
        <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
          Autonomous Scheme Navigator Agent (ASNA) is a national-level digital governance platform designed to intelligently guide citizens through government schemes.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-16 items-center mb-32">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-8"
        >
          <h2 className="text-3xl font-bold text-[#0A3D62] dark:text-[#ECF0F1]">Our Mission</h2>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            Our mission is to bridge the gap between government schemes and the citizens who need them. By leveraging advanced AI, we ensure that every citizen can easily discover, understand, and apply for the benefits they are entitled to, regardless of their location or language.
          </p>
          <div className="grid grid-cols-2 gap-8">
            <div>
              <div className="text-3xl font-bold text-[#0A3D62] dark:text-[#4DA3FF] mb-1">500+</div>
              <div className="text-xs text-gray-500 uppercase tracking-widest font-bold">Verified Schemes</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-[#0A3D62] dark:text-[#4DA3FF] mb-1">2M+</div>
              <div className="text-xs text-gray-500 uppercase tracking-widest font-bold">Citizens Served</div>
            </div>
          </div>
        </motion.div>
        <div className="relative">
          <div className="bg-gradient-to-br from-[#0A3D62] to-[#17A589] rounded-[40px] p-12 text-white shadow-2xl relative z-10">
            <h3 className="text-2xl font-bold mb-6">Built for Trust</h3>
            <p className="text-blue-100 mb-8 leading-relaxed">
              We prioritize data privacy and security, ensuring that all citizen information is handled with the highest standards of government security protocols.
            </p>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center">
                <Shield size={24} />
              </div>
              <div>
                <div className="text-sm font-bold">Secure Infrastructure</div>
                <div className="text-[10px] text-blue-200 uppercase tracking-widest">Government Standard</div>
              </div>
            </div>
          </div>
          <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-blue-400/10 rounded-full blur-3xl -z-10" />
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-12">
        {[
          {
            title: 'Transparency',
            desc: 'Every step of the application process is clear and trackable.',
            icon: <Zap className="text-yellow-500" />,
          },
          {
            title: 'Accessibility',
            desc: 'Designed for everyone, with multi-lingual and screen-reader support.',
            icon: <Globe className="text-teal-500" />,
          },
          {
            title: 'Inclusivity',
            desc: 'Reaching citizens in both rural and urban areas across the nation.',
            icon: <Users className="text-blue-500" />,
          },
        ].map((item, i) => (
          <div key={i} className="text-center">
            <div className="w-16 h-16 bg-gray-50 dark:bg-white/5 rounded-3xl flex items-center justify-center mx-auto mb-6">
              {item.icon}
            </div>
            <h3 className="text-xl font-bold text-[#0A3D62] dark:text-[#ECF0F1] mb-3">{item.title}</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{item.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
};
