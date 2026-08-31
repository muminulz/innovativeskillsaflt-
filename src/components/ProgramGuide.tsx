import React from 'react';
import {
  HelpCircle,
  Award,
  Gift,
  ShieldCheck,
  CheckCircle2,
  Database,
  Target,
  Sparkles,
  PhoneCall,
  GraduationCap,
  MessageCircle
} from 'lucide-react';
import { CONFIG_SETTINGS } from '../data/courses';

export const ProgramGuide: React.FC = () => {
  return (
    <div className="max-w-3xl mx-auto space-y-8 pb-20 md:pb-8 animate-in fade-in duration-300">
      
      {/* Title */}
      <div>
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-semibold uppercase tracking-wider mb-2">
          <GraduationCap className="w-4 h-4" />
          {CONFIG_SETTINGS.INSTITUTE_NAME}
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2">
          <HelpCircle className="w-6 h-6 text-blue-600" />
          <span>Affiliate Program Guide</span>
        </h1>
        <p className="text-slate-500 text-xs sm:text-sm mt-1">
          অ্যাফিলিয়েট আর্নিং ড্যাশবোর্ড ব্যবহারের পূর্ণাঙ্গ নিয়মাবলী ও দিকনির্দেশনা।
        </p>
      </div>

      <div className="space-y-6">
        
        {/* Section 1: আমাদের উদ্দেশ্য */}
        <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-7 shadow-xs space-y-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-600">
              <span className="text-lg">🌱</span>
            </div>
            <h2 className="text-lg sm:text-xl font-bold text-slate-900">১. আমাদের উদ্দেশ্য</h2>
          </div>
          <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
            {CONFIG_SETTINGS.INSTITUTE_NAME}-এর লক্ষ্য হলো বাংলাদেশের তরুণ প্রজন্মকে আন্তর্জাতিক মানের আইটি দক্ষতা ও এআই প্রযুক্তিতে দক্ষ করে তোলা। আমাদের অ্যাফিলিয়েট পার্টনারগণ শিক্ষার্থীদের ক্যারিয়ারের সঠিক দিকনির্দেশনা প্রদান করে উপযুক্ত কোর্সে এনরোল করতে সহায়তা করেন এবং প্রতিটি সফল এনরোলমেন্টের জন্য বিশেষ সম্মানজনক হাদিয়া অর্জন করেন।
          </p>
        </div>

        {/* Section 2: অর্জন ও হাদিয়া */}
        <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-7 shadow-xs space-y-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-600">
              <Gift className="w-5 h-5" />
            </div>
            <h2 className="text-lg sm:text-xl font-bold text-slate-900">২. অর্জন ও হাদিয়া</h2>
          </div>
          <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
            আপনার মাধ্যমে ভর্তি হওয়া প্রতিটি শিক্ষার্থীর তথ্য 'নতুন Enrollment' পৃষ্ঠায় যুক্ত করার সাথে সাথে আপনার অর্জিত হাদিয়ার ব্যালেন্স স্বয়ংক্রিয়ভাবে হিসাব হয়ে মূল ড্যাশবোর্ডে যোগ হবে। আপনি যেকোনো সময় তারিখভিত্তিক ফিল্টার ব্যবহার করে আপনার সফল এনরোলমেন্ট ও অর্জনের রেকর্ড পরীক্ষা করতে পারেন।
          </p>
        </div>

        {/* Section 3: বিশেষ মাইলস্টোন */}
        <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-7 shadow-xs space-y-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-amber-50 border border-amber-100 flex items-center justify-center text-amber-600">
              <Target className="w-5 h-5" />
            </div>
            <h2 className="text-lg sm:text-xl font-bold text-slate-900">৩. বিশেষ মাইলস্টোন</h2>
          </div>
          <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
            প্রতিটি অ্যাফিলিয়েটের জন্য রয়েছে মাসিক ৳৫০,০০০ অর্জনের মাইলস্টোন লক্ষ্যমাত্রা। এই লক্ষ্যমাত্রায় পৌঁছালে অতিরিক্ত বিশেষ পারফরম্যান্স বোনাস প্রদান করা হয়। আপনার ড্যাশবোর্ডের প্রোগ্রেস বার আপনাকে সার্বক্ষণিক আপনার দূরত্বের আপডেট জানাবে।
          </p>
        </div>

        {/* Section 4: অর্জন গ্রহণ */}
        <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-7 shadow-xs space-y-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-purple-50 border border-purple-100 flex items-center justify-center text-purple-600">
              <Award className="w-5 h-5" />
            </div>
            <h2 className="text-lg sm:text-xl font-bold text-slate-900">৪. অর্জন গ্রহণ (Withdrawal)</h2>
          </div>
          <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
            আপনার অ্যাকাউন্টে কমপক্ষে ৳১,০০০ উপলব্ধ হাদিয়া জমা হলে আপনি 'অর্জন গ্রহণ' পৃষ্ঠা থেকে এক ক্লিকে রিকোয়েস্ট পাঠাতে পারবেন। রিকোয়েস্ট বাটনে চাপ দিলে স্বয়ংক্রিয়ভাবে একটি পেশাদার বার্তা তৈরি হয়ে আমাদের অফিসিয়াল WhatsApp হেল্পলাইনে ({CONFIG_SETTINGS.WHATSAPP_DISPLAY}) চলে যাবে।
          </p>
        </div>

        {/* Section 5: Verification */}
        <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-7 shadow-xs space-y-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-teal-50 border border-teal-100 flex items-center justify-center text-teal-600">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h2 className="text-lg sm:text-xl font-bold text-slate-900">৫. ভেরিফিকেশন ও নিরাপত্তা</h2>
          </div>
          <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
            শিক্ষার্থীর ভর্তি নিশ্চিতকরণ প্রক্রিয়া সম্পন্ন হওয়ার পর হাদিয়ার অর্থ সরাসরি বিকাশ, নগদ বা ব্যাংক ট্রান্সফারের মাধ্যমে পাঠিয়ে দেওয়া হয়। যেকোনো অসঙ্গতি রোধে সকল ডেটা স্বয়ংক্রিয়ভাবে ভেরিফাই করা হয়।
          </p>
        </div>

        {/* Section 6: Browser Data */}
        <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-7 shadow-xs space-y-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-700">
              <Database className="w-5 h-5" />
            </div>
            <h2 className="text-lg sm:text-xl font-bold text-slate-900">৬. ব্রাউজার ডেটা স্টোরেজ</h2>
          </div>
          <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
            আপনার সকল এনরোলমেন্ট রেকর্ড এবং হিসাব ব্রাউজারের সুরক্ষিত LocalStorage-এ সংরক্ষিত থাকে। পেজ রিফ্রেশ করলেও আপনার ডেটা সুরক্ষিত থাকবে।
          </p>
        </div>

      </div>

      {/* Support CTA */}
      <div className="bg-blue-50/80 border border-blue-100 rounded-3xl p-6 text-center space-y-3">
        <h3 className="text-base sm:text-lg font-bold text-slate-900">
          যেকোনো প্রয়োজনে আমাদের সাথে সরাসরি যোগাযোগ করুন
        </h3>
        <p className="text-xs text-slate-600 max-w-md mx-auto">
          অ্যাফিলিয়েট সংক্রান্ত যেকোনো প্রশ্ন বা সহযোগিতার জন্য আমাদের সাথে WhatsApp-এ যুক্ত হন।
        </p>
        <a
          href={`https://wa.me/${CONFIG_SETTINGS.WHATSAPP_NUMBER}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 py-3 px-6 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs sm:text-sm shadow-sm transition-all active:scale-[0.98]"
        >
          <MessageCircle className="w-4 h-4" />
          <span>WhatsApp-এ মেসেজ পাঠান ({CONFIG_SETTINGS.WHATSAPP_DISPLAY})</span>
        </a>
      </div>

    </div>
  );
};
