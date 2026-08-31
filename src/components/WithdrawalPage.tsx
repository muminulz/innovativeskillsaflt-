import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Award,
  Wallet,
  CheckCircle2,
  Clock,
  MessageCircle,
  Users,
  CheckSquare,
  Square,
  Sparkles,
  ArrowRight,
  AlertCircle,
  BookOpen,
  Phone,
  Calendar,
  Layers
} from 'lucide-react';
import { Enrollment, Withdrawal } from '../types';
import { CONFIG_SETTINGS } from '../data/courses';
import {
  calculateEnrollmentGift,
  formatTaka,
  formatBanglaDate,
  formatBanglaDateTime,
  get35HourRemaining,
  buildDetailedWithdrawalMessage
} from '../services/storage';

interface WithdrawalPageProps {
  affiliateName: string;
  availableBalance: number;
  totalEnrollmentsCount: number;
  availableEnrollments: Enrollment[];
  withdrawals: Withdrawal[];
  onRequestWithdrawalForStudents: (studentIds: string[]) => void;
  onShowAlertModal: (title: string, message: string) => void;
}

export const WithdrawalPage: React.FC<WithdrawalPageProps> = ({
  affiliateName,
  availableBalance,
  totalEnrollmentsCount,
  availableEnrollments,
  withdrawals,
  onRequestWithdrawalForStudents,
  onShowAlertModal
}) => {
  // Store selected student enrollment IDs for the claim
  const [selectedIds, setSelectedIds] = useState<string[]>(() => {
    // Default select all available students if any
    return availableEnrollments.map((e) => e.id);
  });

  // Calculate sum of gifts for selected students
  const { selectedStudents, totalSelectedAmount } = useMemo(() => {
    const selected = availableEnrollments.filter((e) => selectedIds.includes(e.id));
    const total = selected.reduce((sum, e) => sum + calculateEnrollmentGift(e.price), 0);
    return { selectedStudents: selected, totalSelectedAmount: total };
  }, [availableEnrollments, selectedIds]);

  // Toggle single student
  const handleToggleStudent = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  // Select all / Deselect all
  const handleSelectAll = () => {
    if (selectedIds.length === availableEnrollments.length) {
      setSelectedIds([]);
    } else {
      setSelectedIds(availableEnrollments.map((e) => e.id));
    }
  };

  // Submit withdrawal request
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (availableEnrollments.length === 0) {
      onShowAlertModal(
        'কোনো উপলব্ধ হাদিয়া নেই',
        'উত্তোলন করার জন্য আপনার কোনো উপলব্ধ Enrollment নেই। নতুন শিক্ষার্থী সফলভাবে এনরোল হলে হাদিয়া যোগ হবে।'
      );
      return;
    }

    if (selectedIds.length === 0) {
      onShowAlertModal(
        'শিক্ষার্থী নির্বাচন করুন',
        'অর্জন গ্রহণের রিকোয়েস্ট পাঠাতে অনুগ্রহ করে তালিকা থেকে কমপক্ষে একজন শিক্ষার্থী নির্বাচন করুন।'
      );
      return;
    }

    // Build the formatted detailed WhatsApp message
    const remainingAfterClaim = Math.max(0, availableBalance - totalSelectedAmount);
    const messageText = buildDetailedWithdrawalMessage(
      affiliateName,
      selectedStudents,
      totalSelectedAmount,
      remainingAfterClaim
    );

    const encodedMsg = encodeURIComponent(messageText);
    const whatsappUrl = `https://wa.me/${CONFIG_SETTINGS.WHATSAPP_NUMBER}?text=${encodedMsg}`;

    // Process storage and change status to PENDING
    onRequestWithdrawalForStudents(selectedIds);

    // Reset selection
    setSelectedIds([]);

    // Open WhatsApp
    window.open(whatsappUrl, '_blank');
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6 pb-20 md:pb-8 animate-in fade-in duration-300">
      
      {/* Title & Subtitle */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2">
          <span className="text-emerald-600">💫</span>
          <span>আপনার অর্জিত হাদিয়া গ্রহণ করুন</span>
        </h1>
        <p className="text-slate-500 text-xs sm:text-sm mt-1">
          যেসব শিক্ষার্থীর অর্জিত হাদিয়া আপনি গ্রহণ করতে চান তাদের নির্বাচন করুন। আবেদন করার পর হাদিয়া প্রক্রিয়াধীন হবে এবং ৩৫ ঘণ্টার মধ্যে স্বয়ংক্রিয়ভাবে সম্পন্ন হবে।
        </p>
      </div>

      {/* Available Balance Showcase */}
      <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-xs relative overflow-hidden">
        <div className="flex items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
              <Wallet className="w-4 h-4 text-emerald-600" />
              <span>বর্তমান উপলব্ধ হাদিয়া (Available Balance)</span>
            </div>
            <div className="text-4xl sm:text-5xl font-black text-emerald-600 num-font tracking-tight">
              {formatTaka(availableBalance)}
            </div>
            <div className="text-xs text-slate-500 pt-1 flex items-center gap-2">
              <span>উপলব্ধ শিক্ষার্থী: <strong className="text-slate-800 num-font">{availableEnrollments.length} জন</strong></span>
              <span>•</span>
              <span>৩৫ ঘণ্টা স্বয়ংক্রিয় প্রসেসিং</span>
            </div>
          </div>

          <div className="hidden sm:flex w-16 h-16 rounded-2xl bg-emerald-50 border border-emerald-100 items-center justify-center text-emerald-600 shrink-0">
            <Award className="w-8 h-8" />
          </div>
        </div>
      </div>

      {/* Main Form: Student Selection */}
      <form onSubmit={handleSubmit} className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-xs space-y-6">
        
        {/* Header of Selection */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100">
          <div>
            <h2 className="text-base sm:text-lg font-bold text-slate-900 flex items-center gap-2">
              <Users className="w-5 h-5 text-blue-600" />
              <span>শিক্ষার্থী নির্বাচন করুন (হাদিয়া গ্রহণের জন্য)</span>
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              একাধিক শিক্ষার্থী নির্বাচন করে একসাথে রিকোয়েস্ট পাঠাতে পারবেন
            </p>
          </div>

          {availableEnrollments.length > 0 && (
            <button
              type="button"
              onClick={handleSelectAll}
              className="self-start sm:self-auto py-1.5 px-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              {selectedIds.length === availableEnrollments.length ? (
                <>
                  <CheckSquare className="w-4 h-4 text-blue-600" />
                  <span>সব আনচেক করুন</span>
                </>
              ) : (
                <>
                  <Square className="w-4 h-4 text-slate-400" />
                  <span>সব সিলেক্ট করুন ({availableEnrollments.length})</span>
                </>
              )}
            </button>
          )}
        </div>

        {/* List of Available Students */}
        {availableEnrollments.length === 0 ? (
          <div className="p-8 text-center bg-slate-50 rounded-2xl border border-dashed border-slate-200 space-y-2">
            <div className="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center text-slate-500 mx-auto">
              <Users className="w-5 h-5" />
            </div>
            <div className="text-sm font-bold text-slate-800">বর্তমানে কোনো উপলব্ধ শিক্ষার্থী নেই</div>
            <p className="text-xs text-slate-500 max-w-sm mx-auto">
              আপনার সকল শিক্ষার্থীর হাদিয়া ইতিমধ্যে রিকোয়েস্ট করা হয়েছে অথবা কোনো নতুন এনরোলমেন্ট নেই।
            </p>
          </div>
        ) : (
          <div className="space-y-3 max-h-[380px] overflow-y-auto pr-1">
            {availableEnrollments.map((item) => {
              const isSelected = selectedIds.includes(item.id);
              const gift = calculateEnrollmentGift(item.price);

              return (
                <div
                  key={item.id}
                  onClick={() => handleToggleStudent(item.id)}
                  className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-start justify-between gap-3 select-none ${
                    isSelected
                      ? 'bg-blue-50/70 border-blue-300 ring-1 ring-blue-300 shadow-xs'
                      : 'bg-slate-50 border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-start gap-3 min-w-0">
                    <div className="pt-0.5">
                      {isSelected ? (
                        <CheckSquare className="w-5 h-5 text-blue-600 shrink-0" />
                      ) : (
                        <Square className="w-5 h-5 text-slate-400 shrink-0" />
                      )}
                    </div>

                    <div className="min-w-0 space-y-1">
                      <div className="font-bold text-slate-900 text-sm flex items-center gap-2">
                        <span>{item.name}</span>
                        <span className="text-[11px] text-slate-500 font-normal num-font flex items-center gap-1">
                          <Phone className="w-3 h-3 text-slate-400" />
                          {item.phone}
                        </span>
                      </div>

                      <div className="text-xs font-semibold text-blue-700 truncate">
                        {item.course}
                      </div>

                      <div className="text-[11px] text-slate-500 num-font flex items-center gap-1">
                        <Calendar className="w-3 h-3 text-slate-400" />
                        <span>ভর্তির সময়: {formatBanglaDateTime(item.date)}</span>
                      </div>
                    </div>
                  </div>

                  <div className="text-right shrink-0">
                    <div className="text-[10px] text-slate-400">অর্জিত হাদিয়া</div>
                    <div className="text-base font-extrabold text-emerald-600 num-font">
                      {formatTaka(gift)}
                    </div>
                    <div className="text-[10px] text-slate-400 num-font">
                      ফি: {formatTaka(item.price)}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Selected Summary Card */}
        {availableEnrollments.length > 0 && (
          <div className="p-4 rounded-2xl bg-gradient-to-r from-slate-900 to-slate-800 text-white flex items-center justify-between gap-4">
            <div>
              <div className="text-xs text-slate-300 font-medium">
                নির্বাচিত শিক্ষার্থী: <strong className="text-white num-font">{selectedStudents.length} জন</strong>
              </div>
              <div className="text-xs text-slate-400 mt-0.5">
                আবেদনের সাথে সাথে ব্যালেন্স প্রক্রিয়াধীন (Pending) হবে
              </div>
            </div>

            <div className="text-right shrink-0">
              <div className="text-xs text-emerald-300 font-semibold">মোট Claim হাদিয়া</div>
              <div className="text-2xl sm:text-3xl font-black text-emerald-400 num-font">
                {formatTaka(totalSelectedAmount)}
              </div>
            </div>
          </div>
        )}

        {/* WhatsApp Notice & Processing Info */}
        <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 space-y-2">
          <div className="flex items-center gap-2 text-xs font-bold text-emerald-800">
            <MessageCircle className="w-4 h-4 text-emerald-600" />
            <span>অফিসিয়াল WhatsApp ভেরিফিকেশন & স্বয়ংক্রিয় প্রসেসিং</span>
          </div>
          <p className="text-[11px] text-slate-600 leading-relaxed">
            রিকোয়েস্ট পাঠানোর সাথে সাথে নির্বাচিত শিক্ষার্থীদের নাম, ফোন নম্বর, কোর্স ফি এবং ভর্তির সুনির্দিষ্ট সময়সহ একটি বিস্তারিত বার্তা আমাদের হেল্পলাইনে ({CONFIG_SETTINGS.WHATSAPP_DISPLAY}) পৌঁছে যাবে। আবেদনের পর কার্যক্রম যাচাই ও স্বয়ংক্রিয়ভাবে সম্পন্ন (Completed) হবে।
          </p>
        </div>

        {/* Submit Button */}
        <div>
          <button
            id="send-withdrawal-request-btn"
            type="submit"
            disabled={selectedIds.length === 0 || totalSelectedAmount <= 0}
            className={`w-full py-4 px-6 rounded-2xl font-bold text-base shadow-lg flex items-center justify-center gap-2 transition-all duration-200 active:scale-[0.98] ${
              selectedIds.length > 0 && totalSelectedAmount > 0
                ? 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-emerald-600/20 cursor-pointer'
                : 'bg-slate-100 text-slate-400 border border-slate-200 cursor-not-allowed'
            }`}
          >
            <MessageCircle className="w-5 h-5" />
            <span>
              💫 আমার অর্জন গ্রহণের Request পাঠান ({formatTaka(totalSelectedAmount)})
            </span>
          </button>
        </div>

      </form>

      {/* Existing Withdrawal Requests Record with live tracker */}
      {withdrawals.length > 0 && (
        <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <Clock className="w-4 h-4 text-blue-600" />
              <span>উত্তোলনের আবেদনসমূহ ও স্ট্যাটাস</span>
            </h3>
            <span className="text-xs text-slate-400 num-font">মোট {withdrawals.length}টি রিকোয়েস্ট</span>
          </div>

          <div className="divide-y divide-slate-100">
            {withdrawals.map((w) => {
              const remaining = get35HourRemaining(w.date);
              const isPending = w.status === 'PENDING';

              return (
                <div key={w.id} className="py-4 space-y-2.5">
                  <div className="flex items-start justify-between gap-3 text-xs">
                    <div>
                      <div className="font-extrabold text-slate-900 num-font text-base">
                        {formatTaka(w.amount)}
                      </div>
                      <div className="text-slate-500 text-[11px] num-font mt-0.5 flex items-center gap-1">
                        <Calendar className="w-3 h-3 text-slate-400" />
                        <span>রিকোয়েস্ট সময়: {formatBanglaDateTime(w.date)}</span>
                      </div>
                      {w.studentNames && w.studentNames.length > 0 && (
                        <div className="text-[11px] text-slate-600 mt-1">
                          শিক্ষার্থী ({w.studentNames.length} জন): <strong>{w.studentNames.join(', ')}</strong>
                        </div>
                      )}
                    </div>

                    <div className="text-right shrink-0">
                      {isPending ? (
                        <div className="space-y-1">
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-700 font-semibold text-[11px]">
                            <Clock className="w-3 h-3 text-amber-600 animate-spin" />
                            <span>প্রক্রিয়াধীন</span>
                          </span>
                          <div className="text-[10px] text-amber-800 font-medium num-font">
                            {remaining.text}
                          </div>
                        </div>
                      ) : w.status === 'APPROVED' ? (
                        <div className="space-y-1">
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 font-semibold text-[11px]">
                            <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                            <span>স্বয়ংক্রিয়ভাবে সম্পন্ন (COMPLETED ✓)</span>
                          </span>
                          {w.completedAt && (
                            <div className="text-[10px] text-slate-400 num-font">
                              {formatBanglaDateTime(w.completedAt)}
                            </div>
                          )}
                        </div>
                      ) : (
                        <span className="px-2.5 py-1 rounded-full bg-rose-50 border border-rose-200 text-rose-700 font-semibold text-[11px]">
                          বাতিল
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Progress Bar for Pending Requests */}
                  {isPending && (
                    <div className="space-y-1 pt-1">
                      <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-amber-400 to-emerald-500 transition-all duration-500"
                          style={{ width: `${remaining.percent}%` }}
                        />
                      </div>
                      <div className="flex justify-between text-[10px] text-slate-400 num-font">
                        <span>রিকোয়েস্ট গ্রহণ</span>
                        <span>কার্যক্রম চলমান</span>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

    </div>
  );
};

