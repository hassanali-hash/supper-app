'use client';

import React, { useState } from 'react';
import { useAppState } from '@/lib/state-context';
import {
  X,
  Plus,
  Minus,
  Trash2,
  Tag,
  ShoppingBag,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  MapPin,
  Sparkles
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { CheckoutModal } from './CheckoutModal';

export function CartDrawer() {
  const { isCartOpen, setIsCartOpen, cart, updateCartQuantity, removeFromCart, clearCart, user } = useAppState();

  const [promoCode, setPromoCode] = useState('N1SUPER');
  const [promoApplied, setPromoApplied] = useState(false);
  const [discountAmount, setDiscountAmount] = useState(0);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);

  if (!isCartOpen) return null;

  const store = cart[0]?.store;
  const subtotal = cart.reduce((sum, item) => sum + item.totalPrice, 0);
  const deliveryFee = store ? store.deliveryFee : 1.99;
  const serviceFee = 1.50;
  const tax = Number((subtotal * 0.0875).toFixed(2));
  const total = Number(Math.max(0, subtotal + deliveryFee + serviceFee + tax - discountAmount).toFixed(2));

  const handleApplyPromo = () => {
    if (promoCode.trim().toUpperCase() === 'N1SUPER') {
      const discount = Number((subtotal * 0.2).toFixed(2));
      setDiscountAmount(discount);
      setPromoApplied(true);
    } else {
      setDiscountAmount(0);
      setPromoApplied(false);
    }
  };

  return (
    <>
      <AnimatePresence>
        <div className="fixed inset-0 z-50 flex justify-end bg-black/75 backdrop-blur-sm">
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="w-full max-w-md bg-neutral-900 border-l border-neutral-800 h-full flex flex-col text-neutral-100 shadow-2xl"
          >
            {/* Header */}
            <div className="p-4 border-b border-neutral-800 flex items-center justify-between bg-neutral-950/80">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-blue-600/20 text-blue-400 flex items-center justify-center">
                  <ShoppingBag className="w-4 h-4" />
                </div>
                <div>
                  <h2 className="text-sm font-bold text-white">Your Unified Cart</h2>
                  <p className="text-[11px] text-neutral-400">
                    {store ? store.name : 'No active merchant'}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                {cart.length > 0 && (
                  <button
                    onClick={clearCart}
                    className="text-[11px] font-semibold text-rose-400 hover:text-rose-300 transition-colors mr-2"
                  >
                    Clear All
                  </button>
                )}
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="p-1.5 rounded-lg text-neutral-400 hover:text-white hover:bg-neutral-800 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Cart Body */}
            {cart.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center p-6 text-center">
                <div className="w-16 h-16 rounded-full bg-neutral-800 flex items-center justify-center text-neutral-500 mb-3">
                  <ShoppingBag className="w-8 h-8" />
                </div>
                <h3 className="text-sm font-bold text-white">Your cart is empty</h3>
                <p className="text-xs text-neutral-400 mt-1 max-w-xs leading-relaxed">
                  Browse restaurants, groceries, tech stores or pharmacies to add items to your cart.
                </p>
              </div>
            ) : (
              <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {/* Store Header summary */}
                <div className="bg-neutral-950/80 border border-neutral-800 p-3 rounded-xl flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <img
                      src={store?.logoImage}
                      alt={store?.name}
                      className="w-9 h-9 rounded-lg object-cover border border-neutral-700"
                    />
                    <div>
                      <div className="text-xs font-bold text-white">{store?.name}</div>
                      <div className="text-[10px] text-neutral-400">{store?.deliveryTime} • {store?.distance}</div>
                    </div>
                  </div>
                  <span className="text-[10px] bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 px-2 py-0.5 rounded font-semibold">
                    Open Now
                  </span>
                </div>

                {/* Items List */}
                <div className="space-y-3">
                  {cart.map((item) => (
                    <div
                      key={item.cartId}
                      className="bg-neutral-950/60 border border-neutral-800/80 rounded-xl p-3 flex gap-3"
                    >
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                        className="w-14 h-14 rounded-lg object-cover border border-neutral-800 shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-1">
                          <h4 className="text-xs font-bold text-white truncate">{item.product.name}</h4>
                          <button
                            onClick={() => removeFromCart(item.cartId)}
                            className="text-neutral-500 hover:text-rose-400 p-0.5"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        {/* Modifiers summary */}
                        <div className="text-[10px] text-neutral-400 mt-0.5 space-y-0.5">
                          {Object.entries(item.selectedOptions).map(([key, val]) => (
                            <div key={key}>• {key}: <span className="text-neutral-300">{val}</span></div>
                          ))}
                          {item.selectedAddOns.map((a) => (
                            <div key={a.id}>+ {a.name} (${a.price.toFixed(2)})</div>
                          ))}
                          {item.specialInstructions && (
                            <div className="italic text-neutral-500">Note: &ldquo;{item.specialInstructions}&rdquo;</div>
                          )}
                        </div>

                        <div className="flex items-center justify-between mt-2.5">
                          <span className="text-xs font-black text-white">${item.totalPrice.toFixed(2)}</span>
                          <div className="flex items-center bg-neutral-900 border border-neutral-800 rounded-lg p-0.5">
                            <button
                              onClick={() => updateCartQuantity(item.cartId, -1)}
                              className="w-6 h-6 rounded flex items-center justify-center text-neutral-400 hover:text-white"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="w-6 text-center text-xs font-bold text-white">{item.quantity}</span>
                            <button
                              onClick={() => updateCartQuantity(item.cartId, 1)}
                              className="w-6 h-6 rounded flex items-center justify-center text-neutral-400 hover:text-white"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Promo Code Input */}
                <div className="bg-neutral-950/60 border border-neutral-800 rounded-xl p-3">
                  <div className="flex items-center gap-2">
                    <Tag className="w-4 h-4 text-blue-400 shrink-0" />
                    <input
                      type="text"
                      value={promoCode}
                      onChange={(e) => setPromoCode(e.target.value)}
                      placeholder="Enter promo coupon..."
                      className="bg-neutral-900 border border-neutral-700/80 rounded-lg px-2.5 py-1.5 text-xs text-white uppercase placeholder-neutral-500 flex-1 focus:outline-none focus:border-blue-500"
                    />
                    <button
                      onClick={handleApplyPromo}
                      className="bg-neutral-800 hover:bg-neutral-700 text-white text-xs font-semibold px-3 py-1.5 rounded-lg transition-colors"
                    >
                      {promoApplied ? 'Applied' : 'Apply'}
                    </button>
                  </div>
                  {promoApplied && (
                    <div className="flex items-center gap-1 text-[11px] text-emerald-400 mt-2 font-medium">
                      <Sparkles className="w-3.5 h-3.5" />
                      Promo N1SUPER applied! 20% discount (${discountAmount.toFixed(2)})
                    </div>
                  )}
                </div>

                {/* Bill Breakdown */}
                <div className="bg-neutral-950/60 border border-neutral-800 rounded-xl p-3.5 space-y-2 text-xs">
                  <div className="flex justify-between text-neutral-400">
                    <span>Subtotal</span>
                    <span className="text-neutral-200 font-semibold">${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-neutral-400">
                    <span>Estimated Delivery Fee</span>
                    <span className="text-neutral-200 font-semibold">${deliveryFee.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-neutral-400">
                    <span>Platform Service Fee</span>
                    <span className="text-neutral-200 font-semibold">${serviceFee.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-neutral-400">
                    <span>Estimated Taxes (8.75%)</span>
                    <span className="text-neutral-200 font-semibold">${tax.toFixed(2)}</span>
                  </div>
                  {promoApplied && (
                    <div className="flex justify-between text-emerald-400 font-semibold">
                      <span>Promo Discount</span>
                      <span>-${discountAmount.toFixed(2)}</span>
                    </div>
                  )}
                  <div className="border-t border-neutral-800 pt-2 flex justify-between text-sm font-black text-white">
                    <span>Total Amount</span>
                    <span className="text-blue-400">${total.toFixed(2)}</span>
                  </div>
                </div>
              </div>
            )}

            {/* Footer Checkout Action */}
            {cart.length > 0 && (
              <div className="p-4 bg-neutral-950 border-t border-neutral-800 space-y-2">
                <button
                  onClick={() => setIsCheckoutOpen(true)}
                  className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-3.5 px-4 rounded-xl text-xs flex items-center justify-between shadow-lg shadow-blue-600/30 transition-colors"
                >
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4" />
                    <span>Proceed to Checkout</span>
                  </div>
                  <div className="flex items-center gap-1 font-black">
                    <span>${total.toFixed(2)}</span>
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </button>
              </div>
            )}
          </motion.div>
        </div>
      </AnimatePresence>

      {/* Checkout Modal */}
      {isCheckoutOpen && (
        <CheckoutModal
          discount={discountAmount}
          onClose={() => setIsCheckoutOpen(false)}
        />
      )}
    </>
  );
}
