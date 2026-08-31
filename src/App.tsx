import React, { useState, useEffect, useMemo, useCallback } from 'react';
import {
  AppState,
  ActiveTab,
  ModalConfig,
  Course,
  Enrollment
} from './types';
import {
  loadState,
  saveState,
  addEnrollment,
  deleteEnrollment,
  clearAllHistory,
  requestWithdrawalForStudents,
  calculateFinancials
} from './services/storage';
import { CONFIG_SETTINGS, INNOVATIVE_COURSES } from './data/courses';

// Components
import { Onboarding } from './components/Onboarding';
import { Navbar } from './components/Navbar';
import { Sidebar } from './components/Sidebar';
import { BottomNav } from './components/BottomNav';
import { Modal } from './components/Modal';
import { DashboardHome } from './components/DashboardHome';
import { NewEnrollment } from './components/NewEnrollment';
import { EarningCalculator } from './components/EarningCalculator';
import { HistoryPage } from './components/HistoryPage';
import { WithdrawalPage } from './components/WithdrawalPage';
import { CourseList } from './components/CourseList';
import { ProgramGuide } from './components/ProgramGuide';

export default function App() {
  // Load state from LocalStorage
  const [state, setState] = useState<AppState>(() => loadState());
  const [activeTab, setActiveTab] = useState<ActiveTab>('home');
  const [selectedCourseForForm, setSelectedCourseForForm] = useState<Course | null>(null);

  // Modal State
  const [modalConfig, setModalConfig] = useState<ModalConfig>({
    isOpen: false,
    type: 'none',
    title: ''
  });

  // Calculate financials dynamically from verified data
  const financials = useMemo(() => calculateFinancials(state), [state]);

  // Show returning user welcome popup on launch if already onboarded
  useEffect(() => {
    if (state.onboarded && state.name) {
      // Trigger returning user warm welcome popup
      const timer = setTimeout(() => {
        setModalConfig({
          isOpen: true,
          type: 'welcome',
          title: `আসসালামু আলাইকুম, ${state.name}! 👋`,
          message: 'আপনার অর্জনের যাত্রায় আবার স্বাগতম'
        });
      }, 350);
      return () => clearTimeout(timer);
    }
  }, []);

  // Close modal helper
  const closeModal = useCallback(() => {
    setModalConfig((prev) => ({ ...prev, isOpen: false }));
  }, []);

  // Onboarding Complete Handler
  const handleOnboardingComplete = (name: string) => {
    const newState: AppState = {
      ...state,
      name,
      onboarded: true
    };
    setState(newState);
    saveState(newState);

    // Welcome popup for fresh affiliate
    setTimeout(() => {
      setModalConfig({
        isOpen: true,
        type: 'welcome',
        title: `আসসালামু আলাইকুম, ${name}! 👋`,
        message: 'আপনার অর্জনের যাত্রায় আবার স্বাগতম'
      });
    }, 200);
  };

  // Generic Alert Modal Helper
  const showAlert = (title: string, message: string, icon = 'info', onOk?: () => void) => {
    setModalConfig({
      isOpen: true,
      type: 'alert',
      icon,
      title,
      message,
      confirmText: 'ঠিক আছে',
      onConfirm: () => {
        closeModal();
        if (onOk) onOk();
      }
    });
  };

  // Generic Confirm Modal Helper
  const showConfirm = (title: string, message: string, onConfirm: () => void, confirmText = 'হ্যাঁ, নিশ্চিত করুন', cancelText = 'বাতিল') => {
    setModalConfig({
      isOpen: true,
      type: 'confirm',
      title,
      message,
      confirmText,
      cancelText,
      onConfirm: () => {
        closeModal();
        onConfirm();
      },
      onCancel: closeModal
    });
  };

  // Add Enrollment Action
  const handleAddEnrollment = (data: { name: string; phone: string; course: string; price: number }) => {
    try {
      const { newState } = addEnrollment(state, data);
      setState(newState);
      setSelectedCourseForForm(null);

      // Show Success Popup (Casa-style)
      showAlert(
        '🎉 দারুণ কাজ!',
        'Enrollment আপনার Record-এ যোগ হয়েছে এবং আপনার অর্জিত হাদিয়ার Balance Update হয়েছে।',
        'success',
        () => {
          setActiveTab('home');
        }
      );
    } catch (err: any) {
      showAlert('⚠️ ত্রুটি ঘটেছে', err.message || 'এনরোলমেন্ট যোগ করতে সমস্যা হয়েছে।', 'warning');
    }
  };

  // Delete Enrollment Action
  const handleDeleteEnrollment = (id: string) => {
    const updated = deleteEnrollment(state, id);
    setState(updated);
    showAlert('রেকর্ড মুছে ফেলা হয়েছে', 'নির্বাচিত Enrollment রেকর্ড সফলভাবে মুছে ফেলা হয়েছে এবং ব্যালেন্স সমন্বয় করা হয়েছে।', 'info');
  };

  // Clear All History Action
  const handleClearAllHistory = () => {
    const updated = clearAllHistory(state);
    setState(updated);
    showAlert('হিস্ট্রি মুছে ফেলা হয়েছে', 'আপনার সকল এনরোলমেন্ট রেকর্ড মুছে ফেলা হয়েছে এবং ব্যালেন্স রিক্যালকুলেট করা হয়েছে।', 'info');
  };

  // Request Withdrawal for Selected Students
  const handleRequestWithdrawalForStudents = (studentIds: string[]) => {
    try {
      const { newState, withdrawal, selectedEnrollments } = requestWithdrawalForStudents(state, studentIds);
      setState(newState);
      showAlert(
        '💫 রিকোয়েস্ট সফলভাবে পাঠানো হয়েছে',
        `নির্বাচিত ${selectedEnrollments.length} জন শিক্ষার্থীর মোট ৳${withdrawal.amount.toLocaleString('en-US')} অর্জনের হাদিয়ার রিকোয়েস্ট জমা হয়েছে এবং ব্যালেন্সে প্রক্রিয়াধীন (Pending) হিসেবে সংরক্ষিত হয়েছে।`,
        'success'
      );
    } catch (err: any) {
      showAlert('⚠️ রিকোয়েস্ট ব্যর্থ হয়েছে', err.message || 'উত্তোলনের আবেদন প্রক্রিয়া করা যায়নি।', 'warning');
    }
  };

  // Messenger Button Handler
  const handleOpenMessenger = () => {
    const messengerUrl = CONFIG_SETTINGS.MESSENGER_URL;
    if (messengerUrl && messengerUrl !== 'PASTE_MESSENGER_LINK_HERE' && messengerUrl.startsWith('http')) {
      window.open(messengerUrl, '_blank');
    } else {
      setModalConfig({
        isOpen: true,
        type: 'config-url',
        title: '💙 Messenger প্রস্তুত',
        message: 'আপনার Official Messenger Page link দিলে এই Button সরাসরি Chat খুলবে।'
      });
    }
  };

  // Course Detail Handler
  const handleShowCourseDetail = (course: Course) => {
    setModalConfig({
      isOpen: true,
      type: 'course-detail',
      title: course.title,
      courseData: course,
      onConfirm: () => {
        setSelectedCourseForForm(course);
        setActiveTab('new-enrollment');
        closeModal();
      }
    });
  };

  // Course Select for Enrollment
  const handleSelectCourseForEnrollment = (course: Course) => {
    setSelectedCourseForForm(course);
    setActiveTab('new-enrollment');
  };

  // Calculator direct enrollment jump
  const handleStartEnrollmentWithDetails = (courseName: string, fee: number) => {
    const matched = INNOVATIVE_COURSES.find((c) => c.title === courseName);
    if (matched) {
      setSelectedCourseForForm(matched);
    } else {
      setSelectedCourseForForm({
        id: 'custom-calc',
        title: courseName,
        banglaTitle: courseName,
        category: 'ai',
        categoryBangla: 'কোর্স',
        fee: fee,
        duration: 'নির্দিষ্ট',
        lectures: 'ক্লাস',
        link: CONFIG_SETTINGS.INSTITUTE_WEBSITE,
        description: courseName,
        highlights: []
      });
    }
    setActiveTab('new-enrollment');
  };

  // If not onboarded, show First Time User Flow
  if (!state.onboarded || !state.name) {
    return (
      <>
        <Onboarding
          onComplete={handleOnboardingComplete}
          onShowConfigModal={(title, message, onDone) => {
            setModalConfig({
              isOpen: true,
              type: 'config-url',
              title,
              message,
              onConfirm: () => {
                closeModal();
                onDone();
              },
              onCancel: () => {
                closeModal();
                onDone();
              }
            });
          }}
        />
        <Modal
          config={modalConfig}
          onClose={closeModal}
          affiliateName={state.name}
          financials={financials}
        />
      </>
    );
  }

  return (
    <div className="min-h-screen bg-[#F1F5F9] text-[#1E293B] flex flex-col selection:bg-blue-600 selection:text-white font-['Hind_Siliguri',sans-serif]">
      
      {/* Top Navigation Bar */}
      <Navbar
        affiliateName={state.name}
        availableBalance={financials.availableBalance}
        activeTab={activeTab}
        onTabChange={setActiveTab}
        onOpenMessenger={handleOpenMessenger}
        onOpenWelcomePopup={() => {
          setModalConfig({
            isOpen: true,
            type: 'welcome',
            title: `আসসালামু আলাইকুম, ${state.name}! 👋`,
            message: 'আপনার অর্জনের যাত্রায় আবার স্বাগতম'
          });
        }}
        onResetAccount={() => {
          showConfirm(
            'অ্যাকাউন্ট পরিবর্তন?',
            'আপনি কি বর্তমান অ্যাকাউন্ট রিসেট করতে চান?',
            () => {
              const reset = { name: '', onboarded: false, enrollments: [], withdrawals: [] };
              setState(reset);
              saveState(reset);
            },
            'হ্যাঁ, রিসেট করুন'
          );
        }}
      />

      {/* Main Container Layout with Desktop Sidebar */}
      <div className="flex-1 flex max-w-7xl w-full mx-auto">
        
        {/* Desktop Sidebar */}
        <Sidebar
          activeTab={activeTab}
          onTabChange={setActiveTab}
          enrollmentCount={financials.totalEnrollmentsCount}
          onOpenMessenger={handleOpenMessenger}
          onOpenWelcome={() => {
            setModalConfig({
              isOpen: true,
              type: 'welcome',
              title: `আসসালামু আলাইকুম, ${state.name}! 👋`,
              message: 'আপনার অর্জনের যাত্রায় আবার স্বাগতম'
            });
          }}
        />

        {/* Dynamic Main Content Area */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 min-w-0">
          {activeTab === 'home' && (
            <DashboardHome
              affiliateName={state.name}
              financials={financials}
              onTabChange={setActiveTab}
              onSelectCourseForEnrollment={handleSelectCourseForEnrollment}
              onShowCourseDetail={handleShowCourseDetail}
              onOpenWelcomePopup={() => {
                setModalConfig({
                  isOpen: true,
                  type: 'welcome',
                  title: `আসসালামু আলাইকুম, ${state.name}! 👋`,
                  message: 'আপনার অর্জনের যাত্রায় আবার স্বাগতম'
                });
              }}
            />
          )}

          {activeTab === 'new-enrollment' && (
            <NewEnrollment
              preselectedCourse={selectedCourseForForm}
              onSubmitEnrollment={handleAddEnrollment}
              onCancel={() => setActiveTab('home')}
              onShowValidationModal={(title, message) => showAlert(title, message, 'warning')}
            />
          )}

          {activeTab === 'calculator' && (
            <EarningCalculator
              onStartEnrollmentWithDetails={handleStartEnrollmentWithDetails}
            />
          )}

          {activeTab === 'history' && (
            <HistoryPage
              enrollments={state.enrollments}
              onDeleteRecord={handleDeleteEnrollment}
              onClearAll={handleClearAllHistory}
              onRequestConfirmModal={(title, message, onConf) => {
                showConfirm(title, message, onConf, 'হ্যাঁ, মুছে ফেলুন', 'বাতিল');
              }}
            />
          )}

          {activeTab === 'withdraw' && (
            <WithdrawalPage
              affiliateName={state.name}
              availableBalance={financials.availableBalance}
              totalEnrollmentsCount={financials.totalEnrollmentsCount}
              availableEnrollments={financials.availableEnrollments}
              withdrawals={state.withdrawals}
              onRequestWithdrawalForStudents={handleRequestWithdrawalForStudents}
              onShowAlertModal={(title, message) => showAlert(title, message, 'warning')}
            />
          )}

          {activeTab === 'courses' && (
            <CourseList
              onSelectCourseForEnrollment={handleSelectCourseForEnrollment}
              onShowCourseDetail={handleShowCourseDetail}
            />
          )}

          {activeTab === 'guide' && <ProgramGuide />}
        </main>
      </div>

      {/* Fixed 4-Button Mobile Bottom Navigation */}
      <BottomNav
        activeTab={activeTab}
        onTabChange={setActiveTab}
        enrollmentCount={financials.totalEnrollmentsCount}
      />

      {/* Casa-Style Modal System */}
      <Modal
        config={modalConfig}
        onClose={closeModal}
        affiliateName={state.name}
        financials={financials}
      />

    </div>
  );
}
