import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  History,
  Calendar,
  Filter,
  Trash2,
  Search,
  ArrowUpDown,
  BookOpen,
  User,
  Phone,
  Gift,
  DollarSign,
  AlertTriangle,
  FileSpreadsheet,
  RefreshCw
} from 'lucide-react';
import { Enrollment } from '../types';
import {
  calculateEnrollmentGift,
  formatTaka,
  formatBanglaDate
} from '../services/storage';

interface HistoryPageProps {
  enrollments: Enrollment[];
  onDeleteRecord: (id: string) => void;
  onClearAll: () => void;
  onRequestConfirmModal: (title: string, message: string, onConfirm: () => void) => void;
}

type QuickFilter = 'all' | 'today' | '7days' | 'thisMonth';

export const HistoryPage: React.FC<HistoryPageProps> = ({
  enrollments,
  onDeleteRecord,
  onClearAll,
  onRequestConfirmModal
}) => {
  const [quickFilter, setQuickFilter] = useState<QuickFilter>('all');
  const [fromDate, setFromDate] = useState<string>('');
  const [toDate, setToDate] = useState<string>('');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Handle Quick filter selections
  const handleQuickFilter = (type: QuickFilter) => {
    setQuickFilter(type);
    const now = new Date();

    if (type === 'all') {
      setFromDate('');
      setToDate('');
    } else if (type === 'today') {
      const todayStr = now.toISOString().split('T')[0];
      setFromDate(todayStr);
      setToDate(todayStr);
    } else if (type === '7days') {
      const past7 = new Date();
      past7.setDate(now.getDate() - 7);
      setFromDate(past7.toISOString().split('T')[0]);
      setToDate(now.toISOString().split('T')[0]);
    } else if (type === 'thisMonth') {
      const firstDay = new Date(now.getFullYear(), now.getMonth(), 1);
      setFromDate(firstDay.toISOString().split('T')[0]);
      setToDate(now.toISOString().split('T')[0]);
    }
  };

  // Filter enrollments based on date range & search
  const filteredEnrollments = useMemo(() => {
    return enrollments.filter((item) => {
      // Date filtering
      const itemDate = new Date(item.date);
      const itemDateStr = item.date.split('T')[0];

      if (fromDate && itemDateStr < fromDate) {
        return false;
      }
      if (toDate && itemDateStr > toDate) {
        return false;
      }

      // Search query filtering
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const matchesName = item.name.toLowerCase().includes(q);
        const matchesPhone = item.phone.toLowerCase().includes(q);
        const matchesCourse = item.course.toLowerCase().includes(q);
        if (!matchesName && !matchesPhone && !matchesCourse) {
          return false;
        }
      }

      return true;
    });
  }, [enrollments, fromDate, toDate, searchQuery]);

  // Two summary metrics ONLY for currently selected date range
  const filteredMetrics = useMemo(() => {
    let totalValue = 0;
    let totalGift = 0;

    for (const item of filteredEnrollments) {
      totalValue += item.price;
      totalGift += calculateEnrollmentGift(item.price);
    }

    return {
      totalValue,
      totalGift,
      count: filteredEnrollments.length
    };
  }, [filteredEnrollments]);

  // Handle Delete Single Record
  const handleDeleteClick = (record: Enrollment) => {
    onRequestConfirmModal(
      'এই Record মুছবেন?',
      `শিক্ষার্থী '${record.name}'-এর Enrollment রেকর্ড মুছলে এর অর্জিত হাদিয়া (${formatTaka(calculateEnrollmentGift(record.price))}) আপনার Balance থেকে বাদ যাবে।`,
      () => {
        onDeleteRecord(record.id);
      }
    );
  };

  // Handle Clear All History
  const handleClearAllClick = () => {
    onRequestConfirmModal(
      'সব History Clear করবেন?',
      'এটি আপনার সব Enrollment Record এবং সংশ্লিষ্ট অর্জনের হিসাব মুছে দেবে। এই কাজটি অপরিবর্তনীয়।',
      () => {
        onClearAll();
      }
    );
  };

  return (
    <div className="space-y-6 pb-20 md:pb-8 animate-in fade-in duration-300">
      
      {/* Title & Subtitle */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2">
            <span className="text-blue-600">☷</span>
            <span>আমার Enrollment Record</span>
          </h1>
          <p className="text-slate-500 text-xs sm:text-sm mt-1">
            তারিখ অনুযায়ী আপনার Enrollment এবং অর্জনের হিসাব দেখুন।
          </p>
        </div>

        {enrollments.length > 0 && (
          <button
            id="clear-all-history-btn"
            onClick={handleClearAllClick}
            className="self-start sm:self-auto py-2 px-4 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 hover:text-rose-800 border border-rose-200 text-xs font-semibold flex items-center gap-1.5 transition-colors"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>🗑️ Clear History</span>
          </button>
        )}
      </div>

      {/* TOP TWO SUMMARY CARDS (Calculates ONLY for the currently selected date range) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        
        {/* Summary Card 1: মোট Enrollment Value */}
        <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-xs relative overflow-hidden">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
              মোট Enrollment Value
            </span>
            <div className="w-9 h-9 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-600">
              <DollarSign className="w-5 h-5" />
            </div>
          </div>

          <div className="text-3xl font-black text-slate-900 num-font">
            {formatTaka(filteredMetrics.totalValue)}
          </div>
          <div className="text-xs text-slate-500 mt-1">
            নির্বাচিত ফিল্টারে মোট {filteredMetrics.count}টি এনরোলমেন্ট
          </div>
        </div>

        {/* Summary Card 2: মোট হাদিয়া */}
        <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-xs relative overflow-hidden">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-emerald-600 uppercase tracking-wider">
              মোট হাদিয়া
            </span>
            <div className="w-9 h-9 rounded-xl bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-600">
              <Gift className="w-5 h-5" />
            </div>
          </div>

          <div className="text-3xl font-black text-emerald-600 num-font">
            {formatTaka(filteredMetrics.totalGift)}
          </div>
          <div className="text-xs text-slate-500 mt-1">
            নির্বাচিত সময়সীমার মোট অর্জিত হাদিয়া
          </div>
        </div>

      </div>

      {/* DATE FILTERS & SEARCH BAR */}
      <div className="bg-white border border-slate-200 rounded-3xl p-5 sm:p-6 shadow-xs space-y-4">
        
        {/* Quick Filter Buttons */}
        <div className="flex flex-wrap items-center gap-2 pb-1">
          <span className="text-xs font-semibold text-slate-500 mr-1 flex items-center gap-1">
            <Filter className="w-3.5 h-3.5 text-blue-600" /> ফিল্টার:
          </span>
          {[
            { id: 'all' as QuickFilter, label: 'সব History' },
            { id: 'today' as QuickFilter, label: 'আজ' },
            { id: '7days' as QuickFilter, label: 'গত ৭ দিন' },
            { id: 'thisMonth' as QuickFilter, label: 'এই মাস' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => handleQuickFilter(tab.id)}
              className={`py-1.5 px-3.5 rounded-xl text-xs font-semibold transition-all ${
                quickFilter === tab.id
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900 border border-slate-200'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Custom Date Pickers & Search Input */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          
          {/* From Date */}
          <div className="space-y-1">
            <label className="text-[11px] font-semibold text-slate-500 flex items-center gap-1">
              <Calendar className="w-3 h-3 text-slate-400" /> From Date
            </label>
            <input
              type="date"
              value={fromDate}
              onChange={(e) => {
                setFromDate(e.target.value);
                setQuickFilter('all');
              }}
              className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600"
            />
          </div>

          {/* To Date */}
          <div className="space-y-1">
            <label className="text-[11px] font-semibold text-slate-500 flex items-center gap-1">
              <Calendar className="w-3 h-3 text-slate-400" /> To Date
            </label>
            <input
              type="date"
              value={toDate}
              onChange={(e) => {
                setToDate(e.target.value);
                setQuickFilter('all');
              }}
              className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600"
            />
          </div>

          {/* Search Input */}
          <div className="space-y-1">
            <label className="text-[11px] font-semibold text-slate-500 flex items-center gap-1">
              <Search className="w-3 h-3 text-slate-400" /> শিক্ষার্থী / কোর্স অনুসন্ধান
            </label>
            <div className="relative">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="নাম, ফোন বা কোর্স..."
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 placeholder-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 text-xs"
                >
                  ✕
                </button>
              )}
            </div>
          </div>

        </div>

      </div>

      {/* HISTORY TABLE / MOBILE CARDS */}
      <div className="bg-white border border-slate-200 rounded-3xl shadow-xs overflow-hidden">
        
        {filteredEnrollments.length === 0 ? (
          <div className="text-center py-16 px-4 space-y-3">
            <div className="w-14 h-14 rounded-2xl bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-400 mx-auto">
              <History className="w-7 h-7" />
            </div>
            <h3 className="text-lg font-bold text-slate-900">কোনো Enrollment রেকর্ড পাওয়া যায়নি</h3>
            <p className="text-slate-500 text-xs max-w-sm mx-auto">
              {enrollments.length === 0
                ? 'এখনও কোনো শিক্ষার্থী যোগ করেননি। ‘নতুন Enrollment’ অপশন থেকে প্রথম শিক্ষার্থী যোগ করুন।'
                : 'আপনার নির্বাচিত ফিল্টারের সাথে কোনো রেকর্ড মেলেনি। অন্য তারিখ বা ফিল্টার নির্বাচন করুন।'}
            </p>
          </div>
        ) : (
          <>
            {/* Desktop Table View */}
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full text-left text-xs text-slate-700">
                <thead className="bg-slate-50 text-slate-500 border-b border-slate-200 uppercase tracking-wider font-semibold">
                  <tr>
                    <th scope="col" className="px-6 py-4">Student</th>
                    <th scope="col" className="px-6 py-4">Course</th>
                    <th scope="col" className="px-6 py-4">Course Fee</th>
                    <th scope="col" className="px-6 py-4">অর্জিত হাদিয়া</th>
                    <th scope="col" className="px-6 py-4">Date</th>
                    <th scope="col" className="px-6 py-4 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredEnrollments.map((record) => {
                    const giftAmount = calculateEnrollmentGift(record.price);

                    return (
                      <tr
                        key={record.id}
                        className="hover:bg-slate-50 transition-colors"
                      >
                        {/* Student */}
                        <td className="px-6 py-4">
                          <div className="font-bold text-slate-900 text-sm">
                            {record.name}
                          </div>
                          <div className="text-slate-500 text-[11px] flex items-center gap-1 num-font mt-0.5">
                            <Phone className="w-3 h-3 text-slate-400" />
                            {record.phone}
                          </div>
                        </td>

                        {/* Course */}
                        <td className="px-6 py-4">
                          <div className="font-semibold text-slate-800">
                            {record.course}
                          </div>
                        </td>

                        {/* Course Fee */}
                        <td className="px-6 py-4 font-bold text-slate-900 num-font text-sm">
                          {formatTaka(record.price)}
                        </td>

                        {/* অর্জিত হাদিয়া */}
                        <td className="px-6 py-4">
                          <span className="inline-flex items-center px-2.5 py-1 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 font-bold num-font text-sm">
                            {formatTaka(giftAmount)}
                          </span>
                        </td>

                        {/* Date */}
                        <td className="px-6 py-4 text-slate-500 num-font">
                          {formatBanglaDate(record.date)}
                        </td>

                        {/* Action (Delete button 🗑️) */}
                        <td className="px-6 py-4 text-right">
                          <button
                            id={`delete-enrollment-${record.id}`}
                            onClick={() => handleDeleteClick(record)}
                            className="p-2 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-600 hover:text-rose-800 border border-rose-200 transition-colors"
                            title="এই রেকর্ড মুছুন"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Mobile Card List View */}
            <div className="md:hidden divide-y divide-slate-100">
              {filteredEnrollments.map((record) => {
                const giftAmount = calculateEnrollmentGift(record.price);

                return (
                  <div key={record.id} className="p-4 space-y-3">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <div className="font-bold text-slate-900 text-base">
                          {record.name}
                        </div>
                        <div className="text-slate-500 text-xs flex items-center gap-1 num-font mt-0.5">
                          <Phone className="w-3 h-3 text-slate-400" />
                          {record.phone}
                        </div>
                      </div>

                      {/* Delete button */}
                      <button
                        onClick={() => handleDeleteClick(record)}
                        className="p-2 rounded-xl bg-rose-50 text-rose-600 border border-rose-200 text-xs"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="text-xs text-blue-700 font-semibold">
                      {record.course}
                    </div>

                    <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-100 text-xs">
                      <div>
                        <span className="text-slate-400 text-[10px]">কোর্স ফি:</span>
                        <div className="font-bold text-slate-900 num-font text-sm">
                          {formatTaka(record.price)}
                        </div>
                      </div>

                      <div>
                        <span className="text-slate-400 text-[10px]">অর্জিত হাদিয়া:</span>
                        <div className="font-bold text-emerald-600 num-font text-sm">
                          {formatTaka(giftAmount)}
                        </div>
                      </div>
                    </div>

                    <div className="text-[11px] text-slate-500 num-font">
                      তারিখ: {formatBanglaDate(record.date)}
                    </div>
                  </div>
                );
              })}
            </div>
          </>
        )}

      </div>

    </div>
  );
};
