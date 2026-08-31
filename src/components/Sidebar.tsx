import React from 'react';
import {
  Home,
  PlusCircle,
  History,
  Award,
  BookOpen,
  Calculator,
  HelpCircle,
  Sparkles,
  ExternalLink,
  PhoneCall,
  MessageCircle
} from 'lucide-react';
import { ActiveTab } from '../types';
import { CONFIG_SETTINGS } from '../data/courses';

interface SidebarProps {
  activeTab: ActiveTab;
  onTabChange: (tab: ActiveTab) => void;
  enrollmentCount: number;
  onOpenMessenger: () => void;
  onOpenWelcome: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeTab,
  onTabChange,
  enrollmentCount,
  onOpenMessenger,
  onOpenWelcome
}) => {
  const menuItems = [
    {
      id: 'home' as ActiveTab,
      label: 'মূল ড্যাশবোর্ড',
      sublabel: 'ওভারভিউ ও ব্যালেন্স',
      icon: Home,
    },
    {
      id: 'new-enrollment' as ActiveTab,
      label: 'নতুন Enrollment',
      sublabel: 'শিক্ষার্থী যোগ করুন',
      icon: PlusCircle,
      highlight: true
    },
    {
      id: 'calculator' as ActiveTab,
      label: 'সম্ভাব্য আয়ের হিসাব',
      sublabel: 'হাদিয়া ক্যালকুলেটর',
      icon: Calculator,
    },
    {
      id: 'history' as ActiveTab,
      label: 'আমার Record',
      sublabel: 'তারিখভিত্তিক হিসাব',
      icon: History,
      badge: enrollmentCount > 0 ? `${enrollmentCount}` : undefined
    },
    {
      id: 'withdraw' as ActiveTab,
      label: 'অর্জন গ্রহণ',
      sublabel: 'হাদিয়া উত্তোলনের আবেদন',
      icon: Award,
    },
    {
      id: 'courses' as ActiveTab,
      label: 'কোর্স তালিকা ও লিংক',
      sublabel: 'সব কোর্স ও ফি সমূহ',
      icon: BookOpen,
    },
    {
      id: 'guide' as ActiveTab,
      label: 'প্রোগ্রাম গাইড',
      sublabel: 'নিয়মাবলী ও শর্তসমূহ',
      icon: HelpCircle,
    }
  ];

  return (
    <aside className="hidden lg:flex flex-col w-64 xl:w-72 bg-white border-r border-slate-200 p-4 space-y-6 shrink-0 sticky top-20 h-[calc(100vh-5rem)] overflow-y-auto">
      
      {/* Navigation List */}
      <div className="space-y-1.5 flex-1">
        <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider px-3 mb-2">
          প্রধান মেন্যু
        </div>

        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;

          return (
            <button
              key={item.id}
              id={`sidebar-nav-${item.id}`}
              onClick={() => onTabChange(item.id)}
              className={`w-full flex items-center justify-between p-3 rounded-2xl transition-all duration-200 text-left group ${
                isActive
                  ? 'bg-blue-600 text-white font-semibold shadow-md shadow-blue-600/20'
                  : item.highlight
                  ? 'bg-blue-50/70 text-blue-800 border border-blue-200/80 hover:border-blue-300 hover:bg-blue-100/60'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
              }`}
            >
              <div className="flex items-center gap-3 min-w-0">
                <div
                  className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                    isActive
                      ? 'bg-white/20 text-white'
                      : item.highlight
                      ? 'bg-blue-100 text-blue-600'
                      : 'bg-slate-100 text-slate-500 group-hover:text-slate-800'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                </div>
                <div className="truncate">
                  <div className="text-sm font-semibold truncate leading-tight">
                    {item.label}
                  </div>
                  <div
                    className={`text-[11px] truncate mt-0.5 ${
                      isActive ? 'text-blue-100' : 'text-slate-400'
                    }`}
                  >
                    {item.sublabel}
                  </div>
                </div>
              </div>

              {item.badge && (
                <span
                  className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                    isActive
                      ? 'bg-white text-blue-700'
                      : 'bg-blue-50 text-blue-700 border border-blue-200'
                  }`}
                >
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Support Card */}
      <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 text-xs space-y-3">
        <div className="flex items-center justify-between">
          <span className="font-bold text-slate-800 flex items-center gap-1.5">
            <PhoneCall className="w-3.5 h-3.5 text-emerald-600" />
            অফিসিয়াল হেল্পলাইন
          </span>
          <span className="text-[10px] text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full font-medium">
            Active
          </span>
        </div>

        <p className="text-slate-500 leading-relaxed text-[11px]">
          কোনো সমস্যা বা অনুসন্ধানে আমাদের টিম সার্বক্ষণিক সহায়তার জন্য প্রস্তুত।
        </p>

        <div className="grid grid-cols-2 gap-2 pt-1">
          <a
            href={`https://wa.me/${CONFIG_SETTINGS.WHATSAPP_NUMBER}`}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-xl bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-emerald-700 font-semibold flex items-center justify-center gap-1 text-[11px] transition-colors"
          >
            <MessageCircle className="w-3.5 h-3.5" /> WhatsApp
          </a>

          <button
            onClick={onOpenMessenger}
            className="p-2 rounded-xl bg-blue-50 hover:bg-blue-100 border border-blue-200 text-blue-700 font-semibold flex items-center justify-center gap-1 text-[11px] transition-colors"
          >
            <span>💙</span> Messenger
          </button>
        </div>
      </div>
    </aside>
  );
};
