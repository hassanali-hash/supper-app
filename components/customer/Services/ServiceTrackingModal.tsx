'use client';

import React, { useState } from 'react';
import { useAppState } from '@/lib/state-context';
import { ServiceBookingRecord, ServiceBookingStatus } from '@/types';
import {
  X,
  Wrench,
  Phone,
  MessageSquare,
  Star,
  CheckCircle2,
  Clock,
  Sparkles,
  ShieldCheck,
  Calendar,
  ThumbsUp
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { RatingModal } from '@/components/common/RatingModal';

interface ServiceTrackingModalProps {
  booking: ServiceBookingRecord | null;
  onClose: () => void;
}

export function ServiceTrackingModal({ booking, onClose }: ServiceTrackingModalProps) {
  const { updateServiceBookingStatus, showToast } = useAppState();
  const [isRatingOpen, setIsRatingOpen] = useState(false);

  if (!booking) return null;

  const stages: { key: ServiceBookingStatus; label: string; desc: string; icon: React.ElementType }[] = [
    { key: 'requested', label: 'Requested', desc: 'Booking sent to provider', icon: Clock },
    { key: 'accepted', label: 'Confirmed', desc: 'Master specialist confirmed appointment', icon: CheckCircle2 },
    { key: 'provider_en_route', label: 'En Route', desc: 'Technician driving to location with tools', icon: Wrench },
    { key: 'in_progress', label: 'Work in Progress', desc: 'Service repair being performed', icon: Wrench },
    { key: 'completed', label: 'Service Completed', desc: 'Signed off and verified', icon: ShieldCheck },
  ];

  const currentStageIndex = stages.findIndex((s) => s.key === booking.status);
  const activeIndex = currentStageIndex === -1 ? 2 : currentStageIndex;

  const handleAdvanceSimulation = () => {
    const nextIndex = Math.min(stages.length - 1, activeIndex + 1);
    const nextStatus = stages[nextIndex].key;
    updateServiceBookingStatus(booking.id, nextStatus);
    showToast('Service Status Advanced', `Status is now: ${stages[nextIndex].label}`, 'info');
  };

  return (
    <>
      <AnimatePresence>
        <div className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm overflow-y-auto">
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
                  src={booking.provider.avatar}
                  alt={booking.provider.name}
                  className="w-9 h-9 rounded-xl object-cover border border-neutral-700"
                />
                <div>
                  <h2 className="text-sm font-bold text-white flex items-center gap-2">
                    {booking.provider.name}
                    <span className="text-[10px] font-mono bg-neutral-800 text-neutral-400 px-1.5 py-0.2 rounded">
                      #{booking.id}
                    </span>
                  </h2>
                  <p className="text-[11px] text-blue-400 font-semibold">
                    {booking.scheduledDate} at {booking.scheduledTimeSlot}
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
            <div className="p-5 overflow-y-auto flex-1 space-y-4">
              {/* Provider Info Card */}
              <div className="bg-neutral-950/80 border border-neutral-800 rounded-2xl p-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <img
                    src={booking.provider.avatar}
                    alt={booking.provider.name}
                    className="w-12 h-12 rounded-xl object-cover border border-neutral-700"
                  />
                  <div>
                    <div className="flex items-center gap-1.5">
                      <h3 className="text-xs font-bold text-white">{booking.provider.name}</h3>
                      <span className="bg-emerald-500/20 text-emerald-400 text-[9px] font-bold px-1.5 py-0.2 rounded">
                        EPA Certified
                      </span>
                    </div>
                    <p className="text-[11px] text-neutral-400 mt-0.5">{booking.serviceTitle}</p>
                    <div className="text-[10px] text-neutral-500 mt-0.5">
                      Fixed rate: <span className="text-white font-bold">${booking.totalPrice.toFixed(2)}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => showToast('Calling Specialist', 'Connecting secure VoIP call to master technician...', 'info')}
                    className="w-9 h-9 rounded-xl bg-neutral-800 hover:bg-neutral-700 text-white flex items-center justify-center transition-colors"
                    title="Call Technician"
                  >
                    <Phone className="w-4 h-4 text-emerald-400" />
                  </button>
                  <button
                    onClick={() => showToast('Chat Message', 'Opened encrypted message window with specialist.', 'info')}
                    className="w-9 h-9 rounded-xl bg-neutral-800 hover:bg-neutral-700 text-white flex items-center justify-center transition-colors"
                    title="Chat"
                  >
                    <MessageSquare className="w-4 h-4 text-blue-400" />
                  </button>
                </div>
              </div>

              {/* Progress Stepper */}
              <div className="space-y-3 bg-neutral-950/60 border border-neutral-800/80 rounded-2xl p-4">
                <h3 className="text-xs font-bold text-white uppercase tracking-wider">
                  Service Appointment Status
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

              {/* Service Location Details */}
              <div className="bg-neutral-950/60 border border-neutral-800 rounded-2xl p-4 text-xs space-y-1.5">
                <span className="text-[10px] font-bold text-neutral-400 uppercase">Service Location</span>
                <p className="font-medium text-white">{booking.address.title} ({booking.address.addressLine}, {booking.address.city})</p>
                {booking.specialInstructions && (
                  <p className="text-neutral-400 text-[11px] italic mt-1">&ldquo;{booking.specialInstructions}&rdquo;</p>
                )}
              </div>
            </div>

            {/* Footer Actions */}
            <div className="p-4 bg-neutral-950 border-t border-neutral-800 shrink-0 flex items-center gap-2.5">
              {booking.status !== 'completed' ? (
                <button
                  onClick={handleAdvanceSimulation}
                  className="flex-1 bg-blue-600 hover:bg-blue-500 text-white font-bold py-3 px-3 rounded-xl text-xs flex items-center justify-center gap-1.5 shadow-lg shadow-blue-600/30 transition-all"
                >
                  <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                  <span>Simulate Next Stage →</span>
                </button>
              ) : (
                <button
                  onClick={() => setIsRatingOpen(true)}
                  className="flex-1 bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-3 px-3 rounded-xl text-xs flex items-center justify-center gap-2 shadow-lg shadow-emerald-600/30 transition-colors"
                >
                  <ThumbsUp className="w-4 h-4" />
                  <span>Rate Technician</span>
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

      {/* Service Rating Modal */}
      {isRatingOpen && (
        <RatingModal
          isOpen={isRatingOpen}
          onClose={() => {
            setIsRatingOpen(false);
            onClose();
          }}
          title={`Rate ${booking.provider.name}`}
          subtitle="How was the service quality, cleanliness, and expertise?"
          entityName={booking.provider.name}
          entityAvatar={booking.provider.avatar}
          type="service"
          onSubmit={(rating, review) => {
            showToast('Rating Submitted', `Thank you for rating ${rating} stars!`, 'success');
          }}
        />
      )}
    </>
  );
}
