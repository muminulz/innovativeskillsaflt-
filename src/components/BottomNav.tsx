import React from 'react';
import { Home, PlusCircle, History, Award, BookOpen, Calculator, HelpCircle } from 'lucide-react';
import { ActiveTab } from '../types';

interface BottomNavProps {
  activeTab: ActiveTab;
  onTabChange: (tab: ActiveTab) => void;
  enrollmentCount: number;
}

export const BottomNav: React.FC<BottomNavProps> = ({ activeTab, onTabChange, enrollmentCount }) => {
  const navItems = [
    {
      id: 'home' as ActiveTab,
      label: 'Home',
      icon: Home,
      symbol: '⌂',
    },
    {
      id: 'new-enrollment' as ActiveTab,
      label: 'Add',
      icon: PlusCircle,
      symbol: '✦',
    },
    {
      id: 'history' as ActiveTab,
      label: 'History',
      icon: History,
      symbol: '☷',
      badge: enrollmentCount > 0 ? enrollmentCount : undefined,
    },
    {
      id: 'withdraw' as ActiveTab,
      label: 'অর্জন',
      icon: Award,
      symbol: '✧',
    },
  ];

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 px-3 pb-safe pt-1">
      <div className="glass-panel border border-slate-200 bg-white/95 backdrop-blur-xl shadow-lg rounded-2xl mx-auto max-w-lg mb-2 px-1 py-1.5">
        <div className="grid grid-cols-4 gap-1 items-center">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;

            return (
              <button
                key={item.id}
                id={`mobile-nav-${item.id}`}
                onClick={() => onTabChange(item.id)}
                className={`relative flex flex-col items-center justify-center py-2 px-1 rounded-xl transition-all duration-200 ${
                  isActive
                    ? 'text-blue-600 bg-blue-50 font-semibold'
                    : 'text-slate-500 hover:text-slate-900 hover:bg-slate-50'
                }`}
              >
                {/* Active Indicator Top Dot / Line */}
                {isActive && (
                  <span className="absolute -top-1 w-6 h-1 bg-blue-600 rounded-full" />
                )}

                <div className="relative">
                  <Icon className={`w-5 h-5 transition-transform duration-200 ${isActive ? 'scale-110 text-blue-600' : ''}`} />
                  {item.badge !== undefined && (
                    <span className="absolute -top-1 -right-2.5 bg-blue-600 text-white text-[10px] font-bold px-1.5 py-0.2 rounded-full min-w-[16px] text-center shadow-xs">
                      {item.badge}
                    </span>
                  )}
                </div>

                <span className="text-[11px] mt-1 tracking-tight leading-none whitespace-nowrap">
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
