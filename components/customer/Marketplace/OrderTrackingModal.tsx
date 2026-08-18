'use client';

import React, { useState } from 'react';
import { useAppState } from '@/lib/state-context';
import { OrderRecord, OrderStatus } from '@/types';
import {
  X,
  CheckCircle2,
  Clock,
  Bike,
  ChefHat,
  Phone,
  MessageSquare,
  MapPin,
  Star,
  ChevronRight,
  ShieldCheck,
  Sparkles,
  ArrowRight
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { RatingModal } from '@/components/common/RatingModal';

interface OrderTrackingModalProps {
  order: OrderRecord | null;
  onClose: () => void;
}

export function OrderTrackingModal({ order, onClose }: OrderTrackingModalProps) {
  const { updateOrderStatus, showToast } = useAppState();
  const [isRatingOpen, setIsRatingOpen] = useState(false);

  if (!order) return null;

  const stages: { key: OrderStatus; label: string; desc: string; icon: React.ElementType }[] = [
    { key: 'placed', label: 'Order Placed', desc: 'Received by kitchen system', icon: Clock },
    { key: 'confirmed', label: 'Confirmed', desc: 'Kitchen accepted order', icon: CheckCircle2 },
    { key: 'preparing', label: 'Preparing Food', desc: 'Master chef is crafting your order', icon: ChefHat },
    { key: 'rider_assigned', label: 'Rider Assigned', desc: 'Carlos Mendoza is at restaurant', icon: Bike },
    { key: 'on_the_way', label: 'On The Way', desc: 'En route to your delivery address', icon: Bike },
    { key: 'delivered', label: 'Delivered', desc: 'Safely handed over to you', icon: ShieldCheck },
  ];

  const currentStageIndex = stages.findIndex((s) => s.key === order.status);
  const activeIndex = currentStageIndex === -1 ? 4 : currentStageIndex;

  const handleAdvanceSimulation = () => {
    const nextIndex = Math.min(stages.length - 1, activeIndex + 1);
    const nextStatus = stages[nextIndex].key;
    updateOrderStatus(order.id, nextStatus);
    showToast('Order Status Advanced', `Order is now: ${stages[nextIndex].label}`, 'info');
  };

  return (
    <>
      <AnimatePresence>
        <div className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm overflow-y-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="w-full max-w-lg bg-neutral-900 border border-neutral-800 rounded-3xl shadow-2xl overflow-hidden text-neutral-100 max-h-[92vh] flex flex-col"
          >
            {/* Header */}
            <div className="p-4 border-b border-neutral-800 flex items-center justify-between bg-neutral-950/90 shrink-0">
              <div className="flex items-center gap-2.5">
                <img
                  src={order.storeLogo}
                  alt={order.storeName}
                  className="w-9 h-9 rounded-xl object-cover border border-neutral-700"
                />
                <div>
                  <h2 className="text-sm font-bold text-white flex items-center gap-1.5">
                    {order.storeName}
                    <span className="text-[10px] font-mono bg-neutral-800 text-neutral-400 px-1.5 py-0.2 rounded">
                      #{order.id}
                    </span>
                  </h2>
                  <p className="text-[11px] text-emerald-400 font-semibold flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                    Estimated Arrival: {order.estimatedDeliveryTime}
                  </p>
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
              {/* Mock Map Live Section */}
              <div className="relative h-44 rounded-2xl bg-neutral-950 border border-neutral-800 overflow-hidden">
                {/* SVG map background */}
                <svg className="w-full h-full object-cover opacity-80" xmlns="http://www.w3.org/2000/svg">
                  <rect width="100%" height="100%" fill="#171717" />
                  <path d="M 0 50 L 500 50" stroke="#262626" strokeWidth="4" />
                  <path d="M 0 100 L 500 100" stroke="#334155" strokeWidth="6" />
                  <path d="M 0 150 L 500 150" stroke="#262626" strokeWidth="4" />
                  <path d="M 120 0 L 120 200" stroke="#262626" strokeWidth="4" />
                  <path d="M 320 0 L 320 200" stroke="#334155" strokeWidth="6" />
                  
                  {/* Delivery Route Path */}
                  <path
                    d="M 60 40 Q 180 40 220 100 T 420 120"
                    fill="none"
                    stroke="#3b82f6"
                    strokeWidth="4"
                    strokeDasharray="6 3"
                  />
                </svg>

                {/* Restaurant Pin */}
                <div className="absolute top-8 left-12 flex flex-col items-center">
                  <div className="w-7 h-7 rounded-full bg-amber-500 text-neutral-950 font-black text-[10px] flex items-center justify-center shadow-lg">
                    🍽️
                  </div>
                  <span className="text-[9px] bg-black/80 px-1.5 py-0.5 rounded text-white mt-0.5 font-semibold">
                    Kitchen
                  </span>
                </div>

                {/* Animated Rider Pin */}
                <div className="absolute top-20 left-48 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center z-10">
                  <div className="w-9 h-9 rounded-full bg-blue-600 border-2 border-white flex items-center justify-center text-white shadow-xl shadow-blue-500/50 animate-bounce">
                    <Bike className="w-4 h-4" />
                  </div>
                  <span className="text-[9px] bg-blue-950 border border-blue-500/60 px-1.5 py-0.5 rounded text-blue-200 mt-0.5 font-bold shadow-md">
                    Carlos (2 min away)
                  </span>
                </div>

                {/* User Dropoff Destination Pin */}
                <div className="absolute top-24 right-12 flex flex-col items-center">
                  <div className="w-7 h-7 rounded-full bg-emerald-500 text-white flex items-center justify-center shadow-lg">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <span className="text-[9px] bg-black/80 px-1.5 py-0.5 rounded text-white mt-0.5 font-semibold">
                    You (Suite 1400)
                  </span>
                </div>

                {/* Live Status Overlay Chip */}
                <div className="absolute bottom-2 left-2 right-2 bg-neutral-900/90 backdrop-blur-md border border-neutral-700/80 p-2 rounded-xl flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    <span className="font-bold text-white text-[11px]">
                      {stages[activeIndex].label}: {stages[activeIndex].desc}
                    </span>
                  </div>
                </div>
              </div>

              {/* Courier / Rider Info Card */}
              {order.rider && (
                <div className="bg-neutral-950/80 border border-neutral-800 rounded-2xl p-3.5 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <img
                      src={order.rider.avatar}
                      alt={order.rider.name}
                      className="w-12 h-12 rounded-xl object-cover border border-neutral-700"
                    />
                    <div>
                      <div className="flex items-center gap-1.5">
                        <span className="text-xs font-bold text-white">{order.rider.name}</span>
                        <div className="flex items-center text-[10px] text-amber-400 font-semibold bg-amber-400/10 px-1.5 py-0.2 rounded">
                          <Star className="w-3 h-3 fill-amber-400 mr-0.5" />
                          {order.rider.rating}
                        </div>
                      </div>
                      <p className="text-[11px] text-neutral-400 mt-0.5">{order.rider.vehiclePlate}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => showToast('Calling Rider', `Dialing ${order.rider?.phone}...`, 'info')}
                      className="w-9 h-9 rounded-xl bg-neutral-800 hover:bg-neutral-700 text-white flex items-center justify-center transition-colors"
                      title="Call Rider"
                    >
                      <Phone className="w-4 h-4 text-emerald-400" />
                    </button>
                    <button
                      onClick={() => showToast('Rider Chat', 'Opened direct chat message with Carlos.', 'info')}
                      className="w-9 h-9 rounded-xl bg-neutral-800 hover:bg-neutral-700 text-white flex items-center justify-center transition-colors"
                      title="Chat with Rider"
                    >
                      <MessageSquare className="w-4 h-4 text-blue-400" />
                    </button>
                  </div>
                </div>
              )}

              {/* 6-Stage Progress Stepper */}
              <div className="space-y-3 bg-neutral-950/60 border border-neutral-800/80 rounded-2xl p-4">
                <h3 className="text-xs font-bold text-white uppercase tracking-wider">
                  Live Dispatch Status
                </h3>
                <div className="space-y-3">
                  {stages.map((stage, idx) => {
                    const Icon = stage.icon;
                    const isDone = idx <= activeIndex;
                    const isCurrent = idx === activeIndex;

                    return (
                      <div key={stage.key} className="flex items-start gap-3 relative">
                        {idx < stages.length - 1 && (
                          <div
                            className={`absolute left-3.5 top-7 bottom-0 w-0.5 -mb-3 transition-colors ${
                              idx < activeIndex ? 'bg-blue-500' : 'bg-neutral-800'
                            }`}
                          />
                        )}
                        <div
                          className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 border text-xs transition-all ${
                            isCurrent
                              ? 'bg-blue-600 border-blue-400 text-white ring-4 ring-blue-500/20'
                              : isDone
                              ? 'bg-blue-950 border-blue-500 text-blue-400'
                              : 'bg-neutral-900 border-neutral-800 text-neutral-600'
                          }`}
                        >
                          <Icon className="w-3.5 h-3.5" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between">
                            <span className={`text-xs font-bold ${isDone ? 'text-white' : 'text-neutral-500'}`}>
                              {stage.label}
                            </span>
                            {isCurrent && (
                              <span className="text-[10px] bg-blue-500/20 text-blue-400 px-2 py-0.5 rounded font-semibold animate-pulse">
                                In Progress
                              </span>
                            )}
                          </div>
                          <p className="text-[11px] text-neutral-400 mt-0.5">{stage.desc}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Items Summary in Order */}
              <div className="bg-neutral-950/60 border border-neutral-800/80 rounded-2xl p-4 space-y-2 text-xs">
                <h3 className="font-bold text-white uppercase tracking-wider text-[11px]">
                  Order Items ({order.items.length})
                </h3>
                {order.items.map((item, i) => (
                  <div key={i} className="flex justify-between text-neutral-300 py-1 border-b border-neutral-800/50 last:border-0">
                    <div>
                      <span className="font-bold text-white mr-1.5">{item.quantity}x</span>
                      <span>{item.product.name}</span>
                    </div>
                    <span className="font-semibold text-white">${item.totalPrice.toFixed(2)}</span>
                  </div>
                ))}
                <div className="pt-2 flex justify-between font-extrabold text-sm text-white">
                  <span>Total Paid ({order.paymentMethod})</span>
                  <span className="text-blue-400">${order.total.toFixed(2)}</span>
                </div>
              </div>
            </div>

            {/* Footer Interactive Simulator & Rating Trigger */}
            <div className="p-4 bg-neutral-950 border-t border-neutral-800 shrink-0 flex items-center gap-2.5">
              {order.status !== 'delivered' ? (
                <button
                  onClick={handleAdvanceSimulation}
                  className="flex-1 bg-neutral-800 hover:bg-neutral-700 text-neutral-100 font-bold py-3 px-3 rounded-xl text-xs flex items-center justify-center gap-1.5 transition-colors"
                >
                  <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                  <span>Simulate Next Stage →</span>
                </button>
              ) : (
                <button
                  onClick={() => setIsRatingOpen(true)}
                  className="flex-1 bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-3 px-3 rounded-xl text-xs flex items-center justify-center gap-1.5 shadow-lg shadow-emerald-600/30 transition-colors"
                >
                  <Star className="w-4 h-4 fill-white" />
                  <span>Rate Order & Rider</span>
                </button>
              )}

              <button
                onClick={onClose}
                className="bg-neutral-900 hover:bg-neutral-800 border border-neutral-700 text-neutral-300 font-semibold py-3 px-4 rounded-xl text-xs transition-colors"
              >
                Close
              </button>
            </div>
          </motion.div>
        </div>
      </AnimatePresence>

      {/* Rating & Review Modal */}
      {isRatingOpen && (
        <RatingModal
          isOpen={isRatingOpen}
          onClose={() => {
            setIsRatingOpen(false);
            onClose();
          }}
          title="How was your meal from Artisan Burger Lab?"
          subtitle="Rate food quality, packaging, and rider Carlos Mendoza."
          entityName={order.storeName}
          entityAvatar={order.rider?.avatar}
          type="order"
          onSubmit={(rating, review, tip) => {
            showToast('Rating Submitted', `Thank you for rating ${rating} stars!`, 'success');
          }}
        />
      )}
    </>
  );
}
