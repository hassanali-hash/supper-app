'use client';

import React, { useState } from 'react';
import { useAppState } from '@/lib/state-context';
import { Address } from '@/types';
import {
  X,
  MapPin,
  CreditCard,
  Wallet,
  ShieldCheck,
  CheckCircle2,
  Lock,
  ChevronRight,
  Clock,
  Sparkles,
  Info
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { OrderTrackingModal } from './OrderTrackingModal';

interface CheckoutModalProps {
  discount: number;
  onClose: () => void;
}

export function CheckoutModal({ discount, onClose }: CheckoutModalProps) {
  const { user, cart, placeOrder, activeOrder, setActiveOrder } = useAppState();

  const [selectedAddress, setSelectedAddress] = useState<Address>(user.savedAddresses[0]);
  const [selectedPayment, setSelectedPayment] = useState<string>('6Cash Unified Wallet');
  const [deliveryInstructions, setDeliveryInstructions] = useState('Leave with concierge at Suite 1400');
  const [isProcessing, setIsProcessing] = useState(false);

  const store = cart[0]?.store;
  const subtotal = cart.reduce((sum, item) => sum + item.totalPrice, 0);
  const deliveryFee = store ? store.deliveryFee : 1.99;
  const serviceFee = 1.50;
  const tax = Number((subtotal * 0.0875).toFixed(2));
  const total = Number(Math.max(0, subtotal + deliveryFee + serviceFee + tax - discount).toFixed(2));

  const handlePlaceOrder = () => {
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      const newOrder = placeOrder(selectedAddress, selectedPayment, deliveryInstructions, discount);
      onClose();
    }, 1200);
  };

  return (
    <>
      <AnimatePresence>
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm overflow-y-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="w-full max-w-lg bg-neutral-900 border border-neutral-800 rounded-3xl shadow-2xl overflow-hidden text-neutral-100 max-h-[92vh] flex flex-col"
          >
            {/* Header */}
            <div className="p-4 border-b border-neutral-800 flex items-center justify-between bg-neutral-950/90 shrink-0">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-sm font-bold text-white">Express Checkout</h2>
                  <p className="text-[10px] text-neutral-400">Enterprise Encrypted • Instant Confirmation</p>
                </div>
              </div>
              <button
                onClick={onClose}
                className="text-neutral-400 hover:text-white p-1.5 rounded-lg hover:bg-neutral-800 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="p-5 overflow-y-auto flex-1 space-y-5">
              {/* Delivery Address Section */}
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-blue-400" />
                    Delivery Destination
                  </h3>
                  <span className="text-[10px] text-blue-400 font-semibold cursor-pointer">
                    Manage Addresses
                  </span>
                </div>

                <div className="space-y-2">
                  {user.savedAddresses.map((addr) => {
                    const isSelected = selectedAddress.id === addr.id;
                    return (
                      <div
                        key={addr.id}
                        onClick={() => setSelectedAddress(addr)}
                        className={`cursor-pointer p-3 rounded-xl border text-xs transition-all ${
                          isSelected
                            ? 'bg-blue-600/10 border-blue-500 text-white shadow-sm'
                            : 'bg-neutral-950/60 border-neutral-800 text-neutral-300 hover:border-neutral-700'
                        }`}
                      >
                        <div className="flex items-start justify-between">
                          <div className="flex items-center gap-2">
                            <span className={`w-3.5 h-3.5 rounded-full border flex items-center justify-center ${
                              isSelected ? 'border-blue-500 bg-blue-500 text-white' : 'border-neutral-600'
                            }`}>
                              {isSelected && <CheckCircle2 className="w-3 h-3" />}
                            </span>
                            <span className="font-bold text-white">{addr.title}</span>
                          </div>
                          <span className="text-[10px] uppercase font-bold bg-neutral-800 text-neutral-400 px-1.5 py-0.5 rounded">
                            {addr.tag}
                          </span>
                        </div>
                        <p className="text-neutral-400 text-[11px] mt-1 pl-5.5">
                          {addr.addressLine}, {addr.city} {addr.postalCode}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Delivery Instructions */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-white uppercase tracking-wider block">
                  Delivery Drop-off Notes
                </label>
                <input
                  type="text"
                  value={deliveryInstructions}
                  onChange={(e) => setDeliveryInstructions(e.target.value)}
                  placeholder="e.g. Call when outside, leave at front desk, gate code #4912"
                  className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-3 py-2.5 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-blue-500"
                />
              </div>

              {/* Payment Method Selector */}
              <div className="space-y-2.5">
                <h3 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
                  <CreditCard className="w-3.5 h-3.5 text-purple-400" />
                  Select Payment Method
                </h3>

                <div className="space-y-2">
                  {/* 6Cash Wallet Option */}
                  <div
                    onClick={() => setSelectedPayment('6Cash Unified Wallet')}
                    className={`cursor-pointer p-3.5 rounded-xl border text-xs transition-all flex items-center justify-between ${
                      selectedPayment === '6Cash Unified Wallet'
                        ? 'bg-blue-600/10 border-blue-500 text-white'
                        : 'bg-neutral-950/60 border-neutral-800 text-neutral-300 hover:border-neutral-700'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
                        <Wallet className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="font-bold text-white flex items-center gap-1.5">
                          6Cash Unified Wallet
                          <span className="bg-emerald-500/20 text-emerald-400 text-[9px] font-extrabold px-1.5 py-0.2 rounded">
                            RECOMMENDED
                          </span>
                        </div>
                        <div className="text-[11px] text-neutral-400">
                          Available balance: <span className="text-white font-bold">${user.walletBalance.toFixed(2)}</span>
                        </div>
                      </div>
                    </div>
                    <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                      selectedPayment === '6Cash Unified Wallet' ? 'border-blue-500 bg-blue-500 text-white' : 'border-neutral-600'
                    }`}>
                      {selectedPayment === '6Cash Unified Wallet' && <CheckCircle2 className="w-3 h-3" />}
                    </div>
                  </div>

                  {/* Visa Card */}
                  <div
                    onClick={() => setSelectedPayment('Visa •••• 4242')}
                    className={`cursor-pointer p-3.5 rounded-xl border text-xs transition-all flex items-center justify-between ${
                      selectedPayment === 'Visa •••• 4242'
                        ? 'bg-blue-600/10 border-blue-500 text-white'
                        : 'bg-neutral-950/60 border-neutral-800 text-neutral-300 hover:border-neutral-700'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-blue-500/20 text-blue-400 flex items-center justify-center font-black text-[10px]">
                        VISA
                      </div>
                      <div>
                        <div className="font-bold text-white">Visa Corporate Card</div>
                        <div className="text-[11px] text-neutral-400">Ending in •••• 4242 (Exp 09/28)</div>
                      </div>
                    </div>
                    <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                      selectedPayment === 'Visa •••• 4242' ? 'border-blue-500 bg-blue-500 text-white' : 'border-neutral-600'
                    }`}>
                      {selectedPayment === 'Visa •••• 4242' && <CheckCircle2 className="w-3 h-3" />}
                    </div>
                  </div>

                  {/* Cash on Delivery */}
                  <div
                    onClick={() => setSelectedPayment('Cash on Delivery')}
                    className={`cursor-pointer p-3.5 rounded-xl border text-xs transition-all flex items-center justify-between ${
                      selectedPayment === 'Cash on Delivery'
                        ? 'bg-blue-600/10 border-blue-500 text-white'
                        : 'bg-neutral-950/60 border-neutral-800 text-neutral-300 hover:border-neutral-700'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-amber-500/20 text-amber-400 flex items-center justify-center text-xs font-bold">
                        💵
                      </div>
                      <div>
                        <div className="font-bold text-white">Cash / POS on Delivery</div>
                        <div className="text-[11px] text-neutral-400">Pay directly to rider upon delivery</div>
                      </div>
                    </div>
                    <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                      selectedPayment === 'Cash on Delivery' ? 'border-blue-500 bg-blue-500 text-white' : 'border-neutral-600'
                    }`}>
                      {selectedPayment === 'Cash on Delivery' && <CheckCircle2 className="w-3 h-3" />}
                    </div>
                  </div>
                </div>
              </div>

              {/* Order Summary Recap */}
              <div className="bg-neutral-950/80 border border-neutral-800 rounded-xl p-3.5 text-xs space-y-2">
                <div className="flex justify-between font-bold text-white">
                  <span>Merchant</span>
                  <span>{store?.name}</span>
                </div>
                <div className="flex justify-between text-neutral-400">
                  <span>Estimated Arrival</span>
                  <span className="text-emerald-400 font-semibold">20-25 mins</span>
                </div>
                <div className="flex justify-between text-neutral-400">
                  <span>Total Bill to Charge</span>
                  <span className="text-white font-extrabold">${total.toFixed(2)}</span>
                </div>
              </div>
            </div>

            {/* Place Order CTA */}
            <div className="p-4 bg-neutral-950 border-t border-neutral-800 shrink-0">
              <button
                onClick={handlePlaceOrder}
                disabled={isProcessing}
                className="w-full bg-blue-600 hover:bg-blue-500 disabled:bg-blue-800 text-white font-bold py-3.5 px-4 rounded-xl text-xs flex items-center justify-center gap-2 shadow-lg shadow-blue-600/30 transition-all"
              >
                {isProcessing ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    <span>Processing Payment & Dispatching Rider...</span>
                  </>
                ) : (
                  <>
                    <Lock className="w-4 h-4" />
                    <span>Confirm & Pay ${total.toFixed(2)}</span>
                  </>
                )}
              </button>
            </div>
          </motion.div>
        </div>
      </AnimatePresence>
    </>
  );
}
