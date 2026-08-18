'use client';

import React from 'react';
import { useAppState } from '@/lib/state-context';
import { HomeScreen } from './HomeScreen';
import { ActivityCenter } from './Activity/ActivityCenter';
import { WalletView } from './Wallet/WalletView';
import { NotificationsDrawer } from './Notifications/NotificationsDrawer';
import { ProfileView } from './Profile/ProfileView';
import { BottomNav } from './BottomNav';
import { CartDrawer } from './Marketplace/CartDrawer';
import { AuthModal } from './AuthModal';

export function CustomerLayout() {
  const { customerTab, isAuthModalOpen, setIsAuthModalOpen, currentView } = useAppState();

  const renderContent = () => {
    switch (customerTab) {
      case 'home':
        return <HomeScreen />;
      case 'activity':
        return <ActivityCenter />;
      case 'wallet':
        return <WalletView />;
      case 'notifications':
        return <NotificationsDrawer />;
      case 'profile':
        return <ProfileView />;
      default:
        return <HomeScreen />;
    }
  };

  if (currentView === 'mobile') {
    return (
      <div className="flex items-center justify-center min-h-[calc(100vh-4rem)] p-2 sm:p-6 bg-neutral-950">
        {/* Mobile Phone Mockup Frame */}
        <div className="relative w-full max-w-[430px] h-[890px] bg-neutral-950 rounded-[48px] border-[6px] border-neutral-800 shadow-[0_0_60px_rgba(0,0,0,0.8)] overflow-hidden flex flex-col ring-1 ring-white/10">
          {/* Speaker / Dynamic Island Pill */}
          <div className="absolute top-3 left-1/2 -translate-x-1/2 w-28 h-6 bg-black rounded-full z-50 flex items-center justify-center">
            <div className="w-2.5 h-2.5 rounded-full bg-neutral-800 mr-2" />
            <div className="w-2.5 h-2.5 rounded-full bg-blue-950/80 border border-blue-600/60" />
          </div>

          {/* Mobile Status Bar */}
          <div className="pt-3 px-6 h-11 flex items-center justify-between text-[11px] font-bold text-neutral-300 shrink-0 z-40 bg-neutral-950/80 backdrop-blur-md">
            <span>9:41</span>
            <div className="flex items-center gap-1.5 text-[10px]">
              <span>5G</span>
              <span>100%</span>
            </div>
          </div>

          {/* Scrollable Screen Content */}
          <div className="flex-1 overflow-y-auto px-4 pt-3 pb-6 scrollbar-none">
            {renderContent()}
          </div>

          {/* Bottom Navigation */}
          <div className="relative shrink-0">
            <BottomNav />
          </div>
        </div>

        {/* Global Drawers & Modals */}
        <CartDrawer />
        <AuthModal isOpen={isAuthModalOpen} onClose={() => setIsAuthModalOpen(false)} />
      </div>
    );
  }

  // Web Responsive View
  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100 pb-20">
      <div className="max-w-4xl mx-auto px-4 pt-6">
        {renderContent()}
      </div>

      <BottomNav />
      <CartDrawer />
      <AuthModal isOpen={isAuthModalOpen} onClose={() => setIsAuthModalOpen(false)} />
    </div>
  );
}
