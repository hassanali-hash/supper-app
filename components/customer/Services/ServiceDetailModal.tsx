'use client';

import React, { useState } from 'react';
import { useAppState } from '@/lib/state-context';
import { ServiceProvider } from '@/types';
import {
  X,
  Star,
  ShieldCheck,
  Award,
  CheckCircle2,
  Clock,
  Calendar,
  MessageSquare,
  ChevronRight,
  Sparkles,
  ArrowRight
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { ServiceBookingModal } from './ServiceBookingModal';

interface ServiceDetailModalProps {
  provider: ServiceProvider;
  onClose: () => void;
}

export function ServiceDetailModal({ provider, onClose }: ServiceDetailModalProps) {
  const [selectedService, setSelectedService] = useState(provider.servicesOffered[0]);
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  return (
    <>
      <AnimatePresence>
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm overflow-y-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="w-full max-w-lg bg-neutral-900 border border-neutral-800 rounded-3xl shadow-2xl overflow-hidden text-neutral-100 max-h-[92vh] flex flex-col"
          >
            {/* Header */}
            <div className="p-4 border-b border-neutral-800 flex items-center justify-between bg-neutral-950/90 shrink-0">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-emerald-400" />
                <h2 className="text-sm font-bold text-white">Verified Service Professional</h2>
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
              {/* Profile Card */}
              <div className="flex items-start gap-4">
                <img
                  src={provider.avatar}
                  alt={provider.name}
                  className="w-16 h-16 rounded-2xl object-cover border-2 border-neutral-700 shadow-lg shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <h3 className="text-base font-bold text-white">{provider.name}</h3>
                  <p className="text-xs text-neutral-400">{provider.companyName}</p>

                  <div className="flex items-center gap-3 text-xs text-neutral-300 mt-2">
                    <div className="flex items-center text-amber-400 font-bold">
                      <Star className="w-3.5 h-3.5 fill-amber-400 mr-1" />
                      {provider.rating} ({provider.reviewCount})
                    </div>
                    <span>•</span>
                    <span className="font-semibold text-neutral-300">{provider.experienceYears} Years Exp</span>
                  </div>
                </div>
              </div>

              {/* Badges */}
              <div className="bg-neutral-950/60 border border-neutral-800 rounded-2xl p-3.5 space-y-2">
                <h4 className="text-[11px] font-bold text-neutral-400 uppercase tracking-wider">
                  Verified Trust & Qualifications
                </h4>
                <div className="grid grid-cols-2 gap-2">
                  {provider.badges.map((b) => (
                    <div key={b} className="flex items-center gap-1.5 text-xs text-emerald-300 font-medium">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                      <span className="truncate">{b}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bio description */}
              <div>
                <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-1.5">
                  About the Specialist
                </h4>
                <p className="text-xs text-neutral-300 leading-relaxed bg-neutral-950/40 p-3 rounded-xl border border-neutral-800/60">
                  {provider.bio}
                </p>
              </div>

              {/* Service Offerings */}
              <div className="space-y-2.5">
                <h4 className="text-xs font-bold text-white uppercase tracking-wider">
                  Select Service Package
                </h4>
                <div className="space-y-2">
                  {provider.servicesOffered.map((srv) => {
                    const isSelected = selectedService.id === srv.id;
                    return (
                      <div
                        key={srv.id}
                        onClick={() => setSelectedService(srv)}
                        className={`cursor-pointer p-3.5 rounded-2xl border transition-all ${
                          isSelected
                            ? 'bg-blue-600/10 border-blue-500 shadow-sm'
                            : 'bg-neutral-950/60 border-neutral-800 hover:border-neutral-700'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                              isSelected ? 'border-blue-500 bg-blue-500 text-white' : 'border-neutral-600'
                            }`}>
                              {isSelected && <CheckCircle2 className="w-3 h-3 stroke-[3]" />}
                            </div>
                            <span className="text-xs font-bold text-white">{srv.title}</span>
                          </div>
                          <span className="text-xs font-black text-white shrink-0">${srv.price.toFixed(2)}</span>
                        </div>
                        <p className="text-[11px] text-neutral-400 mt-1 pl-6 leading-relaxed">
                          {srv.description}
                        </p>
                        <div className="pl-6 mt-2 flex items-center gap-2 text-[10px] text-blue-400 font-semibold">
                          <Clock className="w-3 h-3" />
                          <span>Estimated duration: {srv.duration}</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Customer Reviews */}
              <div className="space-y-2.5 pt-2 border-t border-neutral-800">
                <h4 className="text-xs font-bold text-white uppercase tracking-wider flex items-center justify-between">
                  <span>Customer Reviews</span>
                  <span className="text-[10px] text-amber-400 font-semibold">100% Verified Bookings</span>
                </h4>
                <div className="space-y-2">
                  {provider.reviews.map((rev, i) => (
                    <div key={i} className="bg-neutral-950/40 border border-neutral-800/80 rounded-xl p-3 text-xs space-y-1">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-white">{rev.userName}</span>
                        <div className="flex items-center text-amber-400 text-[10px]">
                          {[...Array(rev.rating)].map((_, idx) => (
                            <Star key={idx} className="w-3 h-3 fill-amber-400" />
                          ))}
                        </div>
                      </div>
                      <p className="text-neutral-400 text-[11px] leading-relaxed">&ldquo;{rev.comment}&rdquo;</p>
                      <span className="text-[9px] text-neutral-500 block">{rev.date}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Footer Action */}
            <div className="p-4 bg-neutral-950 border-t border-neutral-800 shrink-0">
              <button
                onClick={() => setIsBookingOpen(true)}
                className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-3.5 px-4 rounded-xl text-xs flex items-center justify-between shadow-lg shadow-blue-600/30 transition-all"
              >
                <span>Book {selectedService.title}</span>
                <div className="flex items-center gap-1 font-black">
                  <span>${selectedService.price.toFixed(2)}</span>
                  <ArrowRight className="w-4 h-4" />
                </div>
              </button>
            </div>
          </motion.div>
        </div>
      </AnimatePresence>

      {/* Booking Calendar & Slot Modal */}
      {isBookingOpen && (
        <ServiceBookingModal
          provider={provider}
          service={selectedService}
          onClose={() => setIsBookingOpen(false)}
        />
      )}
    </>
  );
}
