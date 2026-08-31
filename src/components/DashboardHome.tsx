import React from 'react';
import { motion } from 'motion/react';
import {
  Gift,
  GraduationCap,
  Award,
  Sparkles,
  ArrowRight,
  PlusCircle,
  Calculator,
  History,
  Target,
  ExternalLink,
  BookOpen,
  Clock,
  CheckCircle2,
  ChevronRight,
  TrendingUp,
  MessageCircle
} from 'lucide-react';
import { ActiveTab, Course } from '../types';
import { formatTaka } from '../services/storage';
import { INNOVATIVE_COURSES, CONFIG_SETTINGS } from '../data/courses';

interface DashboardHomeProps {
  affiliateName: string;
  financials: {
    totalEnrollmentsCount: number;
    totalEnrollmentValue: number;
    earnedGift: number;
    todayEarnedGift: number;
    todayEnrollmentsCount: number;
    todayEnrollmentValue: number;
    milestoneBonus: number;
    pendingWithdrawal: number;
    availableBalance: number;
    milestoneTarget: number;
    milestoneProgress: number;
    milestoneRemaining: number;
    isMilestoneAchieved: boolean;
  };
  onTabChange: (tab: ActiveTab) => void;
  onSelectCourseForEnrollment: (course: Course) => void;
  onShowCourseDetail: (course: Course) => void;
  onOpenWelcomePopup: () => void;
}

