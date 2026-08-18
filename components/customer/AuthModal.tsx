'use client';

import React, { useState } from 'react';
import { useAppState } from '@/lib/state-context';
import {
  X,
  Lock,
  Mail,
  Smartphone,
  ShieldCheck,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  User,
  KeyRound,
  Building2
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function AuthModal({ isOpen, onClose }: AuthModalProps) {
  const { loginUser, showToast, setIsAuthModalOpen } = useAppState();

  const [mode, setMode] = useState<'signin' | 'signup' | 'otp'>('signin');
  const [email, setEmail] = useState('alexander.vance@enterprise.com');
  const [password, setPassword] = useState('••••••••••••');
  const [phone, setPhone] = useState('+1 (415) 890-4491');
  const [otpCode, setOtpCode] = useState(['5', '9', '2', '8']);
  const [isProcessing, setIsProcessing] = useState(false);

  if (!isOpen) return null;

  const handleSignIn = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      setMode('otp');
      showToast('OTP Code Sent', 'Simulated SMS code: 5928 sent to your mobile.', 'info');
    }, 800);
  };

  const handleVerifyOtp = () => {
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      showToast('Authentication Verified', 'Welcome back, Alexander Vance!', 'success');
      onClose();
    }, 1000);
  };

  const handleQuickDemoLogin = (role: 'customer' | 'admin') => {
    if (role === 'customer') {
      showToast('Signed In', 'Logged in as Customer Alexander Vance', 'success');
    } else {
      showToast('Admin Mode', 'Switching to Super Administrator control center', 'info');
    }
    onClose();
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[80] flex items-center justify-center p-4 bg-black/85 backdrop-blur-md overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="w-full max-w-md bg-neutral-900 border border-neutral-800 rounded-3xl shadow-2xl overflow-hidden text-neutral-100 flex flex-col"
        >
          {/* Header */}
          <div className="relative p-6 bg-gradient-to-b from-blue-950/60 to-neutral-900 border-b border-neutral-800 text-center space-y-2">
            <button
              onClick={onClose}
              className="absolute top-4 right-4 text-neutral-400 hover:text-white p-1.5 rounded-lg hover:bg-neutral-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-600 mx-auto flex items-center justify-center text-white font-black text-lg shadow-xl shadow-blue-600/30">
              N1
            </div>

            <h2 className="text-lg font-bold text-white tracking-tight">N1 Unified Super App</h2>
            <p className="text-xs text-neutral-400 max-w-xs mx-auto leading-relaxed">
              One account for Commerce, Rides, Pro Services, and 6Cash Digital Wallet.
            </p>
          </div>

          {/* Form Content */}
          <div className="p-6 space-y-5">
            {mode === 'signin' && (
              <form onSubmit={handleSignIn} className="space-y-3.5">
                <div>
                  <label className="text-[10px] font-bold text-neutral-400 uppercase">Work / Personal Email</label>
                  <div className="relative mt-1">
                    <Mail className="w-4 h-4 text-neutral-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-neutral-950 border border-neutral-800 rounded-xl pl-10 pr-3 py-2.5 text-xs text-white focus:outline-none focus:border-blue-500"
                    />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between items-center">
                    <label className="text-[10px] font-bold text-neutral-400 uppercase">Password</label>
                    <span className="text-[10px] text-blue-400 font-semibold cursor-pointer">Forgot?</span>
                  </div>
                  <div className="relative mt-1">
                    <KeyRound className="w-4 h-4 text-neutral-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full bg-neutral-950 border border-neutral-800 rounded-xl pl-10 pr-3 py-2.5 text-xs text-white focus:outline-none focus:border-blue-500"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isProcessing}
                  className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-3 px-4 rounded-xl text-xs flex items-center justify-center gap-2 shadow-lg shadow-blue-600/30 transition-all mt-2"
                >
                  {isProcessing ? (
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : (
                    <>
                      <Lock className="w-4 h-4" />
                      <span>Sign In with Password</span>
                    </>
                  )}
                </button>
              </form>
            )}

            {mode === 'otp' && (
              <div className="space-y-4 text-center">
                <div className="space-y-1">
                  <h3 className="text-sm font-bold text-white">Enter 4-Digit Verification Code</h3>
                  <p className="text-[11px] text-neutral-400">
                    We simulated sending an SMS OTP to <span className="text-white font-mono">{phone}</span>
                  </p>
                </div>

                {/* 4-Box PIN Input */}
                <div className="flex justify-center gap-2.5">
                  {otpCode.map((digit, idx) => (
                    <div
                      key={idx}
                      className="w-12 h-14 rounded-2xl bg-neutral-950 border-2 border-blue-500/80 text-white font-black text-xl flex items-center justify-center shadow-inner"
                    >
                      {digit}
                    </div>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={handleVerifyOtp}
                  disabled={isProcessing}
                  className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-3 px-4 rounded-xl text-xs flex items-center justify-center gap-2 shadow-lg shadow-emerald-600/30 transition-all"
                >
                  {isProcessing ? (
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : (
                    <>
                      <CheckCircle2 className="w-4 h-4" />
                      <span>Verify & Continue</span>
                    </>
                  )}
                </button>
              </div>
            )}

            {/* Instant Demo Role Switcher */}
            <div className="pt-3 border-t border-neutral-800 space-y-2">
              <span className="text-[10px] font-bold text-neutral-500 uppercase tracking-wider block text-center">
                Instant Consultant / Client Demo Presets
              </span>

              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => handleQuickDemoLogin('customer')}
                  className="bg-neutral-950 hover:bg-neutral-800 border border-neutral-800 rounded-xl p-2.5 text-left text-xs transition-colors"
                >
                  <div className="font-bold text-white flex items-center gap-1">
                    <User className="w-3 h-3 text-blue-400" /> Customer Persona
                  </div>
                  <span className="text-[10px] text-neutral-400">Alexander (VIP)</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleQuickDemoLogin('admin')}
                  className="bg-neutral-950 hover:bg-neutral-800 border border-neutral-800 rounded-xl p-2.5 text-left text-xs transition-colors"
                >
                  <div className="font-bold text-white flex items-center gap-1">
                    <ShieldCheck className="w-3 h-3 text-purple-400" /> Super Admin
                  </div>
                  <span className="text-[10px] text-neutral-400">Enterprise HQ</span>
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
