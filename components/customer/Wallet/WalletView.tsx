'use client';

import React, { useState } from 'react';
import { useAppState } from '@/lib/state-context';
import { WalletTransaction } from '@/types';
import {
  Wallet,
  Plus,
  Send,
  QrCode,
  ArrowDownLeft,
  ArrowUpRight,
  Eye,
  EyeOff,
  ShieldCheck,
  Sparkles,
  PieChart,
  RefreshCw,
  Search,
  Filter,
  CreditCard,
  Wifi,
  Receipt,
  Lock,
  ChevronRight
} from 'lucide-react';
import { AddMoneyModal } from './AddMoneyModal';
import { SendMoneyModal } from './SendMoneyModal';
import { TransactionDetailModal } from './TransactionDetailModal';

export function WalletView() {
  const { user, transactions, showToast } = useAppState();

  const [showCardNumber, setShowCardNumber] = useState(false);
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [isSendOpen, setIsSendOpen] = useState(false);
  const [selectedTx, setSelectedTx] = useState<WalletTransaction | null>(null);
  const [activeFilter, setActiveFilter] = useState<'all' | 'deposit' | 'food' | 'ride' | 'service' | 'transfer'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredTransactions = transactions.filter((tx) => {
    const matchesFilter = activeFilter === 'all' || tx.category === activeFilter;
    const matchesSearch =
      tx.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (tx.recipientOrMerchant && tx.recipientOrMerchant.toLowerCase().includes(searchQuery.toLowerCase())) ||
      (tx.referenceId && tx.referenceId.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="space-y-4 pb-20 text-neutral-100">
      {/* 6Cash Titanium Virtual Card */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-neutral-900 via-neutral-950 to-neutral-900 border border-neutral-700/80 p-6 shadow-2xl space-y-6">
        {/* Holographic Subtle Sheen */}
        <div className="absolute -right-16 -top-16 w-56 h-56 rounded-full bg-blue-500/10 blur-3xl pointer-events-none" />
        <div className="absolute -left-16 -bottom-16 w-56 h-56 rounded-full bg-purple-500/10 blur-3xl pointer-events-none" />

        {/* Card Header */}
        <div className="flex items-center justify-between relative z-10">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-white font-black text-xs shadow-lg">
              6C
            </div>
            <div>
              <span className="text-xs font-black tracking-widest text-white uppercase">
                6Cash Platinum
              </span>
              <span className="text-[9px] text-neutral-400 block tracking-wider uppercase font-semibold">
                Unified Ecosystem Card
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3 text-neutral-400">
            <Wifi className="w-5 h-5 rotate-90" />
            <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-neutral-300">
              Titanium
            </span>
          </div>
        </div>

        {/* Card Chip & Balance */}
        <div className="relative z-10 space-y-2">
          <div className="flex items-center justify-between">
            <div className="w-10 h-7 rounded-md bg-gradient-to-br from-amber-200 via-amber-400 to-amber-600 border border-amber-300/40 shadow-inner flex items-center justify-around px-1">
              <div className="w-2 h-4 border-r border-amber-800/40" />
              <div className="w-2 h-4 border-r border-amber-800/40" />
            </div>
            <button
              onClick={() => setShowCardNumber(!showCardNumber)}
              className="text-xs text-neutral-400 hover:text-white flex items-center gap-1 bg-neutral-900/80 px-2.5 py-1 rounded-full border border-neutral-800 transition-colors"
            >
              {showCardNumber ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
              <span>{showCardNumber ? 'Hide Details' : 'Show Details'}</span>
            </button>
          </div>

          <div>
            <span className="text-[10px] uppercase font-bold tracking-widest text-neutral-400">
              Available 6Cash Balance
            </span>
            <div className="text-3xl sm:text-4xl font-black text-white tracking-tight">
              ${user.walletBalance.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </div>
          </div>
        </div>

        {/* Card Footer Details */}
        <div className="flex items-end justify-between relative z-10 pt-2 border-t border-neutral-800/80">
          <div>
            <span className="text-[9px] uppercase tracking-wider text-neutral-500 font-bold block">
              Cardholder Name
            </span>
            <span className="text-xs font-bold text-white tracking-wide uppercase">
              {user.name}
            </span>
          </div>

          <div className="text-right">
            <span className="text-[9px] uppercase tracking-wider text-neutral-500 font-bold block">
              Card Number
            </span>
            <span className="text-xs font-mono font-bold text-neutral-200">
              {showCardNumber ? '4112 •••• •••• 9928' : '•••• •••• •••• 9928'}
            </span>
          </div>

          <div className="text-right">
            <span className="text-[9px] uppercase tracking-wider text-neutral-500 font-bold block">
              Exp / CVV
            </span>
            <span className="text-xs font-mono font-bold text-neutral-200">
              {showCardNumber ? '08/29 • 749' : '••/•• • •••'}
            </span>
          </div>
        </div>
      </div>

      {/* 4 Primary Action Buttons */}
      <div className="grid grid-cols-4 gap-2">
        <button
          onClick={() => setIsAddOpen(true)}
          className="bg-neutral-900 hover:bg-neutral-850 border border-neutral-800 rounded-2xl p-3 flex flex-col items-center justify-center gap-1.5 transition-all text-neutral-200 hover:border-neutral-700 shadow-sm"
        >
          <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
            <Plus className="w-5 h-5" />
          </div>
          <span className="text-xs font-bold">Top Up</span>
        </button>

        <button
          onClick={() => setIsSendOpen(true)}
          className="bg-neutral-900 hover:bg-neutral-850 border border-neutral-800 rounded-2xl p-3 flex flex-col items-center justify-center gap-1.5 transition-all text-neutral-200 hover:border-neutral-700 shadow-sm"
        >
          <div className="w-10 h-10 rounded-xl bg-blue-500/20 text-blue-400 flex items-center justify-center">
            <Send className="w-5 h-5" />
          </div>
          <span className="text-xs font-bold">Send P2P</span>
        </button>

        <button
          onClick={() => showToast('QR Code Pay', 'Presenting your encrypted 6Cash merchant barcode.', 'info')}
          className="bg-neutral-900 hover:bg-neutral-850 border border-neutral-800 rounded-2xl p-3 flex flex-col items-center justify-center gap-1.5 transition-all text-neutral-200 hover:border-neutral-700 shadow-sm"
        >
          <div className="w-10 h-10 rounded-xl bg-purple-500/20 text-purple-400 flex items-center justify-center">
            <QrCode className="w-5 h-5" />
          </div>
          <span className="text-xs font-bold">Scan / Pay</span>
        </button>

        <button
          onClick={() => showToast('Auto-Reload Active', 'Auto-reload enabled when balance drops under $50.00', 'info')}
          className="bg-neutral-900 hover:bg-neutral-850 border border-neutral-800 rounded-2xl p-3 flex flex-col items-center justify-center gap-1.5 transition-all text-neutral-200 hover:border-neutral-700 shadow-sm"
        >
          <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center">
            <RefreshCw className="w-5 h-5" />
          </div>
          <span className="text-xs font-bold">Auto-Reload</span>
        </button>
      </div>

      {/* Spending Breakdown Analytics Widget */}
      <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-4 space-y-3 shadow-md">
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
            <PieChart className="w-3.5 h-3.5 text-blue-400" />
            Monthly Unified Spend Distribution
          </h3>
          <span className="text-[10px] text-neutral-400 font-semibold">$1,480.00 spent</span>
        </div>

        {/* Multi-segment progress bar */}
        <div className="w-full h-3 rounded-full bg-neutral-950 overflow-hidden flex">
          <div className="bg-amber-500 h-full w-[38%]" title="Food 38%" />
          <div className="bg-blue-500 h-full w-[26%]" title="Rides 26%" />
          <div className="bg-purple-500 h-full w-[20%]" title="Services 20%" />
          <div className="bg-emerald-500 h-full w-[16%]" title="Parcels 16%" />
        </div>

        {/* Legend */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1 text-[11px]">
          <div className="flex items-center gap-1.5 text-neutral-300">
            <div className="w-2.5 h-2.5 rounded-full bg-amber-500" />
            <span>Food (38%)</span>
          </div>
          <div className="flex items-center gap-1.5 text-neutral-300">
            <div className="w-2.5 h-2.5 rounded-full bg-blue-500" />
            <span>Rides (26%)</span>
          </div>
          <div className="flex items-center gap-1.5 text-neutral-300">
            <div className="w-2.5 h-2.5 rounded-full bg-purple-500" />
            <span>Services (20%)</span>
          </div>
          <div className="flex items-center gap-1.5 text-neutral-300">
            <div className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
            <span>Parcels (16%)</span>
          </div>
        </div>
      </div>

      {/* Transaction History Section */}
      <div className="space-y-3 pt-2">
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
            <Receipt className="w-3.5 h-3.5 text-purple-400" />
            Recent Activity & Settlements
          </h3>
          <span className="text-[10px] text-neutral-400 font-semibold">
            {filteredTransactions.length} Transactions
          </span>
        </div>

        {/* Search & Filter pills */}
        <div className="space-y-2">
          <div className="relative">
            <Search className="w-4 h-4 text-neutral-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search reference ID, store, or recipient..."
              className="w-full bg-neutral-900 border border-neutral-800 rounded-xl pl-10 pr-4 py-2 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-blue-500"
            />
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
            {[
              { id: 'all', label: 'All' },
              { id: 'deposit', label: 'Deposits' },
              { id: 'food', label: 'Food' },
              { id: 'ride', label: 'Rides' },
              { id: 'service', label: 'Services' },
              { id: 'transfer', label: 'Transfers' },
            ].map((f) => (
              <button
                key={f.id}
                onClick={() => setActiveFilter(f.id as any)}
                className={`px-3 py-1 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                  activeFilter === f.id
                    ? 'bg-blue-600 text-white'
                    : 'bg-neutral-900 text-neutral-400 hover:text-white border border-neutral-800'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        {/* Transactions List */}
        <div className="space-y-2">
          {filteredTransactions.map((tx) => {
            const isCredit = tx.type === 'credit';
            return (
              <div
                key={tx.id}
                onClick={() => setSelectedTx(tx)}
                className="cursor-pointer bg-neutral-900 hover:bg-neutral-850 border border-neutral-800/80 rounded-2xl p-3.5 flex items-center justify-between transition-all hover:border-neutral-700 shadow-sm"
              >
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                    isCredit ? 'bg-emerald-500/20 text-emerald-400' : 'bg-blue-500/20 text-blue-400'
                  }`}>
                    {isCredit ? <ArrowDownLeft className="w-5 h-5" /> : <ArrowUpRight className="w-5 h-5" />}
                  </div>

                  <div>
                    <h4 className="text-xs font-bold text-white">{tx.title}</h4>
                    <p className="text-[11px] text-neutral-400 truncate mt-0.5">{tx.recipientOrMerchant || tx.paymentSource}</p>
                    <span className="text-[9px] text-neutral-500 font-mono">{tx.timestamp}</span>
                  </div>
                </div>

                <div className="text-right shrink-0">
                  <div className={`text-xs font-extrabold ${isCredit ? 'text-emerald-400' : 'text-white'}`}>
                    {isCredit ? '+' : '-'}${tx.amount.toFixed(2)}
                  </div>
                  <span className="text-[9px] uppercase font-bold text-neutral-500 bg-neutral-950 px-1.5 py-0.2 rounded border border-neutral-800">
                    {tx.status}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Add Money Modal */}
      {isAddOpen && <AddMoneyModal onClose={() => setIsAddOpen(false)} />}

      {/* Send Money Modal */}
      {isSendOpen && <SendMoneyModal onClose={() => setIsSendOpen(false)} />}

      {/* Transaction Detail Receipt Modal */}
      {selectedTx && (
        <TransactionDetailModal
          tx={selectedTx}
          onClose={() => setSelectedTx(null)}
        />
      )}
    </div>
  );
}
