'use client';

import React, { useState } from 'react';
import { useAppState } from '@/lib/state-context';
import {
  X,
  Send,
  User,
  Search,
  CheckCircle2,
  Lock,
  Sparkles,
  ArrowRight
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface SendMoneyModalProps {
  onClose: () => void;
}

export function SendMoneyModal({ onClose }: SendMoneyModalProps) {
  const { user, sendWalletMoney } = useAppState();

  const [recipient, setRecipient] = useState('Elena Rostova');
  const [recipientPhone, setRecipientPhone] = useState('+1 (415) 890-2134');
  const [amount, setAmount] = useState<number>(45);
  const [note, setNote] = useState('Dinner split & rideshare share');
  const [isProcessing, setIsProcessing] = useState(false);

  const quickContacts = [
    { name: 'Elena Rostova', phone: '+1 (415) 890-2134', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80' },
    { name: 'Marcus Chen', phone: '+1 (415) 555-0199', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80' },
    { name: 'Sarah Jenkins', phone: '+1 (415) 441-9022', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&auto=format&fit=crop&q=80' },
    { name: 'Liam O’Connor', phone: '+1 (415) 321-8840', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&auto=format&fit=crop&q=80' },
  ];

  const handleSend = () => {
    if (amount <= 0 || amount > user.walletBalance) return;
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      sendWalletMoney(recipient, amount, note);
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
              <div className="w-8 h-8 rounded-lg bg-blue-500/20 text-blue-400 flex items-center justify-center">
                <Send className="w-4 h-4" />
              </div>
              <div>
                <h2 className="text-sm font-bold text-white">Send Money (P2P Transfer)</h2>
                <p className="text-[10px] text-neutral-400">Zero fees • Instant credit to 6Cash</p>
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
          <div className="p-5 space-y-4">
            {/* Quick Contacts */}
            <div>
              <label className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider block mb-2">
                Recent Contacts
              </label>
              <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
                {quickContacts.map((c) => {
                  const isSelected = recipient === c.name;
                  return (
                    <button
                      key={c.name}
                      type="button"
                      onClick={() => {
                        setRecipient(c.name);
                        setRecipientPhone(c.phone);
                      }}
                      className={`flex flex-col items-center gap-1 p-2 rounded-2xl border transition-all shrink-0 w-20 ${
                        isSelected
                          ? 'bg-blue-600/10 border-blue-500 text-white'
                          : 'bg-neutral-950 border-neutral-800 text-neutral-400 hover:text-white'
                      }`}
                    >
                      <img
                        src={c.avatar}
                        alt={c.name}
                        className="w-10 h-10 rounded-full object-cover border border-neutral-700"
                      />
                      <span className="text-[10px] font-semibold truncate w-full text-center">
                        {c.name.split(' ')[0]}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Recipient Input */}
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-neutral-400 uppercase">Recipient Name / Phone</label>
              <input
                type="text"
                value={recipient}
                onChange={(e) => setRecipient(e.target.value)}
                placeholder="Enter contact name, @tag, or mobile number"
                className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-3 py-2 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-blue-500"
              />
            </div>

            {/* Amount */}
            <div className="space-y-1">
              <div className="flex items-center justify-between">
                <label className="text-[10px] font-bold text-neutral-400 uppercase">Amount to Send</label>
                <span className="text-[10px] text-neutral-400">
                  Available: <span className="text-white font-bold">${user.walletBalance.toFixed(2)}</span>
                </span>
              </div>
              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-sm font-bold text-neutral-400">$</span>
                <input
                  type="number"
                  value={amount}
                  onChange={(e) => setAmount(Number(e.target.value))}
                  className="w-full bg-neutral-950 border border-neutral-800 rounded-xl pl-8 pr-3 py-2 text-sm font-bold text-white focus:outline-none focus:border-blue-500"
                />
              </div>
            </div>

            {/* Note / Memo */}
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-neutral-400 uppercase">Payment Note (Optional)</label>
              <input
                type="text"
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="e.g. Lunch, Uber split, concert ticket..."
                className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-3 py-2 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-blue-500"
              />
            </div>
          </div>

          {/* Footer Action */}
          <div className="p-4 bg-neutral-950 border-t border-neutral-800">
            <button
              onClick={handleSend}
              disabled={isProcessing || amount <= 0 || amount > user.walletBalance}
              className="w-full bg-blue-600 hover:bg-blue-500 disabled:bg-blue-900 text-white font-bold py-3.5 px-4 rounded-xl text-xs flex items-center justify-center gap-2 shadow-lg shadow-blue-600/30 transition-all"
            >
              {isProcessing ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  <span>Transferring to {recipient}...</span>
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  <span>Send ${amount.toFixed(2)} Instantly</span>
                </>
              )}
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
