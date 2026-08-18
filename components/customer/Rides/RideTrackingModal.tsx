'use client';

import React, { useState } from 'react';
import { useAppState } from '@/lib/state-context';
import { RideRecord } from '@/types';
import {
  X,
  Phone,
  MessageSquare,
  Share2,
  ShieldAlert,
  Car,
  Star,
  Clock,
  MapPin,
  CheckCircle2,
  Sparkles,
  Navigation,
  ThumbsUp
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { MapCanvas } from '@/components/common/MapCanvas';
import { RatingModal } from '@/components/common/RatingModal';

interface RideTrackingModalProps {
  ride: RideRecord | null;
  onClose: () => void;
}

export function RideTrackingModal({ ride, onClose }: RideTrackingModalProps) {
  const { completeRide, cancelRide, showToast } = useAppState();

  const [tripProgressStage, setTripProgressStage] = useState<'matched' | 'driver_arrived' | 'in_progress' | 'completed'>(
    ride?.status === 'completed' ? 'completed' : 'matched'
  );
  const [isRatingOpen, setIsRatingOpen] = useState(false);
  const [safetyAlertTriggered, setSafetyAlertTriggered] = useState(false);

  if (!ride) return null;

  const driver = ride.driver || {
    name: 'Michael Hastings',
    phone: '+1 (415) 702-8812',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
    carModel: 'Tesla Model Y Dual Motor',
    carColor: 'Midnight Silver Metallic',
    carPlate: '8XYZ90',
    rating: 4.98,
    totalTrips: 3420,
    etaMinutes: 3,
    currentCoords: [37.7897, -122.3972]
  };

  const handleAdvanceRideSimulation = () => {
    if (tripProgressStage === 'matched') {
      setTripProgressStage('driver_arrived');
      showToast('Driver Arrived', 'Michael has arrived at 500 Howard St in his Tesla Model Y.', 'info');
    } else if (tripProgressStage === 'driver_arrived') {
      setTripProgressStage('in_progress');
      showToast('Trip Started', 'Heading towards San Francisco International Airport (SFO).', 'info');
    } else if (tripProgressStage === 'in_progress') {
      setTripProgressStage('completed');
      completeRide(ride.id);
      showToast('Arrived at Destination', 'You have safely reached SFO Airport.', 'success');
    }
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
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-blue-600/20 text-blue-400 flex items-center justify-center">
                  <Car className="w-4 h-4" />
                </div>
                <div>
                  <h2 className="text-sm font-bold text-white flex items-center gap-2">
                    {ride.vehicle.name}
                    <span className="text-[10px] bg-neutral-800 text-neutral-400 px-1.5 py-0.2 rounded font-mono">
                      #{ride.id}
                    </span>
                  </h2>
                  <p className="text-[11px] text-blue-400 font-semibold">
                    {tripProgressStage === 'matched' && 'Driver is en route to pickup'}
                    {tripProgressStage === 'driver_arrived' && 'Driver is waiting outside!'}
                    {tripProgressStage === 'in_progress' && 'Trip in progress • On schedule'}
                    {tripProgressStage === 'completed' && 'Trip completed safely'}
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
              {/* Map Canvas */}
              <MapCanvas
                originName={ride.pickupLocation}
                destinationName={ride.dropoffLocation}
                driverName={driver.name}
                driverPlate={driver.carPlate}
                etaMinutes={tripProgressStage === 'matched' ? 3 : tripProgressStage === 'in_progress' ? 14 : 0}
                statusText={
                  tripProgressStage === 'matched'
                    ? 'Michael is 3 mins away'
                    : tripProgressStage === 'in_progress'
                    ? 'En route on US-101 S'
                    : 'Arrived at Dropoff'
                }
                className="h-56"
              />

              {/* Driver & Vehicle Information Card */}
              <div className="bg-neutral-950/80 border border-neutral-800 rounded-2xl p-4 space-y-3">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <img
                      src={driver.avatar}
                      alt={driver.name}
                      className="w-14 h-14 rounded-2xl object-cover border-2 border-neutral-700 shadow-md"
                    />
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="text-sm font-bold text-white">{driver.name}</h3>
                        <div className="flex items-center text-[11px] text-amber-400 font-bold bg-amber-400/10 px-1.5 py-0.5 rounded">
                          <Star className="w-3 h-3 fill-amber-400 mr-0.5" />
                          {driver.rating}
                        </div>
                      </div>
                      <p className="text-xs text-neutral-300 font-semibold mt-0.5">
                        {driver.carModel} • <span className="text-blue-400 font-mono font-bold">{driver.carPlate}</span>
                      </p>
                      <p className="text-[10px] text-neutral-500 mt-0.5">
                        {driver.carColor} • {driver.totalTrips.toLocaleString()} trips
                      </p>
                    </div>
                  </div>

                  <div className="text-right">
                    <div className="text-sm font-extrabold text-white">${ride.fare.toFixed(2)}</div>
                    <span className="text-[10px] text-emerald-400 font-semibold bg-emerald-500/10 px-1.5 py-0.5 rounded border border-emerald-500/20">
                      Paid via Wallet
                    </span>
                  </div>
                </div>

                {/* Driver Action Bar */}
                <div className="grid grid-cols-4 gap-2 pt-2 border-t border-neutral-800/80">
                  <button
                    onClick={() => showToast('Calling Driver', `Dialing ${driver.phone}...`, 'info')}
                    className="p-2.5 rounded-xl bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 text-neutral-200 flex flex-col items-center gap-1 text-[10px] font-semibold transition-colors"
                  >
                    <Phone className="w-4 h-4 text-emerald-400" />
                    <span>Call</span>
                  </button>

                  <button
                    onClick={() => showToast('Chat Message', 'Opened direct message window with driver.', 'info')}
                    className="p-2.5 rounded-xl bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 text-neutral-200 flex flex-col items-center gap-1 text-[10px] font-semibold transition-colors"
                  >
                    <MessageSquare className="w-4 h-4 text-blue-400" />
                    <span>Chat</span>
                  </button>

                  <button
                    onClick={() => showToast('Trip Shared', 'Live tracking link copied to clipboard.', 'success')}
                    className="p-2.5 rounded-xl bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 text-neutral-200 flex flex-col items-center gap-1 text-[10px] font-semibold transition-colors"
                  >
                    <Share2 className="w-4 h-4 text-purple-400" />
                    <span>Share ETA</span>
                  </button>

                  <button
                    onClick={() => {
                      setSafetyAlertTriggered(true);
                      showToast('Safety Toolkit', 'Emergency SOS and 24/7 security dispatch active.', 'warning');
                    }}
                    className="p-2.5 rounded-xl bg-rose-950/30 hover:bg-rose-950/60 border border-rose-800/50 text-rose-300 flex flex-col items-center gap-1 text-[10px] font-semibold transition-colors"
                  >
                    <ShieldAlert className="w-4 h-4 text-rose-400" />
                    <span>Safety</span>
                  </button>
                </div>
              </div>

              {/* Trip Route Details */}
              <div className="bg-neutral-950/60 border border-neutral-800 rounded-2xl p-4 space-y-3 text-xs">
                <div className="flex items-start gap-3">
                  <div className="w-3 h-3 rounded-full bg-blue-500 mt-1 shrink-0" />
                  <div className="flex-1 min-w-0">
                    <span className="text-[10px] text-neutral-400 font-bold uppercase">Pickup</span>
                    <p className="text-white font-medium truncate">{ride.pickupLocation}</p>
                  </div>
                </div>

                <div className="border-l border-dashed border-neutral-700 ml-1.5 h-3" />

                <div className="flex items-start gap-3">
                  <div className="w-3 h-3 rounded-full bg-emerald-500 mt-1 shrink-0" />
                  <div className="flex-1 min-w-0">
                    <span className="text-[10px] text-neutral-400 font-bold uppercase">Destination</span>
                    <p className="text-white font-medium truncate">{ride.dropoffLocation}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Footer Actions */}
            <div className="p-4 bg-neutral-950 border-t border-neutral-800 shrink-0 flex items-center gap-2.5">
              {tripProgressStage !== 'completed' ? (
                <>
                  <button
                    onClick={handleAdvanceRideSimulation}
                    className="flex-1 bg-blue-600 hover:bg-blue-500 text-white font-bold py-3 px-3 rounded-xl text-xs flex items-center justify-center gap-1.5 shadow-lg shadow-blue-600/30 transition-all"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                    <span>
                      {tripProgressStage === 'matched' && 'Simulate Driver Arrived →'}
                      {tripProgressStage === 'driver_arrived' && 'Simulate Start Trip →'}
                      {tripProgressStage === 'in_progress' && 'Simulate Reach Destination →'}
                    </span>
                  </button>

                  <button
                    onClick={() => {
                      cancelRide(ride.id);
                      onClose();
                    }}
                    className="bg-neutral-900 hover:bg-neutral-800 border border-neutral-700 text-rose-400 font-semibold py-3 px-3.5 rounded-xl text-xs transition-colors"
                  >
                    Cancel Ride
                  </button>
                </>
              ) : (
                <>
                  <button
                    onClick={() => setIsRatingOpen(true)}
                    className="flex-1 bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-3 px-4 rounded-xl text-xs flex items-center justify-center gap-2 shadow-lg shadow-emerald-600/30 transition-colors"
                  >
                    <ThumbsUp className="w-4 h-4" />
                    <span>Rate Driver & Tip</span>
                  </button>
                  <button
                    onClick={onClose}
                    className="bg-neutral-900 hover:bg-neutral-800 border border-neutral-700 text-neutral-300 font-semibold py-3 px-4 rounded-xl text-xs transition-colors"
                  >
                    Close
                  </button>
                </>
              )}
            </div>
          </motion.div>
        </div>
      </AnimatePresence>

      {/* Driver Rating Modal */}
      {isRatingOpen && (
        <RatingModal
          isOpen={isRatingOpen}
          onClose={() => {
            setIsRatingOpen(false);
            onClose();
          }}
          title="Rate your ride with Michael"
          subtitle="How was your Tesla Model Y ride experience?"
          entityName={driver.name}
          entityAvatar={driver.avatar}
          type="ride"
          onSubmit={(rating, review, tip) => {
            completeRide(ride.id, tip, rating, review);
            showToast('Rating Submitted', `Rated ${rating} stars! Tip of $${tip?.toFixed(2)} sent.`, 'success');
          }}
        />
      )}
    </>
  );
}
