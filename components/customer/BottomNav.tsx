'use client';

import React from 'react';
import { useAppState } from '@/lib/state-context';
import { MainTab } from '@/types';
import {
  Home,
  Clock,
  Wallet,
  Bell,
  User,
  ShoppingBag
} from 'lucide-react';

export function BottomNav() {
  const { customerTab, setCustomerTab, unreadNotificationCount, cart, setIsCartOpen } = useAppState();

  const cartTotalItems = cart.reduce((sum, i) => sum + i.quantity, 0);

  const tabs: { id: MainTab; label: string; icon: React.ElementType; badge?: number }[] = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'activity', label: 'Activity', icon: Clock },
    { id: 'wallet', label: 'Wallet', icon: Wallet },
    { id: 'notifications', label: 'Alerts', icon: Bell, badge: unreadNotificationCount },
    { id: 'profile', label: 'Profile', icon: User },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 bg-neutral-950/95 border-t border-neutral-800/80 backdrop-blur-lg">
      <div className="max-w-md mx-auto px-4 h-16 flex items-center justify-around">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = customerTab === tab.id;

          return (
            <button
              key={tab.id}
              id={`nav-tab-${tab.id}`}
              onClick={() => setCustomerTab(tab.id)}
              className={`relative flex flex-col items-center justify-center w-14 py-1 transition-all ${
                isActive ? 'text-blue-500 scale-105' : 'text-neutral-400 hover:text-neutral-200'
              }`}
            >
              <div className="relative">
                <Icon className={`w-5 h-5 ${isActive ? 'stroke-[2.5px]' : 'stroke-2'}`} />
                {tab.badge && tab.badge > 0 ? (
                  <span className="absolute -top-1.5 -right-2 bg-rose-500 text-white text-[10px] font-extrabold w-4 h-4 rounded-full flex items-center justify-center ring-2 ring-neutral-950 animate-pulse">
                    {tab.badge}
                  </span>
                ) : null}
              </div>
              <span className="text-[10px] font-semibold tracking-tight mt-1">
                {tab.label}
              </span>
              {isActive && (
                <div className="w-4 h-0.5 bg-blue-500 rounded-full mt-0.5" />
              )}
            </button>
          );
        })}

        {/* Floating Cart Trigger on Mobile if items exist */}
        {cartTotalItems > 0 && (
          <button
            onClick={() => setIsCartOpen(true)}
            className="absolute -top-6 right-6 bg-gradient-to-r from-blue-600 to-indigo-600 text-white p-3 rounded-full shadow-xl shadow-blue-600/40 border-2 border-neutral-950 flex items-center justify-center animate-bounce"
            title="View Cart"
          >
            <ShoppingBag className="w-5 h-5" />
            <span className="absolute -top-1 -right-1 bg-amber-500 text-neutral-950 font-black text-[10px] w-4 h-4 rounded-full flex items-center justify-center">
              {cartTotalItems}
            </span>
          </button>
        )}
      </div>
    </nav>
  );
}
