'use client';

import React, { useState } from 'react';
import { useAppState } from '@/lib/state-context';
import {
  X,
  ShieldCheck,
  Smartphone,
  Laptop,
  KeyRound,
  Lock,
  CheckCircle2,
  Trash2
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface SecurityModalProps {
  onClose: () => void;
}

export function SecurityModal({ onClose }: SecurityModalProps) {
  const { showToast } = useAppState();

  const [twoFactor, setTwoFactor] = useState(true);
  const [biometrics, setBiometrics] = useState(true);

  const sessions = [
    { device: 'iPhone 16 Pro', location: 'San Francisco, CA', ip: '192.168.1.44', current: true, icon: Smartphone },
    { device: 'MacBook Pro M3 Max (Chrome)', location: 'San Francisco, CA', ip: '192.168.1.89', current: false, icon: Laptop },
  ];

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="w-full max-w-md bg-neutral-900 border border-neutral-800 rounded-3xl shadow-2xl overflow-hidden text-neutral-100 flex flex-col"
        >
          {/* Header */}
          <div className="p-4 border-b border-neutral-800 flex items-center justify-between bg-neutral-950/90 shrink-0">
            <div className="flex items-center gap-2">
              <KeyRound className="w-5 h-5 text-purple-400" />
              <div>
                <h2 className="text-sm font-bold text-white">Security & Devices</h2>
                <p className="text-[10px] text-neutral-400">Multi-Factor Authentication & Active Sessions</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="text-neutral-400 hover:text-white p-1.5 rounded-lg hover:bg-neutral-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Body */}
          <div className="p-5 space-y-4 text-xs">
            {/* Toggles */}
            <div className="bg-neutral-950/60 border border-neutral-800 rounded-2xl p-3.5 space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <span className="font-bold text-white block">Two-Factor Authentication (2FA)</span>
                  <span className="text-[10px] text-neutral-400">Authenticator app & SMS OTP required at login</span>
                </div>
                <input
                  type="checkbox"
                  checked={twoFactor}
                  onChange={(e) => {
                    setTwoFactor(e.target.checked);
                    showToast('Security Updated', `2FA is now ${e.target.checked ? 'Enabled' : 'Disabled'}`, 'info');
                  }}
                  className="w-4 h-4 rounded accent-blue-600 cursor-pointer"
                />
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-neutral-800/80">
                <div>
                  <span className="font-bold text-white block">Face ID / Biometric Passkeys</span>
                  <span className="text-[10px] text-neutral-400">Authorize payments with biometric scan</span>
                </div>
                <input
                  type="checkbox"
                  checked={biometrics}
                  onChange={(e) => {
                    setBiometrics(e.target.checked);
                    showToast('Biometrics Updated', `Face ID is now ${e.target.checked ? 'Enabled' : 'Disabled'}`, 'info');
                  }}
                  className="w-4 h-4 rounded accent-blue-600 cursor-pointer"
                />
              </div>
            </div>

            {/* Active Sessions */}
            <div className="space-y-2 pt-2 border-t border-neutral-800">
              <h3 className="font-bold text-white uppercase text-[10px] tracking-wider">
                Active Authorized Sessions
              </h3>

              <div className="space-y-2">
                {sessions.map((sess) => {
                  const Icon = sess.icon;
                  return (
                    <div
                      key={sess.device}
                      className="bg-neutral-950/60 border border-neutral-800 rounded-xl p-3 flex items-center justify-between"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-neutral-800 text-neutral-300 flex items-center justify-center">
                          <Icon className="w-4 h-4" />
                        </div>
                        <div>
                          <div className="font-bold text-white flex items-center gap-1.5">
                            {sess.device}
                            {sess.current && (
                              <span className="bg-emerald-500/20 text-emerald-400 text-[9px] font-bold px-1.5 py-0.2 rounded">
                                THIS DEVICE
                              </span>
                            )}
                          </div>
                          <p className="text-[10px] text-neutral-400">{sess.location} • IP {sess.ip}</p>
                        </div>
                      </div>

                      {!sess.current && (
                        <button
                          onClick={() => showToast('Session Revoked', `Logged out from ${sess.device}`, 'warning')}
                          className="text-neutral-500 hover:text-rose-400 p-1.5 rounded"
                          title="Revoke session"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="p-4 bg-neutral-950 border-t border-neutral-800">
            <button
              onClick={onClose}
              className="w-full bg-neutral-800 hover:bg-neutral-700 text-white font-bold py-3 rounded-xl text-xs transition-colors"
            >
              Done
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
