import React from 'react';
import {
  GraduationCap,
  Sparkles,
  MessageCircle,
  ExternalLink,
  Wallet,
  Menu,
  X,
  BookOpen,
  Calculator,
  HelpCircle,
  RefreshCw,
  LogOut
} from 'lucide-react';
import { ActiveTab } from '../types';
import { formatTaka } from '../services/storage';
import { CONFIG_SETTINGS } from '../data/courses';

interface NavbarProps {
  affiliateName: string;
  availableBalance: number;
  activeTab: ActiveTab;
  onTabChange: (tab: ActiveTab) => void;
  onOpenMessenger: () => void;
  onOpenWelcomePopup: () => void;
  onResetAccount: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  affiliateName,
  availableBalance,
  activeTab,
  onTabChange,
  onOpenMessenger,
  onOpenWelcomePopup,
  onResetAccount
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  const handleWhatsApp = () => {
    window.open(`https://wa.me/${CONFIG_SETTINGS.WHATSAPP_NUMBER}`, '_blank');
  };

  const navLinks = [
    { id: 'home' as ActiveTab, label: 'হোম ড্যাশবোর্ড' },
    { id: 'new-enrollment' as ActiveTab, label: 'নতুন Enrollment' },
    { id: 'calculator' as ActiveTab, label: 'সম্ভাব্য আয়ের হিসাব' },
    { id: 'history' as ActiveTab, label: 'রেকর্ড ও হিস্ট্রি' },
    { id: 'withdraw' as ActiveTab, label: 'অর্জন গ্রহণ' },
    { id: 'courses' as ActiveTab, label: 'কোর্স তালিকা' },
    { id: 'guide' as ActiveTab, label: 'প্রোগ্রাম গাইড' },
  ];

  return (
    <header className="sticky top-0 z-30 w-full bg-white/95 backdrop-blur-xl border-b border-slate-200 transition-all shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          
          {/* Brand Logo & Name */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => onTabChange('home')}
              className="flex items-center gap-3 text-left focus:outline-none group"
            >
              <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-2xl bg-blue-600 flex items-center justify-center text-white shadow-md shadow-blue-600/20 group-hover:scale-105 transition-transform">
                <GraduationCap className="w-5 h-5 sm:w-6 sm:h-6" />
              </div>
              <div>
                <span className="font-extrabold text-slate-900 text-base sm:text-lg tracking-tight flex items-center gap-1.5">
                  {CONFIG_SETTINGS.INSTITUTE_NAME}
                  <span className="inline-block w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                </span>
                <span className="block text-[11px] sm:text-xs text-blue-600 font-medium tracking-wide">
                  অ্যাফিলিয়েট আর্নিং ড্যাশবোর্ড
                </span>
              </div>
            </button>
          </div>

          {/* Desktop Balance & Action Buttons */}
          <div className="hidden lg:flex items-center gap-3">
            {/* Balance Pill */}
            <button
              id="navbar-balance-pill"
              onClick={() => onTabChange('withdraw')}
              className="flex items-center gap-2.5 px-4 py-2 rounded-2xl bg-slate-50 border border-slate-200 hover:border-emerald-400 hover:bg-white text-left transition-all group shadow-2xs"
            >
              <div className="w-8 h-8 rounded-xl bg-emerald-100/80 border border-emerald-200 flex items-center justify-center text-emerald-600">
                <Wallet className="w-4 h-4" />
              </div>
              <div>
                <div className="text-[10px] text-slate-500 font-medium">উপলব্ধ হাদিয়া</div>
                <div className="text-sm font-bold text-emerald-600 num-font group-hover:text-emerald-700">
                  {formatTaka(availableBalance)}
                </div>
              </div>
            </button>

            {/* Contact Action Buttons */}
            <button
              id="header-whatsapp-btn"
              onClick={handleWhatsApp}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 hover:bg-emerald-100 text-xs font-semibold transition-colors"
              title="WhatsApp-এ কথা বলুন"
            >
              <MessageCircle className="w-4 h-4 text-emerald-600" />
              <span>WhatsApp</span>
            </button>

            <button
              id="header-messenger-btn"
              onClick={onOpenMessenger}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-blue-50 border border-blue-200 text-blue-700 hover:bg-blue-100 text-xs font-semibold transition-colors"
              title="Messenger Chat শুরু করুন"
            >
              <span className="text-sm">💙</span>
              <span>Messenger</span>
            </button>

            {/* Profile Avatar / Welcome Reopen */}
            <div className="flex items-center gap-2 pl-2 border-l border-slate-200">
              <button
                id="header-welcome-popup-btn"
                onClick={onOpenWelcomePopup}
                className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-50 hover:bg-slate-100 text-slate-700 text-xs font-medium border border-slate-200 transition-colors shadow-2xs"
                title="মাইলস্টোন স্ট্যাটাস দেখুন"
              >
                <div className="w-6 h-6 rounded-full bg-blue-600 flex items-center justify-center text-[11px] font-bold text-white uppercase">
                  {affiliateName.charAt(0) || 'A'}
                </div>
                <span className="max-w-[100px] truncate font-semibold text-slate-800">{affiliateName}</span>
                <Sparkles className="w-3.5 h-3.5 text-blue-600" />
              </button>
            </div>
          </div>

          {/* Mobile Right Bar: Balance & Menu Trigger */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              onClick={() => onTabChange('withdraw')}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-bold num-font"
            >
              <Wallet className="w-3.5 h-3.5 text-emerald-600" />
              <span>{formatTaka(availableBalance)}</span>
            </button>

            <button
              id="mobile-drawer-toggle"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl bg-slate-100 border border-slate-200 text-slate-700 hover:text-slate-900"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-slate-200 px-4 py-4 space-y-2 shadow-xl animate-in slide-in-from-top-2 duration-200">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100 text-xs text-slate-500">
            <span>লগইন নাম: <strong className="text-slate-900">{affiliateName}</strong></span>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenWelcomePopup();
              }}
              className="text-blue-600 hover:underline flex items-center gap-1 font-semibold"
            >
              <Sparkles className="w-3.5 h-3.5" /> মাইলস্টোন
            </button>
          </div>

          <div className="grid grid-cols-2 gap-2 pt-1">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => {
                  onTabChange(link.id);
                  setMobileMenuOpen(false);
                }}
                className={`py-2 px-3 rounded-xl text-xs font-medium text-left transition-colors ${
                  activeTab === link.id
                    ? 'bg-blue-600 text-white font-semibold'
                    : 'bg-slate-50 text-slate-700 hover:bg-slate-100 border border-slate-100'
                }`}
              >
                {link.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2 pt-3 border-t border-slate-100">
            <button
              onClick={() => {
                handleWhatsApp();
                setMobileMenuOpen(false);
              }}
              className="flex-1 py-2 rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-semibold flex items-center justify-center gap-1.5"
            >
              <MessageCircle className="w-4 h-4 text-emerald-600" /> WhatsApp
            </button>
            <button
              onClick={() => {
                onOpenMessenger();
                setMobileMenuOpen(false);
              }}
              className="flex-1 py-2 rounded-xl bg-blue-50 text-blue-700 border border-blue-200 text-xs font-semibold flex items-center justify-center gap-1.5"
            >
              <span>💙</span> Messenger
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
