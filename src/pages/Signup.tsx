/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';
import { User, Mail, Lock, Phone, MapPin, Calendar, ArrowRight, Loader2 } from 'lucide-react';

export const Signup: React.FC = () => {
  const { t } = useLanguage();
  const { register } = useAuth();
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    gender: 'Male',
    dob: '',
    mobile: '',
    state: '',
    district: '',
    areaType: 'Rural' as 'Rural' | 'Urban',
  });

  const [age, setAge] = useState<number | null>(null);

  useEffect(() => {
    if (formData.dob) {
      const birthDate = new Date(formData.dob);
      const today = new Date();
      let calculatedAge = today.getFullYear() - birthDate.getFullYear();
      const m = today.getMonth() - birthDate.getMonth();
      if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
        calculatedAge--;
      }
      setAge(calculatedAge);
    }
  }, [formData.dob]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      const { password, ...userData } = formData;
      await register({ ...userData, age: age || 0 });
      navigate('/dashboard');
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-64px)] flex items-center justify-center px-4 py-12">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-2xl"
      >
        <div className="bg-white dark:bg-[#122B4A] rounded-3xl border border-gray-100 dark:border-white/5 p-8 md:p-12 shadow-2xl">
          <div className="text-center mb-10">
            <h1 className="text-3xl font-bold text-[#0A3D62] dark:text-[#ECF0F1] mb-2">{t.auth.signupTitle}</h1>
            <p className="text-gray-500 dark:text-gray-400 text-sm">{t.auth.signupSubtitle}</p>
          </div>

          <form onSubmit={handleSubmit} className="grid md:grid-cols-2 gap-6">
            <div className="md:col-span-2">
              <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">{t.auth.fullName}</label>
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                <input
                  type="text"
                  required
                  value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  className="w-full pl-12 pr-4 py-3 bg-gray-50 dark:bg-[#0B1F3A] border border-gray-200 dark:border-white/10 rounded-2xl focus:ring-2 focus:ring-[#0A3D62] outline-none transition-all"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">{t.auth.email}</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full pl-12 pr-4 py-3 bg-gray-50 dark:bg-[#0B1F3A] border border-gray-200 dark:border-white/10 rounded-2xl focus:ring-2 focus:ring-[#0A3D62] outline-none transition-all"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">{t.auth.password}</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                <input
                  type="password"
                  required
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  className="w-full pl-12 pr-4 py-3 bg-gray-50 dark:bg-[#0B1F3A] border border-gray-200 dark:border-white/10 rounded-2xl focus:ring-2 focus:ring-[#0A3D62] outline-none transition-all"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">{t.auth.dob}</label>
              <div className="relative">
                <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                <input
                  type="date"
                  required
                  value={formData.dob}
                  onChange={(e) => setFormData({ ...formData, dob: e.target.value })}
                  className="w-full pl-12 pr-4 py-3 bg-gray-50 dark:bg-[#0B1F3A] border border-gray-200 dark:border-white/10 rounded-2xl focus:ring-2 focus:ring-[#0A3D62] outline-none transition-all"
                />
              </div>
              {age !== null && <p className="mt-1 text-xs text-[#17A589] font-bold">Calculated Age: {age}</p>}
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">{t.auth.mobile}</label>
              <div className="relative">
                <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                <input
                  type="tel"
                  required
                  value={formData.mobile}
                  onChange={(e) => setFormData({ ...formData, mobile: e.target.value })}
                  className="w-full pl-12 pr-4 py-3 bg-gray-50 dark:bg-[#0B1F3A] border border-gray-200 dark:border-white/10 rounded-2xl focus:ring-2 focus:ring-[#0A3D62] outline-none transition-all"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">{t.auth.state}</label>
              <div className="relative">
                <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                <input
                  type="text"
                  required
                  value={formData.state}
                  onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                  className="w-full pl-12 pr-4 py-3 bg-gray-50 dark:bg-[#0B1F3A] border border-gray-200 dark:border-white/10 rounded-2xl focus:ring-2 focus:ring-[#0A3D62] outline-none transition-all"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">{t.auth.district}</label>
              <div className="relative">
                <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                <input
                  type="text"
                  required
                  value={formData.district}
                  onChange={(e) => setFormData({ ...formData, district: e.target.value })}
                  className="w-full pl-12 pr-4 py-3 bg-gray-50 dark:bg-[#0B1F3A] border border-gray-200 dark:border-white/10 rounded-2xl focus:ring-2 focus:ring-[#0A3D62] outline-none transition-all"
                />
              </div>
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-4">{t.auth.areaType}</label>
              <div className="flex gap-4">
                {['Rural', 'Urban'].map((type) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setFormData({ ...formData, areaType: type as any })}
                    className={`flex-1 py-3 rounded-2xl font-bold transition-all ${
                      formData.areaType === type
                        ? 'bg-[#0A3D62] text-white shadow-lg'
                        : 'bg-gray-50 dark:bg-[#0B1F3A] text-gray-500 border border-gray-200 dark:border-white/10'
                    }`}
                  >
                    {type === 'Rural' ? t.auth.rural : t.auth.urban}
                  </button>
                ))}
              </div>
            </div>

            <div className="md:col-span-2 pt-4">
              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-4 bg-[#0A3D62] dark:bg-[#4DA3FF] text-white rounded-2xl font-bold flex items-center justify-center gap-2 hover:opacity-90 disabled:opacity-50 transition-all shadow-lg shadow-blue-900/20"
              >
                {isLoading ? <Loader2 className="animate-spin" size={20} /> : t.auth.registerBtn}
                {!isLoading && <ArrowRight size={20} />}
              </button>
            </div>
          </form>

          <div className="mt-8 text-center">
            <Link
              to="/login"
              className="text-sm font-semibold text-[#17A589] dark:text-[#4DA3FF] hover:underline"
            >
              {t.auth.alreadyHaveAccount}
            </Link>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
