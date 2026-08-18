'use client';

import React, { useState } from 'react';
import { useAppState } from '@/lib/state-context';
import { ServiceProvider, ServiceOffering, Address } from '@/types';
import {
  X,
  Calendar,
  Clock,
  MapPin,
  Wallet,
  ShieldCheck,
  CheckCircle2,
  Lock,
  Sparkles
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { ServiceTrackingModal } from './ServiceTrackingModal';

interface ServiceBookingModalProps {
  provider: ServiceProvider;
  service: ServiceOffering;
  onClose: () => void;
}

export function ServiceBookingModal({ provider, service, onClose }: ServiceBookingModalProps) {
  const { user, bookService } = useAppState();

  const [selectedDate, setSelectedDate] = useState('Tomorrow, Mar 21');
  const [selectedTime, setSelectedTime] = useState('02:00 PM');
  const [selectedAddress, setSelectedAddress] = useState<Address>(user.savedAddresses[0]);
  const [specialNotes, setSpecialNotes] = useState('Master bathroom shower valve is leaking and low pressure in main line.');
  const [isProcessing, setIsProcessing] = useState(false);

  const dates = [
    { label: 'Today', date: 'Today, Mar 20' },
    { label: 'Tomorrow', date: 'Tomorrow, Mar 21' },
    { label: 'Friday', date: 'Friday, Mar 22' },
    { label: 'Saturday', date: 'Saturday, Mar 23' },
  ];

  const timeSlots = [
    '09:00 AM',
    '11:30 AM',
    '02:00 PM',
    '04:30 PM',
    '06:00 PM'
  ];

  const handleConfirm = () => {
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      bookService(provider, service.title, selectedDate, selectedTime, selectedAddress, service.price, specialNotes);
      onClose();
    }, 1200);
  };

  return (
    <>
      <AnimatePresence>
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm overflow-y-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="w-full max-w-lg bg-neutral-900 border border-neutral-800 rounded-3xl shadow-2xl overflow-hidden text-neutral-100 max-h-[92vh] flex flex-col"
          >
            {/* Header */}
            <div className="p-4 border-b border-neutral-800 flex items-center justify-between bg-neutral-950/90 shrink-0">
              <div className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-blue-400" />
                <div>
                  <h2 className="text-sm font-bold text-white">Schedule Appointment</h2>
                  <p className="text-[10px] text-neutral-400">{provider.name} • {service.title}</p>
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
              {/* Service Summary Header Card */}
              <div className="bg-neutral-950/80 border border-neutral-800 rounded-2xl p-3.5 flex items-center justify-between">
                <div>
                  <h4 className="text-xs font-bold text-white">{service.title}</h4>
                  <p className="text-[11px] text-neutral-400 mt-0.5">Estimated Time: {service.duration}</p>
                </div>
                <div className="text-right">
                  <div className="text-sm font-extrabold text-blue-400">${service.price.toFixed(2)}</div>
                  <span className="text-[9px] text-neutral-500">Fixed Rate</span>
                </div>
              </div>

              {/* Date Selection */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-white uppercase tracking-wider block">
                  Select Date
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {dates.map((d) => (
                    <button
                      key={d.date}
                      type="button"
                      onClick={() => setSelectedDate(d.date)}
                      className={`p-2.5 rounded-xl border text-center transition-all ${
                        selectedDate === d.date
                          ? 'bg-blue-600 border-blue-500 text-white font-bold shadow-sm'
                          : 'bg-neutral-950 border-neutral-800 text-neutral-300 hover:border-neutral-700'
                      }`}
                    >
                      <span className="text-[10px] text-neutral-400 block font-semibold">{d.label}</span>
                      <span className="text-xs">{d.date.split(',')[1]}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Time Slot Selection */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-white uppercase tracking-wider block">
                  Preferred Time Slot
                </label>
                <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
                  {timeSlots.map((time) => (
                    <button
                      key={time}
                      type="button"
                      onClick={() => setSelectedTime(time)}
                      className={`py-2 text-xs font-bold rounded-xl border text-center transition-all ${
                        selectedTime === time
                          ? 'bg-blue-600 border-blue-500 text-white shadow-sm'
                          : 'bg-neutral-950 border-neutral-800 text-neutral-400 hover:text-white'
                      }`}
                    >
                      {time}
                    </button>
                  ))}
                </div>
              </div>

              {/* Service Address Selection */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-white uppercase tracking-wider block">
                  Service Location
                </label>
                <div className="space-y-2">
                  {user.savedAddresses.map((addr) => {
                    const isSelected = selectedAddress.id === addr.id;
                    return (
                      <div
                        key={addr.id}
                        onClick={() => setSelectedAddress(addr)}
                        className={`cursor-pointer p-3 rounded-xl border text-xs transition-all ${
                          isSelected
                            ? 'bg-blue-600/10 border-blue-500 text-white'
                            : 'bg-neutral-950/60 border-neutral-800 text-neutral-300'
                        }`}
                      >
                        <div className="flex items-center justify-between font-bold">
                          <span>{addr.title} ({addr.tag})</span>
                          {isSelected && <CheckCircle2 className="w-3.5 h-3.5 text-blue-400" />}
                        </div>
                        <p className="text-neutral-400 text-[11px] mt-0.5">
                          {addr.addressLine}, {addr.city}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Special Instructions */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-white uppercase tracking-wider block">
                  Scope Notes & Symptoms
                </label>
                <textarea
                  value={specialNotes}
                  onChange={(e) => setSpecialNotes(e.target.value)}
                  rows={2}
                  className="w-full bg-neutral-950 border border-neutral-800 rounded-xl p-3 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-blue-500"
                />
              </div>

              {/* Payment Glance */}
              <div className="bg-neutral-950/80 border border-neutral-800 rounded-xl p-3 flex items-center justify-between text-xs">
                <div className="flex items-center gap-2 text-neutral-300">
                  <Wallet className="w-4 h-4 text-emerald-400" />
                  <span>Paying with 6Cash Unified Wallet</span>
                </div>
                <span className="text-white font-bold">${user.walletBalance.toFixed(2)} available</span>
              </div>
            </div>

            {/* Confirm CTA */}
            <div className="p-4 bg-neutral-950 border-t border-neutral-800 shrink-0">
              <button
                onClick={handleConfirm}
                disabled={isProcessing}
                className="w-full bg-blue-600 hover:bg-blue-500 disabled:bg-blue-800 text-white font-bold py-3.5 px-4 rounded-xl text-xs flex items-center justify-center gap-2 shadow-lg shadow-blue-600/30 transition-all"
              >
                {isProcessing ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    <span>Reserving Time Slot with Provider...</span>
                  </>
                ) : (
                  <>
                    <Lock className="w-4 h-4" />
                    <span>Confirm & Book Appointment (${service.price.toFixed(2)})</span>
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
