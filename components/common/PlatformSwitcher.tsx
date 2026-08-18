'use client';

import React, { useState } from 'react';
import { useAppState } from '@/lib/state-context';
import {
  Smartphone,
  Monitor,
  ShieldCheck,
  Zap,
  ShoppingBag,
  Car,
  Wrench,
  Wallet,
  FileCheck,
  ChevronDown,
  Layers,
  Sparkles
} from 'lucide-react';

export function PlatformSwitcher() {
  const {
    currentView,
    setCurrentView,
    user,
    unreadNotificationCount,
    setCustomerTab,
    quickRunDemoFlow,
    cart
  } = useAppState();

  const [isDemoMenuOpen, setIsDemoMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-neutral-950/95 border-b border-neutral-800 text-neutral-200 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 h-14 flex items-center justify-between gap-2">
        {/* Brand Logo */}
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-blue-600 via-indigo-600 to-sky-400 flex items-center justify-center shadow-lg shadow-blue-500/20 text-white font-black text-sm tracking-wider">
            N1
          </div>
          <div className="hidden sm:flex flex-col">
            <span className="text-xs font-bold tracking-tight text-white flex items-center gap-1.5">
              N1 SUPER APP
              <span className="bg-blue-500/20 text-blue-400 border border-blue-500/30 text-[10px] font-semibold px-1.5 py-0.2 rounded">
                ENTERPRISE
              </span>
            </span>
            <span className="text-[10px] text-neutral-400">Unified Ecosystem • 6amMart • DriveMond • Demandium • 6Cash</span>
          </div>
        </div>

        {/* Platform View Switcher */}
        <div className="flex items-center bg-neutral-900 border border-neutral-800 p-0.5 rounded-lg shadow-inner">
          <button
            id="view-switch-mobile"
            onClick={() => setCurrentView('mobile')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold transition-all ${
              currentView === 'mobile'
                ? 'bg-blue-600 text-white shadow-sm'
                : 'text-neutral-400 hover:text-neutral-200 hover:bg-neutral-800/50'
            }`}
          >
            <Smartphone className="w-3.5 h-3.5" />
            <span className="hidden md:inline">Mobile App</span>
          </button>

          <button
            id="view-switch-web"
            onClick={() => setCurrentView('web')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold transition-all ${
              currentView === 'web'
                ? 'bg-blue-600 text-white shadow-sm'
                : 'text-neutral-400 hover:text-neutral-200 hover:bg-neutral-800/50'
            }`}
          >
            <Monitor className="w-3.5 h-3.5" />
            <span className="hidden md:inline">Web Portal</span>
          </button>

          <button
            id="view-switch-admin"
            onClick={() => setCurrentView('admin')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold transition-all ${
              currentView === 'admin'
                ? 'bg-blue-600 text-white shadow-sm'
                : 'text-neutral-400 hover:text-neutral-200 hover:bg-neutral-800/50'
            }`}
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            <span className="hidden md:inline">Admin Ops</span>
          </button>
        </div>

        {/* Demo Flows & Live Quick Actions */}
        <div className="flex items-center gap-2">
          {/* Quick Demo Selector */}
          <div className="relative">
            <button
              id="demo-flows-dropdown-btn"
              onClick={() => setIsDemoMenuOpen(!isDemoMenuOpen)}
              className="flex items-center gap-1.5 bg-neutral-900 hover:bg-neutral-800 border border-neutral-700 text-neutral-200 text-xs font-medium px-2.5 py-1.5 rounded-lg transition-colors"
            >
              <Zap className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
              <span className="hidden sm:inline">Guided Flows</span>
              <ChevronDown className="w-3 h-3 text-neutral-400" />
            </button>

            {isDemoMenuOpen && (
              <>
                <div
                  className="fixed inset-0 z-40"
                  onClick={() => setIsDemoMenuOpen(false)}
                />
                <div className="absolute right-0 mt-2 w-64 bg-neutral-900 border border-neutral-800 rounded-xl shadow-2xl p-1.5 z-50 text-xs">
                  <div className="px-2.5 py-1.5 text-[11px] font-bold text-neutral-400 uppercase tracking-wider border-b border-neutral-800/80 mb-1 flex items-center justify-between">
                    <span>Presentation Flows</span>
                    <Sparkles className="w-3 h-3 text-blue-400" />
                  </div>

                  <button
                    onClick={() => {
                      quickRunDemoFlow('flow_a_commerce');
                      setIsDemoMenuOpen(false);
                    }}
                    className="w-full text-left flex items-center gap-2 px-2.5 py-2 rounded-lg hover:bg-neutral-800 text-neutral-200 group transition-colors"
                  >
                    <div className="w-6 h-6 rounded-md bg-amber-500/10 text-amber-400 flex items-center justify-center group-hover:scale-105 transition-transform">
                      <ShoppingBag className="w-3.5 h-3.5" />
                    </div>
                    <div>
                      <div className="font-semibold text-white">Flow A: Food & Market</div>
                      <div className="text-[10px] text-neutral-400">Order from Artisan Burger Lab</div>
                    </div>
                  </button>

                  <button
                    onClick={() => {
                      quickRunDemoFlow('flow_b_ride');
                      setIsDemoMenuOpen(false);
                    }}
                    className="w-full text-left flex items-center gap-2 px-2.5 py-2 rounded-lg hover:bg-neutral-800 text-neutral-200 group transition-colors"
                  >
                    <div className="w-6 h-6 rounded-md bg-blue-500/10 text-blue-400 flex items-center justify-center group-hover:scale-105 transition-transform">
                      <Car className="w-3.5 h-3.5" />
                    </div>
                    <div>
                      <div className="font-semibold text-white">Flow B: DriveMond Ride</div>
                      <div className="text-[10px] text-neutral-400">Book airport executive ride</div>
                    </div>
                  </button>

                  <button
                    onClick={() => {
                      quickRunDemoFlow('flow_c_services');
                      setIsDemoMenuOpen(false);
                    }}
                    className="w-full text-left flex items-center gap-2 px-2.5 py-2 rounded-lg hover:bg-neutral-800 text-neutral-200 group transition-colors"
                  >
                    <div className="w-6 h-6 rounded-md bg-emerald-500/10 text-emerald-400 flex items-center justify-center group-hover:scale-105 transition-transform">
                      <Wrench className="w-3.5 h-3.5" />
                    </div>
                    <div>
                      <div className="font-semibold text-white">Flow C: On-Demand Services</div>
                      <div className="text-[10px] text-neutral-400">Book certified HVAC technician</div>
                    </div>
                  </button>

                  <button
                    onClick={() => {
                      quickRunDemoFlow('flow_d_wallet');
                      setIsDemoMenuOpen(false);
                    }}
                    className="w-full text-left flex items-center gap-2 px-2.5 py-2 rounded-lg hover:bg-neutral-800 text-neutral-200 group transition-colors"
                  >
                    <div className="w-6 h-6 rounded-md bg-purple-500/10 text-purple-400 flex items-center justify-center group-hover:scale-105 transition-transform">
                      <Wallet className="w-3.5 h-3.5" />
                    </div>
                    <div>
                      <div className="font-semibold text-white">Flow D: 6Cash Wallet</div>
                      <div className="text-[10px] text-neutral-400">Top-up, send money & ledger</div>
                    </div>
                  </button>

                  <button
                    onClick={() => {
                      quickRunDemoFlow('flow_e_kyc');
                      setIsDemoMenuOpen(false);
                    }}
                    className="w-full text-left flex items-center gap-2 px-2.5 py-2 rounded-lg hover:bg-neutral-800 text-neutral-200 group transition-colors"
                  >
                    <div className="w-6 h-6 rounded-md bg-indigo-500/10 text-indigo-400 flex items-center justify-center group-hover:scale-105 transition-transform">
                      <FileCheck className="w-3.5 h-3.5" />
                    </div>
                    <div>
                      <div className="font-semibold text-white">Flow E: KYC Verification</div>
                      <div className="text-[10px] text-neutral-400">6-step identity verification</div>
                    </div>
                  </button>

                  <div className="my-1 border-t border-neutral-800" />

                  <button
                    onClick={() => {
                      quickRunDemoFlow('flow_f_admin');
                      setIsDemoMenuOpen(false);
                    }}
                    className="w-full text-left flex items-center gap-2 px-2.5 py-2 rounded-lg hover:bg-blue-950/40 text-blue-300 group transition-colors"
                  >
                    <div className="w-6 h-6 rounded-md bg-blue-500/20 text-blue-400 flex items-center justify-center">
                      <Layers className="w-3.5 h-3.5" />
                    </div>
                    <div>
                      <div className="font-semibold text-white">Flow F: Enterprise Admin</div>
                      <div className="text-[10px] text-blue-400/80">Command center & telemetry</div>
                    </div>
                  </button>
                </div>
              </>
            )}
          </div>

          {/* Quick Wallet Glance */}
          <div
            onClick={() => {
              if (currentView === 'admin') setCurrentView('web');
              setCustomerTab('wallet');
            }}
            className="cursor-pointer hidden lg:flex items-center gap-2 bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 px-3 py-1.5 rounded-lg text-xs transition-colors"
          >
            <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-neutral-400 font-medium">6Cash:</span>
            <span className="text-white font-bold">${user.walletBalance.toFixed(2)}</span>
          </div>

          {/* KYC Badge Indicator */}
          <div className="hidden md:flex items-center gap-1.5 bg-emerald-950/60 border border-emerald-800/60 text-emerald-400 text-[11px] font-semibold px-2 py-1 rounded-md">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
            <span>KYC Verified</span>
          </div>
        </div>
      </div>
    </header>
  );
}
