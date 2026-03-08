/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';
import { SCHEMES } from '../constants';
import {
  Bot,
  User as UserIcon,
  CheckCircle,
  ArrowRight,
  ArrowLeft,
  Upload,
  FileText,
  Loader2,
  AlertCircle
} from 'lucide-react';

export const ApplicationAssistant: React.FC = () => {
  const { schemeId } = useParams<{ schemeId: string }>();
  const { t } = useLanguage();
  const { user, addApplication } = useAuth();
  const navigate = useNavigate();
  const scheme = SCHEMES.find((s) => s.id === schemeId);

  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    income: '',
    occupation: '',
    address: '',
    documents: {
      aadhaar: false,
      income: false,
      residence: false,
    },
  });

  const [aiMessage, setAiMessage] = useState('');
  const [isAiThinking, setIsAiThinking] = useState(false);

  useEffect(() => {
    updateAiGuidance(step);
  }, [step]);

  const updateAiGuidance = (currentStep: number) => {
    setIsAiThinking(true);
    setTimeout(() => {
      let message = '';
      switch (currentStep) {
        case 1:
          message = `Hello ${user?.fullName}! Let's start your application for ${scheme?.name}. First, please confirm your basic details on the right.`;
          break;
        case 2:
          message = "Great. Now, please enter your annual family income and current occupation. This is crucial for eligibility verification.";
          break;
        case 3:
          message = "We need to upload a few documents. Please upload your Aadhaar, Income Certificate, and Residence Proof. I'll check them for clarity.";
          break;
        case 4:
          message = "Almost done! Please review all the information you've provided. Make sure everything matches your official documents.";
          break;
        default:
          message = "Ready to submit? Once you click submit, your application will be sent for official verification.";
      }
      setAiMessage(message);
      setIsAiThinking(false);
    }, 800);
  };

  const handleNext = () => {
    if (step < 5) setStep(step + 1);
  };

  const handlePrev = () => {
    if (step > 1) setStep(step - 1);
  };

  const handleSubmit = () => {
    addApplication({
      schemeId: schemeId!,
      userId: user!.id,
      data: formData,
    });
    navigate('/success');
  };

  const toggleDoc = (doc: keyof typeof formData.documents) => {
    setFormData({
      ...formData,
      documents: { ...formData.documents, [doc]: !formData.documents[doc] },
    });
  };

  if (!scheme) return null;

  return (
    <div className="flex flex-col lg:flex-row h-[calc(100vh-64px)] overflow-hidden">
      {/* Left: AI Assistant (40%) */}
      <div className="w-full lg:w-[40%] bg-[#0A3D62] dark:bg-[#0B1F3A] p-8 flex flex-col justify-between relative overflow-hidden">
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-12">
            <div className="w-12 h-12 bg-white/10 backdrop-blur-md rounded-2xl flex items-center justify-center text-white border border-white/20">
              <Bot size={28} />
            </div>
            <div>
              <h2 className="text-white font-bold text-xl">AI Application Guide</h2>
              <p className="text-blue-300 text-xs uppercase tracking-widest font-bold">Step {step} of 5</p>
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-3xl p-8 shadow-2xl"
            >
              {isAiThinking ? (
                <div className="flex items-center gap-3">
                  <Loader2 className="animate-spin text-blue-300" size={20} />
                  <span className="text-blue-200 text-sm italic">Analyzing step...</span>
                </div>
              ) : (
                <p className="text-white text-lg leading-relaxed">{aiMessage}</p>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="relative z-10 mt-12">
          <div className="flex items-center gap-2 mb-4">
            <div className="flex-1 h-1 bg-white/10 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-[#17A589]"
                initial={{ width: '0%' }}
                animate={{ width: `${(step / 5) * 100}%` }}
              />
            </div>
            <span className="text-white text-xs font-bold">{Math.round((step / 5) * 100)}%</span>
          </div>
          <p className="text-blue-300 text-[10px] uppercase tracking-widest font-bold">Secure Application Process</p>
        </div>

        {/* Decorative Background */}
        <div className="absolute top-0 right-0 w-full h-full opacity-10 pointer-events-none">
          <div className="absolute top-1/4 -right-20 w-80 h-80 bg-blue-400 rounded-full blur-[100px]" />
          <div className="absolute bottom-1/4 -left-20 w-80 h-80 bg-teal-400 rounded-full blur-[100px]" />
        </div>
      </div>

      {/* Right: Form Dashboard (60%) */}
      <div className="flex-1 bg-gray-50 dark:bg-[#122B4A] overflow-y-auto p-8 md:p-12">
        <div className="max-w-2xl mx-auto">
          <div className="mb-12">
            <h1 className="text-3xl font-bold text-[#0A3D62] dark:text-[#ECF0F1] mb-2">{scheme.name}</h1>
            <p className="text-gray-500 dark:text-gray-400">Application ID: ASNA-{Math.floor(100000 + Math.random() * 900000)}</p>
          </div>

          <div className="bg-white dark:bg-[#0B1F3A] rounded-3xl border border-gray-100 dark:border-white/5 p-8 shadow-sm">
            {step === 1 && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
                <h3 className="text-xl font-bold text-[#0A3D62] dark:text-[#ECF0F1] mb-6">{t.application.step1}</h3>
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Full Name</label>
                    <div className="p-4 bg-gray-50 dark:bg-white/5 rounded-2xl text-gray-700 dark:text-gray-300 font-medium">
                      {user?.fullName}
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Date of Birth</label>
                    <div className="p-4 bg-gray-50 dark:bg-white/5 rounded-2xl text-gray-700 dark:text-gray-300 font-medium">
                      {user?.dob}
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">State</label>
                    <div className="p-4 bg-gray-50 dark:bg-white/5 rounded-2xl text-gray-700 dark:text-gray-300 font-medium">
                      {user?.state}
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">District</label>
                    <div className="p-4 bg-gray-50 dark:bg-white/5 rounded-2xl text-gray-700 dark:text-gray-300 font-medium">
                      {user?.district}
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
                <h3 className="text-xl font-bold text-[#0A3D62] dark:text-[#ECF0F1] mb-6">{t.application.step2}</h3>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Annual Family Income (₹)</label>
                  <input
                    type="number"
                    value={formData.income}
                    onChange={(e) => setFormData({ ...formData, income: e.target.value })}
                    className="w-full p-4 bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-2xl focus:ring-2 focus:ring-[#0A3D62] outline-none"
                    placeholder="e.g. 150000"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Current Occupation</label>
                  <input
                    type="text"
                    value={formData.occupation}
                    onChange={(e) => setFormData({ ...formData, occupation: e.target.value })}
                    className="w-full p-4 bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-2xl focus:ring-2 focus:ring-[#0A3D62] outline-none"
                    placeholder="e.g. Farmer, Student, etc."
                  />
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
                <h3 className="text-xl font-bold text-[#0A3D62] dark:text-[#ECF0F1] mb-6">{t.application.step3}</h3>
                <div className="space-y-4">
                  {[
                    { id: 'aadhaar', name: 'Aadhaar Card' },
                    { id: 'income', name: 'Income Certificate' },
                    { id: 'residence', name: 'Residence Proof' },
                  ].map((doc) => (
                    <div key={doc.id} className="p-6 bg-gray-50 dark:bg-white/5 rounded-3xl border border-gray-200 dark:border-white/10 flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 bg-white dark:bg-white/10 rounded-xl flex items-center justify-center text-gray-400">
                          <FileText size={20} />
                        </div>
                        <span className="font-bold text-gray-700 dark:text-gray-300">{doc.name}</span>
                      </div>
                      <button
                        onClick={() => toggleDoc(doc.id as any)}
                        className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                          formData.documents[doc.id as keyof typeof formData.documents]
                            ? 'bg-green-500 text-white'
                            : 'bg-[#0A3D62] text-white'
                        }`}
                      >
                        {formData.documents[doc.id as keyof typeof formData.documents] ? (
                          <span className="flex items-center gap-1"><CheckCircle size={14} /> Uploaded</span>
                        ) : (
                          <span className="flex items-center gap-1"><Upload size={14} /> Upload</span>
                        )}
                      </button>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {step === 4 && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
                <h3 className="text-xl font-bold text-[#0A3D62] dark:text-[#ECF0F1] mb-6">{t.application.step4}</h3>
                <div className="space-y-4">
                  <div className="p-6 bg-gray-50 dark:bg-white/5 rounded-3xl border border-gray-200 dark:border-white/10">
                    <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">Financial Info</h4>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-xs text-gray-500">Income</p>
                        <p className="font-bold text-[#0A3D62] dark:text-[#ECF0F1]">₹{formData.income}</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500">Occupation</p>
                        <p className="font-bold text-[#0A3D62] dark:text-[#ECF0F1]">{formData.occupation}</p>
                      </div>
                    </div>
                  </div>
                  <div className="p-6 bg-gray-50 dark:bg-white/5 rounded-3xl border border-gray-200 dark:border-white/10">
                    <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">Documents</h4>
                    <div className="flex gap-2">
                      {Object.entries(formData.documents).map(([key, val]) => (
                        <div key={key} className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase ${
                          val ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                        }`}>
                          {key}: {val ? 'Ready' : 'Missing'}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {step === 5 && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-12">
                <div className="w-20 h-20 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center text-green-600 mx-auto mb-6">
                  <CheckCircle size={48} />
                </div>
                <h3 className="text-2xl font-bold text-[#0A3D62] dark:text-[#ECF0F1] mb-4">Ready to Submit</h3>
                <p className="text-gray-500 dark:text-gray-400 max-w-sm mx-auto mb-8">
                  By submitting, you certify that all information provided is true and accurate to the best of your knowledge.
                </p>
              </motion.div>
            )}

            <div className="mt-12 flex items-center justify-between border-t border-gray-100 dark:border-white/5 pt-8">
              <button
                onClick={handlePrev}
                disabled={step === 1}
                className="flex items-center gap-2 text-sm font-bold text-gray-500 hover:text-[#0A3D62] disabled:opacity-30 transition-all"
              >
                <ArrowLeft size={18} /> {t.application.prev}
              </button>
              {step < 5 ? (
                <button
                  onClick={handleNext}
                  className="px-8 py-3 bg-[#0A3D62] dark:bg-[#4DA3FF] text-white rounded-2xl font-bold flex items-center gap-2 hover:opacity-90 transition-all shadow-lg shadow-blue-900/20"
                >
                  {t.application.next} <ArrowRight size={18} />
                </button>
              ) : (
                <button
                  onClick={handleSubmit}
                  className="px-12 py-4 bg-[#17A589] text-white rounded-2xl font-bold flex items-center gap-2 hover:bg-[#148F77] transition-all shadow-lg shadow-teal-900/20"
                >
                  {t.application.submit}
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
