/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';
import { GoogleGenAI } from '@google/genai';
import { Send, Bot, User as UserIcon, Loader2, Sparkles, ArrowRight } from 'lucide-react';
import { SCHEMES } from '../constants';
import { ChatMessage } from '../types';
import { Link } from 'react-router-dom';

export const Assistant: React.FC = () => {
  const { t, language } = useLanguage();
  const { user } = useAuth();
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Initialize with welcome message
  useEffect(() => {
    if (messages.length === 0) {
      const welcomeMsg: ChatMessage = {
        id: '1',
        role: 'assistant',
        content: user
          ? `Hello ${user.fullName}! I see you are from ${user.district}, ${user.state}. I can help you find schemes relevant to your profile. What would you like to know?`
          : t.assistant.collectingDetails,
        timestamp: Date.now(),
      };
      setMessages([welcomeMsg]);
    }
  }, [user, t]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      content: input,
      timestamp: Date.now(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      const model = ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: [
          {
            role: 'user',
            parts: [{ text: `You are a helpful government scheme assistant for an Indian civic platform called ASNA.
            Current User Profile: ${user ? JSON.stringify(user) : 'Not logged in'}.
            Available Schemes: ${JSON.stringify(SCHEMES)}.
            Language: ${language}.
            User Query: ${input}
            Instructions: Provide a concise, helpful response. If the user is asking about schemes, recommend relevant ones from the list. If they are not logged in, encourage them to sign up for personalized matching.` }],
          },
        ],
      });

      const response = await model;
      const aiMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: response.text || 'I apologize, I am having trouble processing that request.',
        timestamp: Date.now(),
      };
      setMessages((prev) => [...prev, aiMsg]);
    } catch (error) {
      console.error('AI Error:', error);
      const errorMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: 'I am sorry, I encountered an error. Please try again later.',
        timestamp: Date.now(),
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 h-[calc(100vh-64px)] flex flex-col md:flex-row gap-6">
      {/* Left: Chat Panel */}
      <div className="flex-1 flex flex-col bg-white dark:bg-[#122B4A] rounded-3xl border border-gray-100 dark:border-white/5 shadow-xl overflow-hidden">
        <div className="p-6 border-b border-gray-100 dark:border-white/5 flex items-center gap-3 bg-gray-50/50 dark:bg-white/5">
          <div className="w-10 h-10 bg-[#0A3D62] dark:bg-[#4DA3FF] rounded-2xl flex items-center justify-center text-white">
            <Bot size={24} />
          </div>
          <div>
            <h2 className="font-bold text-[#0A3D62] dark:text-[#ECF0F1]">{t.assistant.title}</h2>
            <p className="text-[10px] text-green-500 uppercase tracking-widest font-bold">Online & Ready</p>
          </div>
        </div>

        <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-6 scroll-smooth">
          {messages.map((msg) => (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div className={`flex gap-3 max-w-[85%] ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                  msg.role === 'user' ? 'bg-gray-200 dark:bg-white/10' : 'bg-[#0A3D62] dark:bg-[#4DA3FF]'
                }`}>
                  {msg.role === 'user' ? <UserIcon size={16} /> : <Bot size={16} className="text-white" />}
                </div>
                <div className={`p-4 rounded-2xl ${
                  msg.role === 'user'
                    ? 'bg-[#0A3D62] dark:bg-[#4DA3FF] text-white rounded-tr-none'
                    : 'bg-gray-100 dark:bg-white/5 text-[#1B2631] dark:text-[#ECF0F1] rounded-tl-none'
                }`}>
                  <p className="text-sm leading-relaxed whitespace-pre-wrap">{msg.content}</p>
                </div>
              </div>
            </motion.div>
          ))}
          {isLoading && (
            <div className="flex justify-start">
              <div className="flex gap-3">
                <div className="w-8 h-8 bg-[#0A3D62] dark:bg-[#4DA3FF] rounded-full flex items-center justify-center">
                  <Bot size={16} className="text-white" />
                </div>
                <div className="bg-gray-100 dark:bg-white/5 p-4 rounded-2xl rounded-tl-none flex items-center gap-2">
                  <Loader2 size={16} className="animate-spin text-[#0A3D62] dark:text-[#4DA3FF]" />
                  <span className="text-xs text-gray-500">Thinking...</span>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="p-6 border-t border-gray-100 dark:border-white/5 bg-gray-50/30 dark:bg-white/5">
          <div className="relative">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
              placeholder={t.assistant.placeholder}
              className="w-full pl-6 pr-14 py-4 bg-white dark:bg-[#0B1F3A] border border-gray-200 dark:border-white/10 rounded-2xl focus:ring-2 focus:ring-[#0A3D62] dark:focus:ring-[#4DA3FF] outline-none transition-all shadow-inner"
            />
            <button
              onClick={handleSend}
              disabled={!input.trim() || isLoading}
              className="absolute right-2 top-1/2 -translate-y-1/2 p-3 bg-[#0A3D62] dark:bg-[#4DA3FF] text-white rounded-xl hover:opacity-90 disabled:opacity-50 transition-all"
            >
              <Send size={20} />
            </button>
          </div>
        </div>
      </div>

      {/* Right: Recommendations */}
      <div className="w-full md:w-80 lg:w-96 flex flex-col gap-6">
        <div className="bg-white dark:bg-[#122B4A] rounded-3xl border border-gray-100 dark:border-white/5 p-6 shadow-lg">
          <div className="flex items-center gap-2 mb-6">
            <Sparkles className="text-yellow-500" size={20} />
            <h3 className="font-bold text-[#0A3D62] dark:text-[#ECF0F1]">{t.assistant.recommendations}</h3>
          </div>

          <div className="space-y-4">
            {SCHEMES.slice(0, 3).map((scheme) => (
              <div
                key={scheme.id}
                className="p-4 bg-gray-50 dark:bg-white/5 rounded-2xl border border-transparent hover:border-[#17A589] transition-all group"
              >
                <h4 className="font-bold text-sm text-[#0A3D62] dark:text-[#ECF0F1] mb-1 group-hover:text-[#17A589] transition-colors">
                  {scheme.name}
                </h4>
                <p className="text-[10px] text-gray-500 line-clamp-2 mb-3">{scheme.benefit}</p>
                <Link
                  to={`/apply/${scheme.id}`}
                  className="flex items-center justify-between text-[10px] font-bold text-[#17A589] uppercase tracking-wider"
                >
                  {t.assistant.applyWithAI} <ArrowRight size={12} />
                </Link>
              </div>
            ))}
          </div>

          {!user && (
            <div className="mt-8 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-2xl border border-blue-100 dark:border-blue-800/50">
              <p className="text-xs text-blue-800 dark:text-blue-300 mb-3">
                Sign up to get personalized recommendations based on your profile.
              </p>
              <Link
                to="/signup"
                className="block w-full py-2 text-center bg-blue-600 text-white rounded-xl text-xs font-bold hover:bg-blue-700 transition-all"
              >
                Create Account
              </Link>
            </div>
          )}
        </div>

        <div className="bg-gradient-to-br from-[#0A3D62] to-[#17A589] rounded-3xl p-6 text-white shadow-lg">
          <h3 className="font-bold mb-2">Need help?</h3>
          <p className="text-xs text-blue-100 mb-4 leading-relaxed">
            Our AI can guide you through the entire application process, from document verification to final submission.
          </p>
          <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest">
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
            24/7 Support Active
          </div>
        </div>
      </div>
    </div>
  );
};
