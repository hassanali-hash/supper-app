'use client';

import React from 'react';
import { WalletTransaction } from '@/types';
import {
  X,
  CheckCircle2,
  Download,
  Share2,
  Copy,
  Receipt,
  ArrowUpRight,
  ArrowDownLeft
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useAppState } from '@/lib/state-context';

interface TransactionDetailModalProps {
  tx: WalletTransaction | null;
  onClose: () => void;
}

export function TransactionDetailModal({ tx, onClose }: TransactionDetailModalProps) {
  const { showToast } = useAppState();

  if (!tx) return null;

  const isCredit = tx.type === 'credit';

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
              <Receipt className="w-5 h-5 text-blue-400" />
              <h2 className="text-sm font-bold text-white">Transaction Receipt</h2>
            </div>
            <button
              onClick={onClose}
              className="text-neutral-400 hover:text-white p-1.5 rounded-lg hover:bg-neutral-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Receipt Body */}
          <div className="p-6 space-y-5 text-center">
            <div className={`w-14 h-14 rounded-2xl mx-auto flex items-center justify-center ${
              isCredit ? 'bg-emerald-500/20 text-emerald-400' : 'bg-blue-500/20 text-blue-400'
            }`}>
              {isCredit ? <ArrowDownLeft className="w-7 h-7" /> : <ArrowUpRight className="w-7 h-7" />}
            </div>

            <div>
              <div className="text-3xl font-black text-white">
                {isCredit ? '+' : '-'}${tx.amount.toFixed(2)}
              </div>
              <h3 className="text-sm font-bold text-white mt-1">{tx.title}</h3>
              <p className="text-xs text-neutral-400 mt-0.5">{tx.recipientOrMerchant}</p>
            </div>

            <div className="inline-flex items-center gap-1.5 bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 px-3 py-1 rounded-full text-xs font-bold">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Status: Completed & Settled</span>
            </div>

            {/* Receipt Details Key-Values */}
            <div className="bg-neutral-950/80 border border-neutral-800 rounded-2xl p-4 text-xs space-y-2.5 text-left">
              <div className="flex justify-between text-neutral-400">
                <span>Transaction Ref ID</span>
                <span className="font-mono text-white flex items-center gap-1">
                  {tx.referenceId || tx.id}
                  <button
                    onClick={() => showToast('Copied', 'Reference ID copied to clipboard', 'info')}
                    className="hover:text-blue-400"
                  >
                    <Copy className="w-3 h-3" />
                  </button>
                </span>
              </div>
              <div className="flex justify-between text-neutral-400">
                <span>Timestamp</span>
                <span className="text-white font-medium">{tx.timestamp}</span>
              </div>
              <div className="flex justify-between text-neutral-400">
                <span>Payment Method</span>
                <span className="text-white font-medium">{tx.paymentSource || '6Cash Wallet'}</span>
              </div>
              <div className="flex justify-between text-neutral-400">
                <span>Processing Network</span>
                <span className="text-white font-medium">6Cash Unified Clearing</span>
              </div>
              <div className="flex justify-between text-neutral-400">
                <span>Transaction Fee</span>
                <span className="text-emerald-400 font-bold">$0.00 (Zero Fee)</span>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="p-4 bg-neutral-950 border-t border-neutral-800 grid grid-cols-2 gap-2">
            <button
              onClick={() => showToast('Receipt Downloaded', 'PDF receipt saved to downloads folder.', 'success')}
              className="bg-neutral-800 hover:bg-neutral-700 text-white font-bold py-3 px-3 rounded-xl text-xs flex items-center justify-center gap-1.5 transition-colors"
            >
              <Download className="w-4 h-4" />
              <span>Download PDF</span>
            </button>
            <button
              onClick={() => showToast('Share Receipt', 'Shareable receipt link copied.', 'info')}
              className="bg-blue-600 hover:bg-blue-500 text-white font-bold py-3 px-3 rounded-xl text-xs flex items-center justify-center gap-1.5 transition-colors"
            >
              <Share2 className="w-4 h-4" />
              <span>Share Receipt</span>
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
