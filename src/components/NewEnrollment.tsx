import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import {
  Sparkles,
  PlusCircle,
  CheckCircle2,
  GraduationCap,
  Phone,
  User,
  BadgePercent,
  BookOpen,
  ArrowLeft,
  ChevronDown,
  Info
} from 'lucide-react';
import { Course } from '../types';
import { INNOVATIVE_COURSES, CONFIG_SETTINGS } from '../data/courses';
import { calculateEnrollmentGift, formatTaka, isValidPrice } from '../services/storage';

interface NewEnrollmentProps {
  preselectedCourse?: Course | null;
  onSubmitEnrollment: (data: { name: string; phone: string; course: string; price: number }) => void;
  onCancel: () => void;
  onShowValidationModal: (title: string, message: string) => void;
}

export const NewEnrollment: React.FC<NewEnrollmentProps> = ({
  preselectedCourse,
  onSubmitEnrollment,
  onCancel,
  onShowValidationModal
}) => {
  const [studentName, setStudentName] = useState('');
  const [studentPhone, setStudentPhone] = useState('');
  const [selectedCourseId, setSelectedCourseId] = useState<string>(preselectedCourse?.id || '');
  const [customCourseName, setCustomCourseName] = useState<string>(preselectedCourse?.title || '');
  const [courseFee, setCourseFee] = useState<string>(preselectedCourse ? String(preselectedCourse.fee) : '');
  const [isCustomCourse, setIsCustomCourse] = useState(false);

  // If preselectedCourse changed
  useEffect(() => {
    if (preselectedCourse) {
      setSelectedCourseId(preselectedCourse.id);
      setCustomCourseName(preselectedCourse.title);
      setCourseFee(String(preselectedCourse.fee));
      setIsCustomCourse(false);
    }
  }, [preselectedCourse]);

  const handleCourseSelect = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const val = e.target.value;
    setSelectedCourseId(val);

    if (val === 'custom') {
      setIsCustomCourse(true);
      setCustomCourseName('');
      setCourseFee('');
    } else {
      setIsCustomCourse(false);
      const matched = INNOVATIVE_COURSES.find((c) => c.id === val);
      if (matched) {
        setCustomCourseName(matched.title);
        setCourseFee(String(matched.fee));
      }
    }
  };

  const parsedFee = Number(courseFee);
  const isFeeValid = isValidPrice(parsedFee);
  const activeCourseDisplayName = isCustomCourse ? customCourseName.trim() : (customCourseName || 'নির্দিষ্ট');
  const potentialGift = isFeeValid ? calculateEnrollmentGift(parsedFee) : 0;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!studentName.trim() || studentName.trim().length < 2) {
      onShowValidationModal('⚠️ তথ্য সম্পূর্ণ করুন', 'অনুগ্রহ করে শিক্ষার্থীর পূর্ণ নাম সঠিকভাবে লিখুন।');
      return;
    }

    if (!studentPhone.trim() || studentPhone.trim().length < 6) {
      onShowValidationModal('⚠️ ফোন নম্বর প্রয়োজন', 'অনুগ্রহ করে শিক্ষার্থীর সঠিক ফোন নম্বরটি প্রবেশ করান।');
      return;
    }

    const finalCourseName = isCustomCourse ? customCourseName.trim() : (customCourseName || 'Innovative Course');
    if (!finalCourseName) {
      onShowValidationModal('⚠️ কোর্স নির্বাচন করুন', 'অনুগ্রহ করে শিক্ষার্থী যে কোর্সে ভর্তি হয়েছে তা নির্বাচন করুন।');
      return;
    }

    if (!isFeeValid) {
      onShowValidationModal(
        '⚠️ সঠিক কোর্স ফি লিখুন',
        `কোর্স ফি ১ থেকে ৳${CONFIG_SETTINGS.MAX_COURSE_PRICE.toLocaleString('en-US')}-এর মধ্যে হতে হবে।`
      );
      return;
    }

    // Submit valid enrollment
    onSubmitEnrollment({
      name: studentName.trim(),
      phone: studentPhone.trim(),
      course: finalCourseName,
      price: parsedFee
    });
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6 pb-20 md:pb-8 animate-in fade-in duration-300">
      
      {/* Top Header */}
      <div className="flex items-center justify-between">
        <div>
          <button
            onClick={onCancel}
            className="inline-flex items-center gap-1.5 text-xs text-slate-500 hover:text-slate-800 transition-colors mb-2 font-medium"
          >
            <ArrowLeft className="w-4 h-4" /> ড্যাশবোর্ডে ফিরে যান
          </button>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2">
            <Sparkles className="w-6 h-6 text-blue-600" />
            <span>✨ নতুন Enrollment</span>
          </h1>
          <p className="text-slate-500 text-xs sm:text-sm mt-1">
            আপনার মাধ্যমে ভর্তি হওয়া শিক্ষার্থীর তথ্য প্রদান করে হাদিয়া যুক্ত করুন।
          </p>
        </div>
      </div>

      {/* Main Form Card */}
      <form onSubmit={handleSubmit} className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-xs space-y-6">
        
        {/* Field 1: Student Full Name */}
        <div className="space-y-2">
          <label htmlFor="student-name" className="block text-xs sm:text-sm font-semibold text-slate-700">
            ১. শিক্ষার্থীর পূর্ণ নাম <span className="text-rose-500">*</span>
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
              <User className="w-5 h-5" />
            </div>
            <input
              id="student-name"
              type="text"
              required
              value={studentName}
              onChange={(e) => setStudentName(e.target.value)}
              placeholder="যেমন: তাহমিদ হাসান"
              className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-slate-900 placeholder-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 transition-all text-sm sm:text-base"
            />
          </div>
        </div>

        {/* Field 2: Student Phone */}
        <div className="space-y-2">
          <label htmlFor="student-phone" className="block text-xs sm:text-sm font-semibold text-slate-700">
            ২. শিক্ষার্থীর ফোন নম্বর <span className="text-rose-500">*</span>
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
              <Phone className="w-5 h-5" />
            </div>
            <input
              id="student-phone"
              type="tel"
              required
              value={studentPhone}
              onChange={(e) => setStudentPhone(e.target.value)}
              placeholder="যেমন: 017XXXXXXXX"
              className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-slate-900 placeholder-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 transition-all text-sm sm:text-base num-font"
            />
          </div>
        </div>

        {/* Field 3: Course Selection */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label htmlFor="course-select" className="block text-xs sm:text-sm font-semibold text-slate-700">
              ৩. কোন Course-এ Enrollment <span className="text-rose-500">*</span>
            </label>
            <button
              type="button"
              onClick={() => {
                setIsCustomCourse(!isCustomCourse);
                if (!isCustomCourse) setSelectedCourseId('custom');
              }}
              className="text-xs text-blue-600 hover:text-blue-700 underline font-medium"
            >
              {isCustomCourse ? 'তালিকা থেকে বাছুন' : 'অন্য কোনো কোর্স?'}
            </button>
          </div>

          {!isCustomCourse ? (
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                <BookOpen className="w-5 h-5" />
              </div>
              <select
                id="course-select"
                value={selectedCourseId}
                onChange={handleCourseSelect}
                className="w-full pl-11 pr-10 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-slate-900 appearance-none focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 transition-all text-sm sm:text-base"
              >
                <option value="" disabled>কোর্স নির্বাচন করুন...</option>
                {INNOVATIVE_COURSES.map((course) => (
                  <option key={course.id} value={course.id}>
                    {course.title} — (ফি: ৳{course.fee.toLocaleString('en-US')})
                  </option>
                ))}
                <option value="custom">অন্যান্য / কাস্টম কোর্স...</option>
              </select>
              <div className="absolute inset-y-0 right-0 pr-3.5 flex items-center pointer-events-none text-slate-400">
                <ChevronDown className="w-4 h-4" />
              </div>
            </div>
          ) : (
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                <GraduationCap className="w-5 h-5" />
              </div>
              <input
                id="custom-course-input"
                type="text"
                required
                value={customCourseName}
                onChange={(e) => setCustomCourseName(e.target.value)}
                placeholder="কোর্সের নাম লিখুন"
                className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-slate-900 placeholder-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 transition-all text-sm sm:text-base"
              />
            </div>
          )}
        </div>

        {/* Field 4: Course Fee */}
        <div className="space-y-2">
          <label htmlFor="course-fee" className="block text-xs sm:text-sm font-semibold text-slate-700">
            ৪. Course Fee (টাকা) <span className="text-rose-500">*</span>
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400 font-bold">
              ৳
            </div>
            <input
              id="course-fee"
              type="number"
              min="1"
              max={CONFIG_SETTINGS.MAX_COURSE_PRICE}
              required
              value={courseFee}
              onChange={(e) => setCourseFee(e.target.value)}
              placeholder="যেমন: 10000"
              className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-slate-900 placeholder-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 transition-all text-sm sm:text-base num-font"
            />
          </div>
          <div className="flex items-center gap-2 pt-1">
            <span className="text-[11px] text-slate-500">দ্রুত ফি নির্বাচন:</span>
            {[8000, 10000, 12000, 15000].map((quickFee) => (
              <button
                key={quickFee}
                type="button"
                onClick={() => setCourseFee(String(quickFee))}
                className="text-[11px] px-2 py-0.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200 transition-colors num-font"
              >
                ৳{quickFee.toLocaleString('en-US')}
              </button>
            ))}
          </div>
        </div>

        {/* DYNAMIC REAL-TIME PREVIEW (Strict requirement: DO NOT expose 25% commission rate, use creative language) */}
        {isFeeValid && activeCourseDisplayName && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-5 rounded-2xl bg-blue-50/70 border border-blue-200 space-y-3"
          >
            <div className="text-xs text-blue-800 flex items-center gap-1.5 font-semibold">
              <Sparkles className="w-4 h-4 text-blue-600" />
              <span>সম্ভাব্য হাদিয়ার প্রিভিউ</span>
            </div>

            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
              আপনার মাধ্যমে একজন শিক্ষার্থী <strong className="text-slate-900 font-bold">‘{activeCourseDisplayName}’</strong> Course-এ সফলভাবে Enrollment হলে আপনার সম্ভাব্য হাদিয়া:
            </p>

            <div className="text-2xl sm:text-3xl font-extrabold text-emerald-600 num-font">
              {formatTaka(potentialGift)}
            </div>
          </motion.div>
        )}

        {/* Submit Button */}
        <div className="pt-2">
          <button
            id="add-enrollment-submit-btn"
            type="submit"
            className="w-full py-4 px-6 rounded-2xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-base shadow-lg shadow-blue-600/20 flex items-center justify-center gap-2 transition-all duration-200 active:scale-[0.98]"
          >
            <span>✨ আমার অর্জনে যোগ করুন</span>
          </button>
        </div>

      </form>

    </div>
  );
};
