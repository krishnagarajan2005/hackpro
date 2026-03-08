/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';
import { SCHEMES } from '../constants';
import {
  LayoutDashboard,
  FileText,
  Bookmark,
  Bell,
  Settings,
  Clock,
  CheckCircle,
  AlertCircle,
  ArrowRight,
  ExternalLink
} from 'lucide-react';
import { Link } from 'react-router-dom';

export const Dashboard: React.FC = () => {
  const { t } = useLanguage();
  const { user, applications, savedSchemes } = useAuth();

  const savedSchemesData = SCHEMES.filter(s => savedSchemes.includes(s.id));

  const stats = [
    { label: 'Applications', value: applications.length, icon: <FileText className="text-blue-500" /> },
    { label: 'Saved Schemes', value: savedSchemes.length, icon: <Bookmark className="text-teal-500" /> },
    { label: 'Notifications', value: 3, icon: <Bell className="text-orange-500" /> },
    { label: 'Profile Score', value: '85%', icon: <CheckCircle className="text-green-500" /> },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 flex flex-col md:flex-row gap-8">
      {/* Sidebar */}
      <aside className="w-full md:w-64 flex-shrink-0">
        <div className="bg-white dark:bg-[#122B4A] rounded-3xl border border-gray-100 dark:border-white/5 p-6 shadow-sm sticky top-24">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-12 h-12 bg-[#0A3D62] dark:bg-[#4DA3FF] rounded-2xl flex items-center justify-center text-white font-bold text-xl">
              {user?.fullName.charAt(0)}
            </div>
            <div>
              <h2 className="font-bold text-[#0A3D62] dark:text-[#ECF0F1] leading-tight">{user?.fullName}</h2>
              <p className="text-xs text-gray-500">{user?.district}, {user?.state}</p>
            </div>
          </div>

          <nav className="space-y-2">
            {[
              { name: t.dashboard.title, icon: <LayoutDashboard size={18} />, active: true },
              { name: t.dashboard.myApplications, icon: <FileText size={18} /> },
              { name: t.dashboard.savedSchemes, icon: <Bookmark size={18} /> },
              { name: t.dashboard.documents, icon: <FileText size={18} /> },
              { name: t.dashboard.notifications, icon: <Bell size={18} /> },
              { name: t.dashboard.settings, icon: <Settings size={18} /> },
            ].map((item, i) => (
              <button
                key={i}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                  item.active
                    ? 'bg-[#0A3D62] text-white shadow-md'
                    : 'text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-white/5'
                }`}
              >
                {item.icon}
                {item.name}
              </button>
            ))}
          </nav>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 space-y-8">
        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-white dark:bg-[#122B4A] p-6 rounded-3xl border border-gray-100 dark:border-white/5 shadow-sm"
            >
              <div className="w-10 h-10 bg-gray-50 dark:bg-white/5 rounded-xl flex items-center justify-center mb-4">
                {stat.icon}
              </div>
              <div className="text-2xl font-bold text-[#0A3D62] dark:text-[#ECF0F1]">{stat.value}</div>
              <div className="text-xs text-gray-500 uppercase tracking-wider font-bold">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Applications Section */}
        <section>
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-bold text-[#0A3D62] dark:text-[#ECF0F1]">{t.dashboard.myApplications}</h3>
            <button className="text-sm font-bold text-[#17A589] hover:underline">View All</button>
          </div>

          <div className="space-y-4">
            {applications.length > 0 ? (
              applications.map((app) => {
                const scheme = SCHEMES.find(s => s.id === app.schemeId);
                return (
                  <div key={app.id} className="bg-white dark:bg-[#122B4A] p-6 rounded-3xl border border-gray-100 dark:border-white/5 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-blue-50 dark:bg-blue-900/20 rounded-2xl flex items-center justify-center text-blue-600">
                        <FileText size={24} />
                      </div>
                      <div>
                        <h4 className="font-bold text-[#0A3D62] dark:text-[#ECF0F1]">{scheme?.name}</h4>
                        <p className="text-xs text-gray-500">ID: {app.id} • Submitted on {new Date(app.date).toLocaleDateString()}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-6">
                      <div className="flex items-center gap-2">
                        <div className={`w-2 h-2 rounded-full ${
                          app.status === 'Approved' ? 'bg-green-500' : 'bg-yellow-500'
                        }`} />
                        <span className="text-sm font-bold text-gray-700 dark:text-gray-300">{app.status}</span>
                      </div>
                      <Link
                        to={`/success`}
                        className="p-2 bg-gray-50 dark:bg-white/5 rounded-xl hover:bg-gray-100 dark:hover:bg-white/10 transition-all"
                      >
                        <ArrowRight size={18} />
                      </Link>
                    </div>
                  </div>
                );
              })
            ) : (
              <div className="bg-gray-50 dark:bg-white/5 border-2 border-dashed border-gray-200 dark:border-white/10 rounded-3xl p-12 text-center">
                <FileText className="mx-auto text-gray-300 mb-4" size={48} />
                <p className="text-gray-500 mb-6">You haven't applied for any schemes yet.</p>
                <Link to="/schemes" className="px-6 py-3 bg-[#0A3D62] text-white rounded-full font-bold">
                  Explore Schemes
                </Link>
              </div>
            )}
          </div>
        </section>

        {/* Saved & Recommended */}
        <div className="grid lg:grid-cols-2 gap-8">
          <section>
            <h3 className="text-xl font-bold text-[#0A3D62] dark:text-[#ECF0F1] mb-6">{t.dashboard.savedSchemes}</h3>
            <div className="space-y-4">
              {savedSchemesData.length > 0 ? (
                savedSchemesData.map(scheme => (
                  <div key={scheme.id} className="bg-white dark:bg-[#122B4A] p-4 rounded-2xl border border-gray-100 dark:border-white/5 shadow-sm flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-teal-50 dark:bg-teal-900/20 rounded-xl flex items-center justify-center text-teal-600">
                        <Bookmark size={20} />
                      </div>
                      <h4 className="font-bold text-sm text-[#0A3D62] dark:text-[#ECF0F1] line-clamp-1">{scheme.name}</h4>
                    </div>
                    <Link to={`/scheme/${scheme.id}`} className="text-[#17A589]">
                      <ExternalLink size={18} />
                    </Link>
                  </div>
                ))
              ) : (
                <p className="text-sm text-gray-500 italic">No saved schemes yet.</p>
              )}
            </div>
          </section>

          <section>
            <h3 className="text-xl font-bold text-[#0A3D62] dark:text-[#ECF0F1] mb-6">Recent Activity</h3>
            <div className="space-y-6">
              {[
                { text: 'Profile updated to 85% completion', time: '2 hours ago', icon: <CheckCircle className="text-green-500" size={14} /> },
                { text: 'New scheme "Digital India Internship" recommended', time: '5 hours ago', icon: <Bell className="text-blue-500" size={14} /> },
                { text: 'Application for PM-KISAN is under review', time: '1 day ago', icon: <Clock className="text-orange-500" size={14} /> },
              ].map((activity, i) => (
                <div key={i} className="flex gap-4">
                  <div className="mt-1">{activity.icon}</div>
                  <div>
                    <p className="text-sm text-gray-700 dark:text-gray-300">{activity.text}</p>
                    <p className="text-[10px] text-gray-500 uppercase tracking-widest font-bold">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};
