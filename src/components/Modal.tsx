import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  CheckCircle2,
  AlertTriangle,
  Info,
  X,
  Target,
  Sparkles,
  ExternalLink,
  Gift,
  Trash2,
  GraduationCap,
  Clock,
  BookOpen,
  MessageCircle,
  HelpCircle
} from 'lucide-react';
import { ModalConfig } from '../types';
import { formatTaka } from '../services/storage';
import { CONFIG_SETTINGS } from '../data/courses';

interface ModalProps {
  config: ModalConfig;
  onClose: () => void;
  affiliateName?: string;
  financials?: {
    earnedGift: number;
    milestoneTarget: number;
    milestoneProgress: number;
    milestoneRemaining: number;
    isMilestoneAchieved: boolean;
  };
}

export const Modal: React.FC<ModalProps> = ({ config, onClose, affiliateName = 'Affiliate', financials }) => {
  if (!config.isOpen) return null;

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      if (config.onCancel) config.onCancel();
      onClose();
    }
  };

  return (
    <AnimatePresence>
      <div
        id="casa-modal-overlay"
        onClick={handleBackdropClick}
        className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/40 backdrop-blur-xs overflow-y-auto"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 14 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.94, y: 14 }}
          transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full max-w-md bg-white border border-slate-200 rounded-3xl p-6 sm:p-7 shadow-2xl text-slate-900 overflow-hidden"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Subtle decorative glow */}
          <div className="absolute -top-24 -right-24 w-48 h-48 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />

          {/* Close button */}
          <button
            id="casa-modal-close-btn"
            onClick={() => {
              if (config.onCancel) config.onCancel();
              onClose();
            }}
            className="absolute top-4 right-4 p-2 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
            aria-label="Close dialog"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Render based on modal type */}
          {config.type === 'welcome' && (
            <div className="text-center pt-2">
              <div className="mx-auto w-16 h-16 rounded-2xl bg-blue-50 border border-blue-200 flex items-center justify-center text-blue-600 mb-4 shadow-xs">
                <Sparkles className="w-8 h-8 text-blue-600 animate-pulse" />
              </div>

              <h3 className="text-2xl font-bold text-slate-900 tracking-tight">
                আসসালামু আলাইকুম, <span className="text-blue-600">{affiliateName}</span>! 👋
              </h3>
              <p className="text-slate-500 text-sm mt-1 mb-6">
                আপনার অর্জনের যাত্রায় আবার স্বাগতম
              </p>

              {/* Milestone Progress Card */}
              <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 text-left mb-6">
                <div className="flex items-center justify-between text-xs font-semibold mb-2">
                  <span className="flex items-center gap-1.5 text-blue-700">
                    <Target className="w-4 h-4 text-blue-600" />
                    বর্তমান মাইলস্টোন অগ্রগতি
                  </span>
                  <span className="num-font text-blue-600 font-bold">
                    {financials?.milestoneProgress ?? 0}% সম্পন্ন
                  </span>
                </div>

                {/* Animated Progress Bar */}
                <div className="w-full bg-slate-200 rounded-full h-3.5 p-0.5 overflow-hidden border border-slate-200 mb-3">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${financials?.milestoneProgress ?? 0}%` }}
                    transition={{ duration: 0.9, ease: 'easeOut', delay: 0.15 }}
                    className="bg-blue-600 h-full rounded-full"
                  />
                </div>

                <div className="flex items-center justify-between text-xs text-slate-600">
                  <span className="font-semibold text-emerald-600 num-font">
                    {formatTaka(financials?.earnedGift ?? 0)} অর্জিত
                  </span>
                  {financials?.isMilestoneAchieved ? (
                    <span className="text-emerald-600 font-bold flex items-center gap-1">
                      🎉 লক্ষ্য অর্জিত!
                    </span>
                  ) : (
                    <span className="text-slate-500 num-font">
                      আর <strong className="text-blue-700">{formatTaka(financials?.milestoneRemaining ?? 50000)}</strong> বাকি
                    </span>
                  )}
                </div>

                {financials?.isMilestoneAchieved && (
                  <div className="mt-3 p-2.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs text-center font-medium">
                    🎉 অসাধারণ! আপনি আপনার বর্তমান মাইলস্টোনে পৌঁছে গেছেন!
                  </div>
                )}
              </div>

              <button
                id="welcome-modal-continue-btn"
                onClick={onClose}
                className="w-full py-3 px-6 bg-blue-600 hover:bg-blue-500 text-white font-semibold rounded-2xl shadow-xs transition-all duration-200 active:scale-[0.98]"
              >
                ড্যাশবোর্ডে প্রবেশ করুন ✨
              </button>
            </div>
          )}

          {config.type === 'confirm' && (
            <div className="text-center pt-2">
              <div className="mx-auto w-14 h-14 rounded-2xl bg-amber-50 border border-amber-200 flex items-center justify-center text-amber-600 mb-4">
                <AlertTriangle className="w-7 h-7" />
              </div>

              <h3 className="text-xl font-bold text-slate-900 mb-2">
                {config.title || 'নিশ্চিত করুন'}
              </h3>
              <p className="text-slate-600 text-sm mb-6 leading-relaxed">
                {config.message}
              </p>

              <div className="grid grid-cols-2 gap-3">
                <button
                  id="confirm-modal-cancel-btn"
                  onClick={() => {
                    if (config.onCancel) config.onCancel();
                    onClose();
                  }}
                  className="py-2.5 px-4 bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium rounded-xl border border-slate-200 transition-colors"
                >
                  {config.cancelText || 'বাতিল'}
                </button>
                <button
                  id="confirm-modal-confirm-btn"
                  onClick={() => {
                    if (config.onConfirm) config.onConfirm();
                    onClose();
                  }}
                  className="py-2.5 px-4 bg-rose-600 hover:bg-rose-500 text-white font-semibold rounded-xl shadow-xs transition-all active:scale-[0.98]"
                >
                  {config.confirmText || 'হ্যাঁ, মুছে ফেলুন'}
                </button>
              </div>
            </div>
          )}

          {config.type === 'alert' && (
            <div className="text-center pt-2">
              <div className={`mx-auto w-14 h-14 rounded-2xl flex items-center justify-center mb-4 ${
                config.icon === 'success' || config.title.includes('দারুণ')
                  ? 'bg-emerald-50 border border-emerald-200 text-emerald-600'
                  : config.icon === 'warning'
                  ? 'bg-amber-50 border border-amber-200 text-amber-600'
                  : 'bg-blue-50 border border-blue-200 text-blue-600'
              }`}>
                {config.icon === 'success' || config.title.includes('দারুণ') ? (
                  <CheckCircle2 className="w-7 h-7" />
                ) : config.icon === 'warning' ? (
                  <AlertTriangle className="w-7 h-7" />
                ) : (
                  <Info className="w-7 h-7" />
                )}
              </div>

              <h3 className="text-xl font-bold text-slate-900 mb-2">
                {config.title}
              </h3>
              <p className="text-slate-600 text-sm mb-6 leading-relaxed">
                {config.message}
              </p>

              <button
                id="alert-modal-ok-btn"
                onClick={() => {
                  if (config.onConfirm) config.onConfirm();
                  onClose();
                }}
                className="w-full py-2.5 px-6 bg-blue-600 hover:bg-blue-500 text-white font-semibold rounded-xl shadow-xs transition-all active:scale-[0.98]"
              >
                {config.confirmText || 'ঠিক আছে'}
              </button>
            </div>
          )}

          {config.type === 'course-detail' && config.courseData && (
            <div className="pt-1">
              <div className="flex items-center gap-2 text-xs font-semibold text-blue-700 uppercase tracking-wider mb-1">
                <GraduationCap className="w-4 h-4" />
                {config.courseData.categoryBangla}
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-1">
                {config.courseData.title}
              </h3>
              <p className="text-slate-500 text-xs mb-4">
                {config.courseData.banglaTitle}
              </p>

              <div className="bg-slate-50 border border-slate-200 rounded-2xl p-3.5 mb-4 space-y-2 text-sm">
                <div className="flex items-center justify-between text-slate-600">
                  <span className="flex items-center gap-1.5 text-xs text-slate-500">
                    <Clock className="w-3.5 h-3.5" /> সময়কাল:
                  </span>
                  <span className="font-semibold text-slate-900">{config.courseData.duration}</span>
                </div>
                <div className="flex items-center justify-between text-slate-600">
                  <span className="flex items-center gap-1.5 text-xs text-slate-500">
                    <BookOpen className="w-3.5 h-3.5" /> ক্লাস সংখ্যা:
                  </span>
                  <span className="font-semibold text-slate-900">{config.courseData.lectures}</span>
                </div>
                <div className="flex items-center justify-between border-t border-slate-200 pt-2">
                  <span className="text-xs text-slate-500">কোর্স ফি:</span>
                  <span className="text-lg font-bold text-emerald-600 num-font">
                    {formatTaka(config.courseData.fee)}
                  </span>
                </div>
              </div>

              <div className="mb-4">
                <h4 className="text-xs font-bold text-slate-800 mb-2">কোর্সের বিবরণ:</h4>
                <p className="text-slate-600 text-xs leading-relaxed mb-3">
                  {config.courseData.description}
                </p>

                <h4 className="text-xs font-bold text-slate-800 mb-1.5">মূল আকর্ষণ:</h4>
                <ul className="space-y-1">
                  {config.courseData.highlights.map((h, i) => (
                    <li key={i} className="text-xs text-slate-600 flex items-start gap-1.5">
                      <span className="text-blue-600 mt-0.5">•</span>
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-2">
                <a
                  href={config.courseData.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-2.5 px-3 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-xl border border-slate-200 flex items-center justify-center gap-1.5 transition-colors"
                >
                  <ExternalLink className="w-3.5 h-3.5 text-blue-600" />
                  কোর্স লিংক দেখুন
                </a>
                <button
                  onClick={() => {
                    if (config.onConfirm) config.onConfirm();
                    onClose();
                  }}
                  className="py-2.5 px-3 bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold rounded-xl shadow-xs transition-all flex items-center justify-center gap-1"
                >
                  Enrollment করুন
                </button>
              </div>
            </div>
          )}

          {config.type === 'config-url' && (
            <div className="text-center pt-2">
              <div className="mx-auto w-14 h-14 rounded-2xl bg-blue-50 border border-blue-200 flex items-center justify-center text-blue-600 mb-4">
                <Info className="w-7 h-7" />
              </div>

              <h3 className="text-xl font-bold text-slate-900 mb-2">
                {config.title}
              </h3>
              <p className="text-slate-600 text-sm mb-6 leading-relaxed">
                {config.message}
              </p>

              <button
                onClick={() => {
                  if (config.onConfirm) config.onConfirm();
                  onClose();
                }}
                className="w-full py-2.5 px-6 bg-blue-600 hover:bg-blue-500 text-white font-semibold rounded-xl shadow-xs transition-all active:scale-[0.98]"
              >
                বুঝেছি 👍
              </button>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
