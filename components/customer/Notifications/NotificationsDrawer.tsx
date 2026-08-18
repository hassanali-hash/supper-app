'use client';

import React, { useState } from 'react';
import { useAppState } from '@/lib/state-context';
import {
  Bell,
  CheckCircle2,
  Bike,
  Car,
  Wallet,
  ShieldCheck,
  Tag,
  Clock,
  Trash2,
  X
} from 'lucide-react';

export function NotificationsDrawer() {
  const { notifications, markNotificationAsRead, markAllNotificationsAsRead, unreadNotificationCount } = useAppState();

  const [activeFilter, setActiveFilter] = useState<'all' | 'order' | 'ride' | 'wallet' | 'promo' | 'system'>('all');

  const filtered = notifications.filter((n) => {
    return activeFilter === 'all' || n.category === activeFilter;
  });

  const getIcon = (cat: string) => {
    switch (cat) {
      case 'order': return Bike;
      case 'ride': return Car;
      case 'wallet': return Wallet;
      case 'promo': return Tag;
      case 'system': return ShieldCheck;
      default: return Bell;
    }
  };

  return (
    <div className="space-y-4 pb-20 text-neutral-100">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-base font-bold text-white flex items-center gap-2">
            Activity Alerts & Notifications
            {unreadNotificationCount > 0 && (
              <span className="bg-blue-600 text-white text-[10px] font-bold px-2 py-0.2 rounded-full">
                {unreadNotificationCount} new
              </span>
            )}
          </h2>
          <p className="text-xs text-neutral-400">Real-time status updates across all modules</p>
        </div>

        {unreadNotificationCount > 0 && (
          <button
            onClick={markAllNotificationsAsRead}
            className="text-xs text-blue-400 hover:text-blue-300 font-semibold transition-colors"
          >
            Mark all read
          </button>
        )}
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
        {[
          { id: 'all', label: 'All Alerts' },
          { id: 'order', label: 'Orders' },
          { id: 'ride', label: 'Rides' },
          { id: 'wallet', label: 'Wallet & 6Cash' },
          { id: 'promo', label: 'VIP Offers' },
          { id: 'system', label: 'Security' },
        ].map((f) => (
          <button
            key={f.id}
            onClick={() => setActiveFilter(f.id as any)}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
              activeFilter === f.id
                ? 'bg-blue-600 text-white shadow-md'
                : 'bg-neutral-900 text-neutral-400 hover:text-white border border-neutral-800'
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Notifications List */}
      <div className="space-y-2.5">
        {filtered.map((item) => {
          const Icon = getIcon(item.category);
          return (
            <div
              key={item.id}
              onClick={() => markNotificationAsRead(item.id)}
              className={`cursor-pointer p-4 rounded-2xl border transition-all flex items-start gap-3.5 ${
                item.isRead
                  ? 'bg-neutral-900/60 border-neutral-800/80 text-neutral-400'
                  : 'bg-neutral-900 border-neutral-700 text-neutral-100 shadow-md ring-1 ring-blue-500/20'
              }`}
            >
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                !item.isRead ? 'bg-blue-600/20 text-blue-400' : 'bg-neutral-800 text-neutral-500'
              }`}>
                <Icon className="w-5 h-5" />
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-1">
                  <h4 className={`text-xs font-bold ${!item.isRead ? 'text-white' : 'text-neutral-300'}`}>
                    {item.title}
                  </h4>
                  <span className="text-[10px] text-neutral-500 shrink-0">{item.timestamp}</span>
                </div>
                <p className="text-[11px] text-neutral-400 mt-1 leading-relaxed">{item.message}</p>
              </div>

              {!item.isRead && (
                <div className="w-2 h-2 rounded-full bg-blue-500 shrink-0 mt-1.5" />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
