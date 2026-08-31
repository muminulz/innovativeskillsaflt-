import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Sparkles, ArrowRight, ShieldCheck, Award, GraduationCap, CheckCircle } from 'lucide-react';
import { CONFIG_SETTINGS } from '../data/courses';

interface OnboardingProps {
  onComplete: (name: string) => void;
  onShowConfigModal: (title: string, message: string, onDone: () => void) => void;
}

export const Onboarding: React.FC<OnboardingProps> = ({ onComplete, onShowConfigModal }) => {
  const [name, setName] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const isValidName = name.trim().length >= 2;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isValidName) return;

    setIsSubmitting(true);
    const trimmedName = name.trim();

    // Directly complete onboarding and enter dashboard
    onComplete(trimmedName);

    // If a valid external Google form URL is configured, open it in a new tab
    const googleFormUrl = CONFIG_SETTINGS.GOOGLE_FORM_URL;
    const isConfigured = Boolean(
      googleFormUrl && 
      googleFormUrl !== 'PASTE_GOOGLE_FORM_LINK_HERE' && 
      googleFormUrl.startsWith('http')
    );

    if (isConfigured) {
      try {
        window.open(googleFormUrl, '_blank');
      } catch (err) {
        console.error('Failed to open form:', err);
      }
    }
  };

  return (
    <div className="min-h-screen bg-[#F1F5F9] flex flex-col justify-center items-center px-4 py-12 relative overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute top-1/4 -left-32 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-indigo-500/5 rounded-full blur-3xl pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="w-full max-w-lg bg-white border border-slate-200 rounded-3xl p-6 sm:p-10 shadow-xs relative z-10 text-slate-900"
      >
        {/* Header Branding */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-semibold uppercase tracking-wider mb-4">
            <GraduationCap className="w-4 h-4" />
            {CONFIG_SETTINGS.INSTITUTE_NAME}
          </div>

          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight leading-snug">
            অ্যাফিলিয়েট আর্নিং ড্যাশবোর্ড
          </h1>
          <p className="text-slate-500 text-sm mt-2 max-w-sm mx-auto">
            শিক্ষার্থীদের সঠিক কোর্সে যুক্ত করুন এবং আপনার প্রতি সফল এনরোলমেন্টে আকর্ষণীয় হাদিয়া অর্জন করুন।
          </p>
        </div>

        {/* Feature Highlights */}
        <div className="grid grid-cols-3 gap-3 mb-8">
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-3 text-center">
            <Award className="w-5 h-5 text-amber-500 mx-auto mb-1.5" />
            <div className="text-[11px] text-slate-700 font-medium leading-tight">আকর্ষণীয় হাদিয়া</div>
          </div>
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-3 text-center">
            <Sparkles className="w-5 h-5 text-blue-600 mx-auto mb-1.5" />
            <div className="text-[11px] text-slate-700 font-medium leading-tight">মাইলস্টোন বোনাস</div>
          </div>
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-3 text-center">
            <ShieldCheck className="w-5 h-5 text-emerald-600 mx-auto mb-1.5" />
            <div className="text-[11px] text-slate-700 font-medium leading-tight">নিরাপদ ড্যাশবোর্ড</div>
          </div>
        </div>

        {/* Input Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="affiliate-full-name" className="block text-sm font-semibold text-slate-700 mb-2">
              আপনার পূর্ণ নাম লিখুন <span className="text-rose-500">*</span>
            </label>
            <div className="relative">
              <input
                id="affiliate-full-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="যেমন: মোঃ সাকিব আল হাসান"
                autoFocus
                className="w-full px-4 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl text-slate-900 placeholder-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 transition-all text-base"
              />
              {isValidName && (
                <CheckCircle className="w-5 h-5 text-emerald-600 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              )}
            </div>
            <p className="text-xs text-slate-500 mt-2">
              আপনার এই নামটি ড্যাশবোর্ড ও হাদিয়া তোলার আবেদনে ব্যবহৃত হবে।
            </p>
          </div>

          <motion.button
            id="become-affiliate-submit-btn"
            type="submit"
            disabled={!isValidName || isSubmitting}
            whileHover={isValidName ? { scale: 1.01 } : {}}
            whileTap={isValidName ? { scale: 0.98 } : {}}
            className={`w-full py-4 px-6 rounded-2xl font-bold text-base flex items-center justify-center gap-2 transition-all duration-200 shadow-xs ${
              isValidName
                ? 'bg-blue-600 hover:bg-blue-500 text-white cursor-pointer'
                : 'bg-slate-100 text-slate-400 border border-slate-200 cursor-not-allowed'
            }`}
          >
            <span>Become an Innovative Affiliate</span>
            <ArrowRight className={`w-5 h-5 transition-transform ${isValidName ? 'translate-x-0 group-hover:translate-x-1' : ''}`} />
          </motion.button>
        </form>

        <div className="mt-8 text-center text-xs text-slate-400">
          © {new Date().getFullYear()} {CONFIG_SETTINGS.INSTITUTE_NAME}. সর্বস্বত্ব সংরক্ষিত।
        </div>
      </motion.div>
    </div>
  );
};
