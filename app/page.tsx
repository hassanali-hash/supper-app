'use client';

import React from 'react';
import { AppStateProvider, useAppState } from '@/lib/state-context';
import { PlatformSwitcher } from '@/components/common/PlatformSwitcher';
import { ToastContainer } from '@/components/common/Toast';
import { RatingModal } from '@/components/common/RatingModal';
import { CustomerLayout } from '@/components/customer/CustomerLayout';
import { AdminDashboard } from '@/components/admin/AdminDashboard';

function MainAppContent() {
  const { currentView } = useAppState();

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100 flex flex-col font-sans selection:bg-blue-600 selection:text-white">
      {/* Top Global Demo Header & Platform Switcher */}
      <PlatformSwitcher />

      {/* Primary Platform View Container */}
      <div className="flex-1 w-full">
        {currentView === 'admin' ? (
          <AdminDashboard />
        ) : (
          <CustomerLayout />
        )}
      </div>

      {/* Global Floating Toast Alerts */}
      <ToastContainer />
    </div>
  );
}

export default function Page() {
  return (
    <AppStateProvider>
      <MainAppContent />
    </AppStateProvider>
  );
}
