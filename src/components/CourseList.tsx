import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  BookOpen,
  ExternalLink,
  Clock,
  CheckCircle2,
  Sparkles,
  Search,
  PlusCircle,
  Award,
  GraduationCap,
  ChevronRight,
  Info
} from 'lucide-react';
import { Course } from '../types';
import { INNOVATIVE_COURSES, CONFIG_SETTINGS } from '../data/courses';
import { calculateEnrollmentGift, formatTaka } from '../services/storage';

interface CourseListProps {
  onSelectCourseForEnrollment: (course: Course) => void;
  onShowCourseDetail: (course: Course) => void;
}

export const CourseList: React.FC<CourseListProps> = ({
  onSelectCourseForEnrollment,
  onShowCourseDetail
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const categories = [
    { id: 'all', label: 'সব কোর্স' },
    { id: 'ai', label: 'এআই ও ডেটা সায়েন্স' },
    { id: 'web', label: 'ওয়েব ডেভেলপমেন্ট' },
    { id: 'app', label: 'অ্যাপ ডেভেলপমেন্ট' },
    { id: 'design', label: 'ইউআই/ইউএক্স ডিজাইন' },
    { id: 'cyber', label: 'সাইবার ও ক্লাউড' },
    { id: 'marketing', label: 'ডিজিটাল মার্কেটিং' },
  ];

  const filteredCourses = INNOVATIVE_COURSES.filter((c) => {
    if (selectedCategory !== 'all' && c.category !== selectedCategory) {
      return false;
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      const matchTitle = c.title.toLowerCase().includes(q);
      const matchBangla = c.banglaTitle.toLowerCase().includes(q);
      const matchDesc = c.description.toLowerCase().includes(q);
      if (!matchTitle && !matchBangla && !matchDesc) {
        return false;
      }
    }
    return true;
  });

  return (
    <div className="space-y-6 pb-20 md:pb-8 animate-in fade-in duration-300">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-semibold uppercase tracking-wider mb-2">
            <GraduationCap className="w-4 h-4" />
            {CONFIG_SETTINGS.INSTITUTE_NAME} Official Catalog
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2">
            <BookOpen className="w-6 h-6 text-blue-600" />
            <span>সকল কোর্সের তালিকা ও লিংক</span>
          </h1>
          <p className="text-slate-500 text-xs sm:text-sm mt-1">
            প্রতিটি কোর্সের অফিসিয়াল লিংক, ফি বিবরণ ও সম্ভাব্য হাদিয়ার হিসাব দেখুন।
          </p>
        </div>

        <a
          href={CONFIG_SETTINGS.INSTITUTE_WEBSITE}
          target="_blank"
          rel="noopener noreferrer"
          className="self-start sm:self-auto py-2.5 px-4 rounded-xl bg-blue-50 hover:bg-blue-100 border border-blue-200 text-blue-700 text-xs font-semibold flex items-center gap-1.5 transition-colors"
        >
          <span>অফিসিয়াল ওয়েবসাইট</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>

      {/* Category Pills & Search */}
      <div className="space-y-3">
        {/* Search */}
        <div className="relative max-w-md">
          <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
            <Search className="w-4 h-4" />
          </div>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="কোর্সের নাম দিয়ে সার্চ করুন..."
            className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-2xl text-xs sm:text-sm text-slate-900 placeholder-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600"
          />
        </div>

        {/* Category Pills */}
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`py-1.5 px-3.5 rounded-xl text-xs font-semibold transition-all ${
                selectedCategory === cat.id
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'bg-white text-slate-700 hover:bg-slate-50 border border-slate-200'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Course Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredCourses.map((course) => {
          const estimatedGift = calculateEnrollmentGift(course.fee);

          return (
            <div
              key={course.id}
              className="bg-white border border-slate-200 hover:border-blue-300 rounded-3xl p-5 sm:p-6 flex flex-col justify-between shadow-xs transition-all duration-200 group hover:shadow-md text-slate-800"
            >
              <div>
                {/* Category & Badge */}
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-[11px] font-semibold text-blue-700 bg-blue-50 px-2.5 py-1 rounded-full">
                    {course.categoryBangla}
                  </span>
                  {course.badge && (
                    <span className="text-[10px] font-bold text-amber-700 bg-amber-50 border border-amber-200 px-2 py-0.5 rounded-full">
                      {course.badge}
                    </span>
                  )}
                </div>

                {/* Titles */}
                <h3 className="font-bold text-slate-900 text-base sm:text-lg leading-snug group-hover:text-blue-600 transition-colors">
                  {course.title}
                </h3>
                <p className="text-xs text-slate-500 mt-1 mb-3">
                  {course.banglaTitle}
                </p>

                {/* Description */}
                <p className="text-xs text-slate-600 leading-relaxed mb-4 line-clamp-3">
                  {course.description}
                </p>

                {/* Meta info */}
                <div className="space-y-1.5 mb-4 text-xs text-slate-500 bg-slate-50 p-3 rounded-2xl border border-slate-100">
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-1 text-[11px]">
                      <Clock className="w-3.5 h-3.5 text-slate-400" /> সময়কাল:
                    </span>
                    <span className="font-medium text-slate-700">{course.duration}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-1 text-[11px]">
                      <Sparkles className="w-3.5 h-3.5 text-slate-400" /> ক্লাস ও সেশন:
                    </span>
                    <span className="font-medium text-slate-700">{course.lectures}</span>
                  </div>
                </div>
              </div>

              {/* Bottom Fee, Estimated Gift & Action Buttons */}
              <div className="pt-4 border-t border-slate-100 space-y-3">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-[10px] text-slate-400">কোর্স ফি</div>
                    <div className="text-base font-bold text-slate-900 num-font">
                      {formatTaka(course.fee)}
                    </div>
                  </div>

                  <div className="text-right">
                    <div className="text-[10px] text-emerald-600 font-semibold">সম্ভাব্য হাদিয়া</div>
                    <div className="text-base font-bold text-emerald-600 num-font">
                      {formatTaka(estimatedGift)}
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 pt-1">
                  {/* Clickable Course Link */}
                  <a
                    href={course.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-2 px-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold border border-slate-200 flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <ExternalLink className="w-3.5 h-3.5 text-blue-600" />
                    <span>কোর্স লিংক</span>
                  </a>

                  {/* Fast Enrollment Action */}
                  <button
                    onClick={() => onSelectCourseForEnrollment(course)}
                    className="py-2 px-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold shadow-xs transition-all flex items-center justify-center gap-1 active:scale-[0.98]"
                  >
                    <PlusCircle className="w-3.5 h-3.5" />
                    <span>Enrollment</span>
                  </button>
                </div>
              </div>

            </div>
          );
        })}
      </div>

    </div>
  );
};
