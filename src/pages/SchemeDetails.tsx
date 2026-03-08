/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';
import { SCHEMES } from '../constants';
import {
  ArrowLeft,
  Calendar,
  CheckCircle,
  FileText,
  Shield,
  Zap,
  Bookmark,
  BookmarkCheck,
  Share2
} from 'lucide-react';

export const SchemeDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { t } = useLanguage();
  const { savedSchemes, toggleSaveScheme } = useAuth();
  const navigate = useNavigate();

  const scheme = SCHEMES.find((s) => s.id === id);

  if (!scheme) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <h1 className="text-2xl font-bold mb-4">Scheme not found</h1>
        <Link to="/schemes" className="text-[#0A3D62] underline">Back to Schemes</Link>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-gray-500 hover:text-[#0A3D62] transition-colors mb-8"
      >
        <ArrowLeft size={20} />
        Back
      </button>

      <div className="grid lg:grid-cols-3 gap-12">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-12">
          <section>
            <div className="flex items-center gap-3 mb-4">
              <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                scheme.category === 'Central' ? 'bg-blue-100 text-blue-700' : 'bg-orange-100 text-orange-700'
              }`}>
                {scheme.category}
              </span>
              <div className="flex items-center gap-2 text-xs text-gray-500">
                <Calendar size={14} />
                Deadline: {scheme.deadline}
              </div>
            </div>
            <h1 className="text-4xl font-bold text-[#0A3D62] dark:text-[#ECF0F1] mb-6">{scheme.name}</h1>
            <p className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed">{scheme.description}</p>
          </section>

          <section className="bg-white dark:bg-[#122B4A] rounded-3xl border border-gray-100 dark:border-white/5 p-8 shadow-sm">
            <h2 className="text-2xl font-bold text-[#0A3D62] dark:text-[#ECF0F1] mb-6 flex items-center gap-3">
              <Zap className="text-yellow-500" />
              Benefits
            </h2>
            <div className="p-6 bg-green-50 dark:bg-green-900/20 rounded-2xl border border-green-100 dark:border-green-800/50">
              <p className="text-[#1B2631] dark:text-[#ECF0F1] font-medium">{scheme.benefit}</p>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#0A3D62] dark:text-[#ECF0F1] mb-6 flex items-center gap-3">
              <Shield className="text-blue-500" />
              Eligibility Criteria
            </h2>
            <div className="space-y-4">
              {scheme.eligibility.split(',').map((item, i) => (
                <div key={i} className="flex items-start gap-3">
                  <CheckCircle className="text-[#17A589] mt-1 flex-shrink-0" size={18} />
                  <p className="text-gray-700 dark:text-gray-300">{item.trim()}</p>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#0A3D62] dark:text-[#ECF0F1] mb-6 flex items-center gap-3">
              <FileText className="text-teal-500" />
              Required Documents
            </h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {scheme.documents.map((doc, i) => (
                <div key={i} className="p-4 bg-gray-50 dark:bg-white/5 rounded-2xl flex items-center gap-3">
                  <div className="w-8 h-8 bg-white dark:bg-white/10 rounded-lg flex items-center justify-center text-gray-400">
                    <FileText size={16} />
                  </div>
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{doc}</span>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Sidebar Actions */}
        <div className="space-y-6">
          <div className="bg-white dark:bg-[#122B4A] rounded-3xl border border-gray-100 dark:border-white/5 p-8 shadow-xl sticky top-24">
            <div className="flex gap-4 mb-8">
              <button
                onClick={() => toggleSaveScheme(scheme.id)}
                className="flex-1 flex items-center justify-center gap-2 py-3 border border-gray-200 dark:border-white/10 rounded-2xl font-bold hover:bg-gray-50 dark:hover:bg-white/5 transition-all"
              >
                {savedSchemes.includes(scheme.id) ? (
                  <>
                    <BookmarkCheck className="text-[#17A589]" size={20} />
                    Saved
                  </>
                ) : (
                  <>
                    <Bookmark size={20} />
                    Save
                  </>
                )}
              </button>
              <button className="p-3 border border-gray-200 dark:border-white/10 rounded-2xl hover:bg-gray-50 dark:hover:bg-white/5 transition-all">
                <Share2 size={20} />
              </button>
            </div>

            <Link
              to={`/apply/${scheme.id}`}
              className="block w-full py-4 bg-[#0A3D62] dark:bg-[#4DA3FF] text-white text-center rounded-2xl font-bold hover:opacity-90 transition-all shadow-lg shadow-blue-900/20 mb-4"
            >
              Apply with AI
            </Link>
            <p className="text-[10px] text-center text-gray-500 uppercase tracking-widest font-bold">
              AI Guided Application Process
            </p>

            <div className="mt-8 pt-8 border-t border-gray-100 dark:border-white/5">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-8 bg-green-50 dark:bg-green-900/20 rounded-full flex items-center justify-center text-green-600">
                  <CheckCircle size={16} />
                </div>
                <span className="text-xs font-bold text-gray-700 dark:text-gray-300">Verified Scheme</span>
              </div>
              <p className="text-[10px] text-gray-500 leading-relaxed">
                This scheme information is verified against official government sources as of March 2026.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
