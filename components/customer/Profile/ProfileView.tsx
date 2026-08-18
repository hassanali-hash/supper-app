'use client';

import React, { useState } from 'react';
import { useAppState } from '@/lib/state-context';
import {
  User,
  ShieldCheck,
  CreditCard,
  MapPin,
  KeyRound,
  FileText,
  HelpCircle,
  LogOut,
  ChevronRight,
  Sparkles,
  Award,
  Bell,
  Globe,
  Moon,
  Headphones,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import { KYCFlowModal } from '../KYC/KYCFlowModal';
import { GDPRModal } from './GDPRModal';
import { SecurityModal } from './SecurityModal';

export function ProfileView() {
  const { user, showToast, setIsAuthModalOpen } = useAppState();

  const [isKYCOpen, setIsKYCOpen] = useState(false);
  const [isGDPROpen, setIsGDPROpen] = useState(false);
  const [isSecurityOpen, setIsSecurityOpen] = useState(false);

  return (
    <div className="space-y-4 pb-24 text-neutral-100">
      {/* Profile Header Card */}
      <div className="bg-neutral-900 border border-neutral-800 rounded-3xl p-5 shadow-xl space-y-4">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-4">
            <div className="relative">
              <img
                src={user.avatar}
                alt={user.name}
                className="w-16 h-16 rounded-2xl object-cover border-2 border-neutral-700 shadow-md"
              />
              <div className="absolute -bottom-1 -right-1 bg-emerald-500 text-white rounded-full p-1 border-2 border-neutral-900">
                <CheckCircle2 className="w-3 h-3" />
              </div>
            </div>

            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-base font-bold text-white">{user.name}</h2>
                <span className="bg-gradient-to-r from-amber-500/20 to-amber-600/20 text-amber-400 border border-amber-500/40 text-[9px] font-black px-2 py-0.5 rounded-full uppercase tracking-wider">
                  VIP Platinum
                </span>
              </div>
              <p className="text-xs text-neutral-400 mt-0.5">{user.email}</p>
              <p className="text-[11px] text-neutral-500 font-mono mt-0.5">{user.phone}</p>
            </div>
          </div>

          {/* KYC Status Badge */}
          {user.kycStatus === 'VERIFIED' ? (
            <span className="bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-[10px] font-bold px-2.5 py-1 rounded-xl flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5" />
              Tier 2 Verified
            </span>
          ) : (
            <button
              onClick={() => setIsKYCOpen(true)}
              className="bg-amber-500 hover:bg-amber-400 text-neutral-950 text-[10px] font-extrabold px-2.5 py-1 rounded-xl flex items-center gap-1 shadow-md transition-colors"
            >
              <AlertCircle className="w-3.5 h-3.5" />
              Verify KYC
            </button>
          )}
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-4 gap-2 pt-3 border-t border-neutral-800 text-center">
          <div className="bg-neutral-950/60 p-2.5 rounded-2xl border border-neutral-800/80">
            <div className="text-sm font-black text-white">42</div>
            <span className="text-[10px] text-neutral-400 font-medium">Orders</span>
          </div>
          <div className="bg-neutral-950/60 p-2.5 rounded-2xl border border-neutral-800/80">
            <div className="text-sm font-black text-white">38</div>
            <span className="text-[10px] text-neutral-400 font-medium">Rides</span>
          </div>
          <div className="bg-neutral-950/60 p-2.5 rounded-2xl border border-neutral-800/80">
            <div className="text-sm font-black text-white">12</div>
            <span className="text-[10px] text-neutral-400 font-medium">Services</span>
          </div>
          <div className="bg-neutral-950/60 p-2.5 rounded-2xl border border-neutral-800/80">
            <div className="text-sm font-black text-emerald-400">$340</div>
            <span className="text-[10px] text-neutral-400 font-medium">Saved</span>
          </div>
        </div>
      </div>

      {/* Account Settings Menu */}
      <div className="bg-neutral-900 border border-neutral-800 rounded-3xl p-3 space-y-1 shadow-md">
        <div className="px-3 py-2 text-[10px] font-bold text-neutral-500 uppercase tracking-wider">
          Account & Compliance
        </div>

        {/* KYC Verification */}
        <button
          onClick={() => setIsKYCOpen(true)}
          className="w-full flex items-center justify-between p-3 rounded-2xl hover:bg-neutral-800/60 transition-colors text-left"
        >
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <div>
              <div className="text-xs font-bold text-white">Identity Verification (KYC / AML)</div>
              <div className="text-[10px] text-neutral-400">
                {user.kycStatus === 'VERIFIED' ? 'Tier 2 Certified • $50k monthly limits' : 'Unverified • Complete 2-min verification'}
              </div>
            </div>
          </div>
          <ChevronRight className="w-4 h-4 text-neutral-500" />
        </button>

        {/* Saved Addresses */}
        <button
          onClick={() => showToast('Saved Addresses', 'Displaying your 3 saved enterprise delivery locations.', 'info')}
          className="w-full flex items-center justify-between p-3 rounded-2xl hover:bg-neutral-800/60 transition-colors text-left"
        >
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-blue-500/20 text-blue-400 flex items-center justify-center">
              <MapPin className="w-4 h-4" />
            </div>
            <div>
              <div className="text-xs font-bold text-white">Saved Delivery Locations</div>
              <div className="text-[10px] text-neutral-400">HQ Office, Penthouse, Tech Campus</div>
            </div>
          </div>
          <ChevronRight className="w-4 h-4 text-neutral-500" />
        </button>

        {/* Security & 2FA */}
        <button
          onClick={() => setIsSecurityOpen(true)}
          className="w-full flex items-center justify-between p-3 rounded-2xl hover:bg-neutral-800/60 transition-colors text-left"
        >
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-purple-500/20 text-purple-400 flex items-center justify-center">
              <KeyRound className="w-4 h-4" />
            </div>
            <div>
              <div className="text-xs font-bold text-white">Security & 2-Factor Auth</div>
              <div className="text-[10px] text-neutral-400">2FA Active • Biometric Face ID Enabled</div>
            </div>
          </div>
          <ChevronRight className="w-4 h-4 text-neutral-500" />
        </button>

        {/* GDPR Privacy Center */}
        <button
          onClick={() => setIsGDPROpen(true)}
          className="w-full flex items-center justify-between p-3 rounded-2xl hover:bg-neutral-800/60 transition-colors text-left"
        >
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-indigo-500/20 text-indigo-400 flex items-center justify-center">
              <FileText className="w-4 h-4" />
            </div>
            <div>
              <div className="text-xs font-bold text-white">Privacy & GDPR Rights</div>
              <div className="text-[10px] text-neutral-400">Consent toggles & Article 20 data export</div>
            </div>
          </div>
          <ChevronRight className="w-4 h-4 text-neutral-500" />
        </button>
      </div>

      {/* Support & Concierge */}
      <div className="bg-neutral-900 border border-neutral-800 rounded-3xl p-3 space-y-1 shadow-md">
        <div className="px-3 py-2 text-[10px] font-bold text-neutral-500 uppercase tracking-wider">
          Enterprise Assistance
        </div>

        <button
          onClick={() => showToast('Connecting Concierge', '24/7 VIP concierge agent connected to chat.', 'info')}
          className="w-full flex items-center justify-between p-3 rounded-2xl hover:bg-neutral-800/60 transition-colors text-left"
        >
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center">
              <Headphones className="w-4 h-4" />
            </div>
            <div>
              <div className="text-xs font-bold text-white">24/7 Dedicated Concierge</div>
              <div className="text-[10px] text-neutral-400">Average response time: &lt; 30 seconds</div>
            </div>
          </div>
          <ChevronRight className="w-4 h-4 text-neutral-500" />
        </button>

        <button
          onClick={() => setIsAuthModalOpen(true)}
          className="w-full flex items-center justify-between p-3 rounded-2xl hover:bg-rose-950/20 text-rose-400 transition-colors text-left"
        >
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-rose-500/20 text-rose-400 flex items-center justify-center">
              <LogOut className="w-4 h-4" />
            </div>
            <div>
              <div className="text-xs font-bold">Sign Out / Switch Persona</div>
              <div className="text-[10px] text-neutral-500">Demo authentication session</div>
            </div>
          </div>
          <ChevronRight className="w-4 h-4 text-neutral-500" />
        </button>
      </div>

      {/* KYC Modal */}
      {isKYCOpen && <KYCFlowModal onClose={() => setIsKYCOpen(false)} />}

      {/* GDPR Modal */}
      {isGDPROpen && <GDPRModal onClose={() => setIsGDPROpen(false)} />}

      {/* Security Modal */}
      {isSecurityOpen && <SecurityModal onClose={() => setIsSecurityOpen(false)} />}
    </div>
  );
}
