'use client';

import React, { useState } from 'react';
import { useAppState } from '@/lib/state-context';
import {
  X,
  Plus,
  CreditCard,
  Building2,
  ShieldCheck,
  CheckCircle2,
  Lock,
  Sparkles,
  DollarSign
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface AddMoneyModalProps {
  onClose: () => void;
}

export function AddMoneyModal({ onClose }: AddMoneyModalProps) {
  const { addWalletMoney } = useAppState();

  const [amount, setAmount] = useState<number>(100);
  const [selectedMethod, setSelectedMethod] = useState<'bank' | 'card' | 'apple_pay'>('bank');
  const [isProcessing, setIsProcessing] = useState(false);

  const presetAmounts = [25, 50, 100, 250, 500];

  const handleTopUp = () => {
    if (amount <= 0) return;
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      addWalletMoney(
        amount,
        selectedMethod === 'bank'
          ? 'Chase Direct ACH (••••8912)'
          : selectedMethod === 'card'
          ? 'Visa Platinum (••••4242)'
          : 'Apple Pay Cash'
      );
      onClose();
    }, 1000);
  };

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
              <div className="w-8 h-8 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
                <Plus className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-sm font-bold text-white">Top Up 6Cash Balance</h2>
                <p className="text-[10px] text-neutral-400">Instant Deposit • 0% Transaction Fees</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="text-neutral-400 hover:text-white p-1.5 rounded-lg hover:bg-neutral-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Form Content */}
          <div className="p-5 space-y-5">
            {/* Amount Presets */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-neutral-400 uppercase tracking-wider block text-center">
                Enter Amount to Deposit
              </label>
              <div className="relative flex items-center justify-center">
                <span className="text-3xl font-bold text-neutral-400 mr-1">$</span>
                <input
                  type="number"
                  value={amount}
                  onChange={(e) => setAmount(Number(e.target.value))}
                  className="w-44 text-center text-4xl font-black bg-transparent text-white border-b-2 border-blue-500 focus:outline-none pb-1"
                />
              </div>

              <div className="flex items-center justify-center gap-2 pt-2">
                {presetAmounts.map((p) => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => setAmount(p)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                      amount === p
                        ? 'bg-blue-600 text-white shadow-md'
                        : 'bg-neutral-950 text-neutral-400 hover:text-white border border-neutral-800'
                    }`}
                  >
                    +${p}
                  </button>
                ))}
              </div>
            </div>

            {/* Payment Source Options */}
            <div className="space-y-2 pt-2 border-t border-neutral-800">
              <label className="text-xs font-bold text-white uppercase tracking-wider block">
                Funding Account
              </label>
              <div className="space-y-2">
                {/* Bank Account */}
                <div
                  onClick={() => setSelectedMethod('bank')}
                  className={`cursor-pointer p-3 rounded-xl border text-xs flex items-center justify-between transition-all ${
                    selectedMethod === 'bank'
                      ? 'bg-blue-600/10 border-blue-500 text-white'
                      : 'bg-neutral-950/60 border-neutral-800 text-neutral-300'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-blue-500/20 text-blue-400 flex items-center justify-center">
                      <Building2 className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="font-bold text-white">Chase Bank Checking (••••8912)</div>
                      <div className="text-[10px] text-neutral-400">Primary ACH • Instant verification</div>
                    </div>
                  </div>
                  {selectedMethod === 'bank' && <CheckCircle2 className="w-4 h-4 text-blue-400" />}
                </div>

                {/* Visa Card */}
                <div
                  onClick={() => setSelectedMethod('card')}
                  className={`cursor-pointer p-3 rounded-xl border text-xs flex items-center justify-between transition-all ${
                    selectedMethod === 'card'
                      ? 'bg-blue-600/10 border-blue-500 text-white'
                      : 'bg-neutral-950/60 border-neutral-800 text-neutral-300'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-purple-500/20 text-purple-400 flex items-center justify-center">
                      <CreditCard className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="font-bold text-white">Visa Platinum Debit (••••4242)</div>
                      <div className="text-[10px] text-neutral-400">Instant transfer</div>
                    </div>
                  </div>
                  {selectedMethod === 'card' && <CheckCircle2 className="w-4 h-4 text-purple-400" />}
                </div>
              </div>
            </div>
          </div>

          {/* Footer Deposit CTA */}
          <div className="p-4 bg-neutral-950 border-t border-neutral-800">
            <button
              onClick={handleTopUp}
              disabled={isProcessing || amount <= 0}
              className="w-full bg-emerald-600 hover:bg-emerald-500 disabled:bg-emerald-900 text-white font-bold py-3.5 px-4 rounded-xl text-xs flex items-center justify-center gap-2 shadow-lg shadow-emerald-600/30 transition-all"
            >
              {isProcessing ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  <span>Securing Direct Bank Transfer...</span>
                </>
              ) : (
                <>
                  <Lock className="w-4 h-4" />
                  <span>Deposit ${amount.toFixed(2)} to 6Cash</span>
                </>
              )}
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