export const DashboardHome: React.FC<DashboardHomeProps> = ({
  affiliateName,
  financials,
  onTabChange,
  onSelectCourseForEnrollment,
  onShowCourseDetail,
  onOpenWelcomePopup
}) => {
  return (
    <div className="space-y-8 pb-20 md:pb-8 animate-in fade-in duration-300">
      
      {/* 1. Top Welcome Banner & Main Balance Card */}
      <div className="relative overflow-hidden bg-[#0F172A] border border-slate-800 rounded-3xl p-6 sm:p-8 lg:p-10 shadow-2xl text-white">
        
        {/* Glow Ambient background circles */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-3 max-w-xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-blue-200 text-xs font-semibold backdrop-blur-md">
              <Sparkles className="w-3.5 h-3.5 text-blue-300" />
              <span>স্বাগতম, {affiliateName}</span>
            </div>

            {/* MAIN BALANCE TITLE */}
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-blue-200 text-sm sm:text-base font-semibold">
                <Gift className="w-5 h-5 text-emerald-400" />
                <span>আপনার অর্জিত হাদিয়া</span>
              </div>
              
              {/* LARGE MAIN BALANCE */}
              <div className="text-4xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight num-font flex flex-wrap items-baseline gap-2.5">
                <span className="bg-gradient-to-r from-white via-slate-100 to-emerald-200 bg-clip-text text-transparent">
                  {formatTaka(financials.availableBalance)}
                </span>
                {financials.pendingWithdrawal > 0 && (
                  <span className="text-xs sm:text-sm font-semibold text-amber-300 bg-amber-500/20 border border-amber-500/30 px-3 py-1 rounded-xl num-font backdrop-blur-md flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-amber-400" />
                    <span>{formatTaka(financials.pendingWithdrawal)} প্রক্রিয়াধীন</span>
                  </span>
                )}
              </div>
            </div>

            {/* DYNAMIC DAILY & SUBTITLE */}
            <div className="space-y-1.5 pt-1">
              <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                {financials.totalEnrollmentsCount === 0
                  ? 'আপনার প্রথম সফল Enrollment-এর পর আপনার অর্জিত হাদিয়া এখানে দেখা যাবে।'
                  : `${financials.totalEnrollmentsCount}টি সফল Enrollment থেকে আপনার বর্তমান অর্জিত হাদিয়ার Balance।`}
              </p>

              {/* DAILY EARNING PILL */}
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-xl bg-emerald-500/20 border border-emerald-500/30 text-emerald-300 text-xs font-semibold num-font backdrop-blur-md">
                <TrendingUp className="w-3.5 h-3.5 text-emerald-400" />
                <span>আজকের অর্জিত হাদিয়া (Daily Earning): <strong>{formatTaka(financials.todayEarnedGift)}</strong></span>
                {financials.todayEnrollmentsCount > 0 && (
                  <span className="text-emerald-200 text-[11px]">({financials.todayEnrollmentsCount} জন শিক্ষার্থী)</span>
                )}
              </div>
            </div>
          </div>

          {/* Quick Action in Header */}
          <div className="flex flex-col sm:flex-row md:flex-col gap-3 shrink-0">
            <button
              id="hero-add-enrollment-btn"
              onClick={() => onTabChange('new-enrollment')}
              className="py-3 px-6 rounded-2xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm shadow-xl shadow-blue-600/30 flex items-center justify-center gap-2 transition-all duration-200 active:scale-[0.98] cursor-pointer"
            >
              <PlusCircle className="w-4 h-4" />
              <span>নতুন Enrollment যোগ করুন</span>
            </button>

            <button
              id="hero-withdraw-btn"
              onClick={() => onTabChange('withdraw')}
              className="py-3 px-6 rounded-2xl bg-white/10 hover:bg-white/20 text-white font-semibold text-sm border border-white/15 backdrop-blur-md flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <Award className="w-4 h-4 text-emerald-400" />
              <span>অর্জন গ্রহণ করুন</span>
            </button>
          </div>
        </div>
      </div>

      {/* 2. Three Metric Cards (Home Screen Cards) */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 lg:gap-6">
        
        {/* Card 1: আপনার মাধ্যমে Enrollment */}
        <motion.div
          whileHover={{ y: -3 }}
          transition={{ duration: 0.2 }}
          onClick={() => onTabChange('history')}
          className="bg-white border border-slate-200 hover:border-blue-300 rounded-3xl p-5 sm:p-6 cursor-pointer shadow-xs hover:shadow-md transition-all group"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 rounded-2xl bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-600 group-hover:scale-105 transition-transform">
              <GraduationCap className="w-6 h-6" />
            </div>
            <span className="text-xs text-slate-400 group-hover:text-blue-600 flex items-center gap-1 transition-colors font-medium">
              রেকর্ড দেখুন <ChevronRight className="w-3.5 h-3.5" />
            </span>
          </div>

          <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">
            আপনার মাধ্যমে Enrollment
          </div>
          <div className="text-3xl font-extrabold text-slate-900 num-font flex items-baseline gap-1.5">
            <span>{financials.totalEnrollmentsCount}</span>
            <span className="text-xs font-normal text-slate-500">জন শিক্ষার্থী</span>
          </div>
          <div className="text-[11px] text-slate-500 mt-1 num-font">
            আজকে নতুন: <strong>{financials.todayEnrollmentsCount} জন</strong>
          </div>
        </motion.div>

        {/* Card 2: আজকের ও সর্বমোট অর্জিত হাদিয়া */}
        <motion.div
          whileHover={{ y: -3 }}
          transition={{ duration: 0.2 }}
          onClick={() => onTabChange('history')}
          className="bg-white border border-slate-200 hover:border-emerald-300 rounded-3xl p-5 sm:p-6 cursor-pointer shadow-xs hover:shadow-md transition-all group"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 rounded-2xl bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-600 group-hover:scale-105 transition-transform">
              <Gift className="w-6 h-6" />
            </div>
            <span className="text-xs text-slate-400 group-hover:text-emerald-600 flex items-center gap-1 transition-colors font-medium">
              হাদিয়া বিবরণ <ChevronRight className="w-3.5 h-3.5" />
            </span>
          </div>

          <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">
            আজকের অর্জিত হাদিয়া (Daily)
          </div>
          <div className="text-3xl font-extrabold text-emerald-600 num-font">
            {formatTaka(financials.todayEarnedGift)}
          </div>
          <div className="text-[11px] text-slate-500 mt-1 num-font">
            সর্বমোট অর্জিত: <strong className="text-slate-700">{formatTaka(financials.earnedGift)}</strong>
          </div>
        </motion.div>

        {/* Card 3: বিশেষ অর্জন */}
        <motion.div
          whileHover={{ y: -3 }}
          transition={{ duration: 0.2 }}
          onClick={onOpenWelcomePopup}
          className="bg-white border border-slate-200 hover:border-amber-300 rounded-3xl p-5 sm:p-6 cursor-pointer shadow-xs hover:shadow-md transition-all group"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 rounded-2xl bg-amber-50 border border-amber-100 flex items-center justify-center text-amber-600 group-hover:scale-105 transition-transform">
              <Award className="w-6 h-6" />
            </div>
            <span className="text-xs text-slate-400 group-hover:text-amber-600 flex items-center gap-1 transition-colors font-medium">
              মাইলস্টোন <ChevronRight className="w-3.5 h-3.5" />
            </span>
          </div>

          <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">
            বিশেষ অর্জন (মাইলস্টোন)
          </div>
          <div className="text-3xl font-extrabold text-amber-600 num-font flex items-baseline gap-2">
            <span>{formatTaka(financials.milestoneBonus)}</span>
            {financials.isMilestoneAchieved && (
              <span className="text-xs font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full">
                অর্জিত ✓
              </span>
            )}
          </div>
          <div className="text-[11px] text-slate-500 mt-1 num-font">
            টার্গেট: {formatTaka(financials.milestoneTarget)} ({financials.milestoneProgress}%)
          </div>
        </motion.div>

      </div>

      {/* 3. Milestone System Section */}
      <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-xs relative overflow-hidden">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          <div>
            <div className="flex items-center gap-2 text-blue-600 text-xs font-bold uppercase tracking-wider mb-1">
              <Target className="w-4 h-4" />
              <span>লক্ষ্যমাত্রা ট্র্যাকার</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
              🎯 আপনার মাসিক মাইলস্টোন
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs font-medium text-slate-500">অগ্রগতি:</span>
            <span className="px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-700 font-bold text-xs num-font">
              {financials.milestoneProgress}% সম্পন্ন
            </span>
          </div>
        </div>

        <p className="text-slate-600 text-xs sm:text-sm leading-relaxed mb-6">
          আপনার আয়ের যাত্রায় ৳{CONFIG_SETTINGS.MILESTONE_TARGET_AMOUNT.toLocaleString('en-US')} মাইলস্টোনে পৌঁছালে আপনার জন্য একটি বিশেষ অতিরিক্ত অর্জনের সুযোগ থাকবে। 🚀
        </p>

        {/* Milestone Progress bar */}
        <div className="space-y-2 mb-4">
          <div className="w-full bg-slate-100 rounded-full h-3.5 p-0.5 border border-slate-200 overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${financials.milestoneProgress}%` }}
              transition={{ duration: 1, ease: 'easeOut' }}
              className="h-full rounded-full bg-gradient-to-r from-blue-600 to-indigo-600"
            />
          </div>

          <div className="flex items-center justify-between text-xs sm:text-sm pt-1">
            <div className="font-semibold text-slate-700 num-font">
              <span className="text-emerald-600 font-bold">{formatTaka(financials.earnedGift)}</span>
              <span className="text-slate-400"> / </span>
              <span className="text-slate-500">{formatTaka(financials.milestoneTarget)}</span>
            </div>

            {financials.isMilestoneAchieved ? (
              <span className="text-emerald-700 font-bold flex items-center gap-1 text-xs">
                🎉 মাইলস্টোন অর্জিত!
              </span>
            ) : (
              <span className="text-slate-500 text-xs num-font">
                আর <strong className="text-blue-600 font-bold">{formatTaka(financials.milestoneRemaining)}</strong> বাকি
              </span>
            )}
          </div>
        </div>

        {financials.isMilestoneAchieved && (
          <div className="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs sm:text-sm font-medium flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
            <span>অভিনন্দন! আপনি ৳{CONFIG_SETTINGS.MILESTONE_TARGET_AMOUNT.toLocaleString('en-US')} অর্জনের লক্ষ্য অতিক্রম করেছেন। অতিরিক্ত বোনাস আপনার ব্যালেন্সে যুক্ত হয়েছে।</span>
          </div>
        )}
      </div>

      {/* 4. Quick Tools Bar */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <button
          onClick={() => onTabChange('new-enrollment')}
          className="p-4 rounded-2xl bg-white border border-slate-200 hover:border-blue-300 text-left transition-all hover:shadow-sm group"
        >
          <div className="w-9 h-9 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600 mb-3 group-hover:scale-105 transition-transform">
            <PlusCircle className="w-5 h-5" />
          </div>
          <div className="text-xs font-bold text-slate-900">নতুন Enrollment</div>
          <div className="text-[11px] text-slate-500 mt-0.5">শিক্ষার্থী যোগ করুন</div>
        </button>

        <button
          onClick={() => onTabChange('calculator')}
          className="p-4 rounded-2xl bg-white border border-slate-200 hover:border-indigo-300 text-left transition-all hover:shadow-sm group"
        >
          <div className="w-9 h-9 rounded-xl bg-indigo-50 flex items-center justify-center text-indigo-600 mb-3 group-hover:scale-105 transition-transform">
            <Calculator className="w-5 h-5" />
          </div>
          <div className="text-xs font-bold text-slate-900">হাদিয়া ক্যালকুলেটর</div>
          <div className="text-[11px] text-slate-500 mt-0.5">সম্ভাব্য হিসাব দেখুন</div>
        </button>

        <button
          onClick={() => onTabChange('courses')}
          className="p-4 rounded-2xl bg-white border border-slate-200 hover:border-purple-300 text-left transition-all hover:shadow-sm group"
        >
          <div className="w-9 h-9 rounded-xl bg-purple-50 flex items-center justify-center text-purple-600 mb-3 group-hover:scale-105 transition-transform">
            <BookOpen className="w-5 h-5" />
          </div>
          <div className="text-xs font-bold text-slate-900">কোর্স ক্যাটালগ</div>
          <div className="text-[11px] text-slate-500 mt-0.5">ক্লিকযোগ্য লিংক সমূহ</div>
        </button>

        <button
          onClick={() => onTabChange('withdraw')}
          className="p-4 rounded-2xl bg-white border border-slate-200 hover:border-emerald-300 text-left transition-all hover:shadow-sm group"
        >
          <div className="w-9 h-9 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-600 mb-3 group-hover:scale-105 transition-transform">
            <Award className="w-5 h-5" />
          </div>
          <div className="text-xs font-bold text-slate-900">অর্জন গ্রহণ</div>
          <div className="text-[11px] text-slate-500 mt-0.5">WhatsApp রিকোয়েস্ট</div>
        </button>
      </div>

      {/* 5. Featured Courses Showcase (Innovative Skills Ltd Courses with clickable links) */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-blue-600" />
              <span>{CONFIG_SETTINGS.INSTITUTE_NAME} - জনপ্রিয় কোর্সসমূহ</span>
            </h2>
            <p className="text-slate-500 text-xs mt-0.5">
              যেকোনো কোর্সে সরাসরি ক্লিক করে লিংক ও বিস্তারিত তথ্য দেখতে পারেন
            </p>
          </div>

          <button
            onClick={() => onTabChange('courses')}
            className="text-xs font-semibold text-blue-600 hover:text-blue-700 flex items-center gap-1"
          >
            সব কোর্স দেখুন <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {INNOVATIVE_COURSES.slice(0, 6).map((course) => (
            <div
              key={course.id}
              className="bg-white border border-slate-200 hover:border-blue-300 rounded-3xl p-5 flex flex-col justify-between transition-all hover:shadow-md group text-slate-800"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2.5">
                  <span className="text-[11px] font-semibold text-blue-700 bg-blue-50 px-2.5 py-1 rounded-full">
                    {course.categoryBangla}
                  </span>
                  {course.badge && (
                    <span className="text-[10px] font-bold text-amber-700 bg-amber-50 border border-amber-200 px-2 py-0.5 rounded-full">
                      {course.badge}
                    </span>
                  )}
                </div>

                <h3 className="font-bold text-slate-900 text-base leading-snug group-hover:text-blue-600 transition-colors">
                  {course.title}
                </h3>
                <p className="text-xs text-slate-500 mt-1 mb-3 line-clamp-2">
                  {course.description}
                </p>

                <div className="flex items-center gap-3 text-xs text-slate-500 mb-4">
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-slate-400" />
                    {course.duration}
                  </span>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                <div>
                  <div className="text-[10px] text-slate-400">কোর্স ফি</div>
                  <div className="text-base font-bold text-emerald-600 num-font">
                    {formatTaka(course.fee)}
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  {/* Clickable Course Link */}
                  <a
                    href={course.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 hover:text-slate-900 transition-colors"
                    title="ওয়েবসাইটে কোর্স লিংক দেখুন"
                  >
                    <ExternalLink className="w-4 h-4" />
                  </a>

                  {/* Fast Enrollment Action */}
                  <button
                    onClick={() => onSelectCourseForEnrollment(course)}
                    className="py-1.5 px-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold transition-colors flex items-center gap-1 shadow-xs"
                  >
                    <span>Enrollment</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
