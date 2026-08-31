import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  Calculator,
  Sparkles,
  BookOpen,
  ArrowRight,
  PlusCircle,
  GraduationCap,
  Info,
  ChevronDown
} from 'lucide-react';
import { Course } from '../types';
import { INNOVATIVE_COURSES, CONFIG_SETTINGS } from '../data/courses';
import { calculateEnrollmentGift, formatTaka, isValidPrice } from '../services/storage';

interface EarningCalculatorProps {
  onStartEnrollmentWithDetails: (courseName: string, fee: number) => void;
}

export const EarningCalculator: React.FC<EarningCalculatorProps> = ({
  onStartEnrollmentWithDetails
}) => {
  const [selectedCourseId, setSelectedCourseId] = useState<string>(INNOVATIVE_COURSES[0]?.id || '');
  const [customName, setCustomName] = useState<string>(INNOVATIVE_COURSES[0]?.title || '');
  const [courseFee, setCourseFee] = useState<string>(String(INNOVATIVE_COURSES[0]?.fee || 12000));
  const [isCustom, setIsCustom] = useState(false);

  const handleSelectChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const val = e.target.value;
    setSelectedCourseId(val);

    if (val === 'custom') {
      setIsCustom(true);
      setCustomName('');
      setCourseFee('');
    } else {
      setIsCustom(false);
      const match = INNOVATIVE_COURSES.find((c) => c.id === val);
      if (match) {
        setCustomName(match.title);
        setCourseFee(String(match.fee));
      }
    }
  };

  const parsedFee = Number(courseFee);
  const isFeeValid = isValidPrice(parsedFee);
  const activeName = isCustom ? customName.trim() : customName;
  const calculatedGift = isFeeValid ? calculateEnrollmentGift(parsedFee) : 0;

  return (
    <div className="max-w-2xl mx-auto space-y-6 pb-20 md:pb-8 animate-in fade-in duration-300">
      
      {/* Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2">
          <span className="text-blue-600">✨</span>
          <span>সম্ভাব্য আয়ের হিসাব</span>
        </h1>
        <p className="text-slate-500 text-xs sm:text-sm mt-1">
          কোর্সের নাম ও ফি নির্বাচন করে সম্ভাব্য হাদিয়ার পরিমাণ গণনা করুন।
        </p>
      </div>

      {/* Main Calculator Box */}
      <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-xs space-y-6">
        
        {/* Course Name Selector */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label htmlFor="calc-course-select" className="block text-xs sm:text-sm font-semibold text-slate-700">
              কোর্সের নাম
            </label>
            <button
              type="button"
              onClick={() => {
                setIsCustom(!isCustom);
                if (!isCustom) setSelectedCourseId('custom');
              }}
              className="text-xs text-blue-600 hover:text-blue-500 font-medium underline"
            >
              {isCustom ? 'কোর্স তালিকা থেকে দেখুন' : 'কাস্টম কোর্স লিখুন'}
            </button>
          </div>

          {!isCustom ? (
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                <BookOpen className="w-5 h-5" />
              </div>
              <select
                id="calc-course-select"
                value={selectedCourseId}
                onChange={handleSelectChange}
                className="w-full pl-11 pr-10 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-slate-900 appearance-none focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 text-sm sm:text-base"
              >
                {INNOVATIVE_COURSES.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.title} — (৳{c.fee.toLocaleString('en-US')})
                  </option>
                ))}
                <option value="custom">অন্যান্য / কাস্টম কোর্স...</option>
              </select>
              <div className="absolute inset-y-0 right-0 pr-3.5 flex items-center pointer-events-none text-slate-400">
                <ChevronDown className="w-4 h-4" />
              </div>
            </div>
          ) : (
            <input
              type="text"
              value={customName}
              onChange={(e) => setCustomName(e.target.value)}
              placeholder="কোর্সের নাম লিখুন"
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-slate-900 placeholder-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 text-sm sm:text-base"
            />
          )}
        </div>

        {/* Course Fee Input */}
        <div className="space-y-2">
          <label htmlFor="calc-course-fee" className="block text-xs sm:text-sm font-semibold text-slate-700">
            Course Fee (টাকা)
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400 font-bold">
              ৳
            </div>
            <input
              id="calc-course-fee"
              type="number"
              min="1"
              max={CONFIG_SETTINGS.MAX_COURSE_PRICE}
              value={courseFee}
              onChange={(e) => setCourseFee(e.target.value)}
              placeholder="যেমন: 10000"
              className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-slate-900 text-base font-bold focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 num-font"
            />
          </div>

          {/* Quick Preset Buttons */}
          <div className="flex flex-wrap gap-2 pt-1">
            {[6000, 8500, 10000, 12000, 15000, 18000].map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setCourseFee(String(f))}
                className="text-xs px-2.5 py-1 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200 num-font transition-colors"
              >
                ৳{f.toLocaleString('en-US')}
              </button>
            ))}
          </div>
        </div>

        {/* Calculation Result Display (Strict requirement wording) */}
        <div className="p-6 rounded-3xl bg-blue-50/80 border border-blue-100 text-center space-y-3">
          <div className="text-xs text-blue-700 font-semibold flex items-center justify-center gap-1.5">
            <Sparkles className="w-4 h-4 text-blue-600" />
            <span>অর্জনের হিসাব</span>
          </div>

          <p className="text-sm sm:text-base text-slate-700 leading-relaxed max-w-md mx-auto">
            {activeName ? (
              <>
                ‘<strong className="text-slate-900">{activeName}</strong>’ Course-এ একজন শিক্ষার্থী সফলভাবে যুক্ত হলে আপনার সম্ভাব্য হাদিয়া:
              </>
            ) : (
              'একজন শিক্ষার্থী সফলভাবে Enrollment হলে আপনার সম্ভাব্য হাদিয়া:'
            )}
          </p>

          <div className="text-4xl sm:text-5xl font-black text-emerald-600 num-font tracking-tight py-1">
            {isFeeValid ? formatTaka(calculatedGift) : '৳০'}
          </div>

          <p className="text-xs text-slate-500 max-w-sm mx-auto">
            সফল এনরোলমেন্ট নিশ্চিত হওয়ার সাথে সাথে এই পরিমাণ অর্থ সরাসরি আপনার অর্জিত হাদিয়ার ব্যালেন্সে যোগ হবে।
          </p>
        </div>

        {/* Fast Action to New Enrollment */}
        <button
          onClick={() => onStartEnrollmentWithDetails(activeName || 'Innovative Course', isFeeValid ? parsedFee : 10000)}
          className="w-full py-4 px-6 rounded-2xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-base shadow-lg shadow-blue-600/20 flex items-center justify-center gap-2 transition-all duration-200 active:scale-[0.98]"
        >
          <PlusCircle className="w-5 h-5" />
          <span>এই তথ্য দিয়ে সরাসরি Enrollment যোগ করুন</span>
        </button>

      </div>

    </div>
  );
};
