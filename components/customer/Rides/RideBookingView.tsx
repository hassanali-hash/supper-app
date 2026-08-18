'use client';

import React, { useState } from 'react';
import { useAppState } from '@/lib/state-context';
import { VEHICLE_OPTIONS, POPULAR_DESTINATIONS } from '@/lib/mock-data';
import { VehicleOption } from '@/types';
import {
  MapPin,
  Navigation,
  Clock,
  Users,
  Shield,
  CreditCard,
  Wallet,
  Car,
  Search,
  Sparkles,
  ArrowRight,
  Plane,
  Building,
  CheckCircle2,
  Zap,
  Package
} from 'lucide-react';
import { MapCanvas } from '@/components/common/MapCanvas';
import { RideTrackingModal } from './RideTrackingModal';
import { ParcelDeliveryView } from './ParcelDeliveryView';

export function RideBookingView() {
  const { user, bookRide, activeRide, setActiveRide, showToast } = useAppState();

  const [mode, setMode] = useState<'ride' | 'parcel'>('ride');
  const [pickup, setPickup] = useState('500 Howard Street, SOMA (Headquarters)');
  const [dropoff, setDropoff] = useState('San Francisco International Airport (SFO)');
  const [selectedVehicle, setSelectedVehicle] = useState<VehicleOption>(VEHICLE_OPTIONS[0]);
  const [isMatching, setIsMatching] = useState(false);

  if (mode === 'parcel') {
    return (
      <div className="space-y-4 pb-20">
        <div className="flex bg-neutral-900 border border-neutral-800 p-1 rounded-xl">
          <button
            onClick={() => setMode('ride')}
            className="flex-1 py-2 text-xs font-bold rounded-lg text-neutral-400 hover:text-white transition-all flex items-center justify-center gap-1.5"
          >
            <Car className="w-3.5 h-3.5" />
            Ride Mobility
          </button>
          <button
            onClick={() => setMode('parcel')}
            className="flex-1 py-2 text-xs font-bold rounded-lg bg-blue-600 text-white shadow-md flex items-center justify-center gap-1.5"
          >
            <Package className="w-3.5 h-3.5" />
            Send Parcel
          </button>
        </div>
        <ParcelDeliveryView />
      </div>
    );
  }

  const handleConfirmRide = () => {
    setIsMatching(true);
    setTimeout(() => {
      setIsMatching(false);
      const newRide = bookRide(pickup, dropoff, selectedVehicle, selectedVehicle.price);
    }, 1800);
  };

  return (
    <div className="space-y-4 pb-24 text-neutral-100">
      {/* Mode Switcher: Ride vs Parcel */}
      <div className="flex bg-neutral-900 border border-neutral-800 p-1 rounded-xl">
        <button
          onClick={() => setMode('ride')}
          className="flex-1 py-2 text-xs font-bold rounded-lg bg-blue-600 text-white shadow-md flex items-center justify-center gap-1.5"
        >
          <Car className="w-3.5 h-3.5" />
          Ride Mobility
        </button>
        <button
          onClick={() => setMode('parcel')}
          className="flex-1 py-2 text-xs font-bold rounded-lg text-neutral-400 hover:text-white transition-all flex items-center justify-center gap-1.5"
        >
          <Package className="w-3.5 h-3.5" />
          Send Parcel
        </button>
      </div>

      {/* Interactive Map Visualizer */}
      <MapCanvas
        originName={pickup}
        destinationName={dropoff}
        etaMinutes={parseInt(selectedVehicle.eta)}
        statusText={`5 nearby ${selectedVehicle.name} drivers available`}
        className="h-60 sm:h-72"
        showDrivers={true}
      />

      {/* Location Input Form */}
      <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-4 space-y-3 shadow-md">
        {/* Pickup */}
        <div className="flex items-center gap-3 bg-neutral-950/80 border border-neutral-800 rounded-xl px-3.5 py-2.5">
          <div className="w-3.5 h-3.5 rounded-full bg-blue-500 ring-4 ring-blue-500/20 shrink-0" />
          <div className="flex-1 min-w-0">
            <span className="text-[10px] text-neutral-400 font-bold uppercase tracking-wider block">Pickup Location</span>
            <input
              type="text"
              value={pickup}
              onChange={(e) => setPickup(e.target.value)}
              placeholder="Current location / pickup address"
              className="w-full bg-transparent text-xs font-semibold text-white focus:outline-none placeholder-neutral-500"
            />
          </div>
          <Navigation className="w-4 h-4 text-blue-400 shrink-0 cursor-pointer" />
        </div>

        {/* Dropoff */}
        <div className="flex items-center gap-3 bg-neutral-950/80 border border-neutral-800 rounded-xl px-3.5 py-2.5">
          <div className="w-3.5 h-3.5 rounded-full bg-emerald-500 ring-4 ring-emerald-500/20 shrink-0" />
          <div className="flex-1 min-w-0">
            <span className="text-[10px] text-neutral-400 font-bold uppercase tracking-wider block">Where to? (Destination)</span>
            <input
              type="text"
              value={dropoff}
              onChange={(e) => setDropoff(e.target.value)}
              placeholder="Enter destination, airport, or hotel..."
              className="w-full bg-transparent text-xs font-semibold text-white focus:outline-none placeholder-neutral-500"
            />
          </div>
          <Search className="w-4 h-4 text-neutral-400 shrink-0" />
        </div>

        {/* Popular Destinations Quick Chips */}
        <div className="pt-1">
          <div className="text-[11px] font-bold text-neutral-400 uppercase tracking-wider mb-2">
            Popular Spots & Recent
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {POPULAR_DESTINATIONS.slice(0, 4).map((dest) => (
              <div
                key={dest.name}
                onClick={() => setDropoff(dest.name)}
                className="cursor-pointer bg-neutral-950/50 hover:bg-neutral-800/80 border border-neutral-800/80 rounded-xl p-2.5 flex items-center gap-2.5 transition-all text-xs"
              >
                <div className="w-7 h-7 rounded-lg bg-neutral-800 text-neutral-300 flex items-center justify-center shrink-0">
                  {dest.icon === 'plane' && <Plane className="w-3.5 h-3.5 text-blue-400" />}
                  {dest.icon === 'building' && <Building className="w-3.5 h-3.5 text-amber-400" />}
                  {dest.icon === 'map-pin' && <MapPin className="w-3.5 h-3.5 text-emerald-400" />}
                  {dest.icon === 'navigation' && <Navigation className="w-3.5 h-3.5 text-purple-400" />}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-bold text-white truncate text-[11px]">{dest.name}</div>
                  <div className="text-[10px] text-neutral-400 truncate">{dest.distance} away</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Vehicle Class Selection */}
      <div className="space-y-2.5">
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-bold text-white uppercase tracking-wider">
            Available Vehicle Fleet
          </h3>
          <span className="text-[10px] text-emerald-400 font-semibold flex items-center gap-1">
            <Zap className="w-3 h-3" /> Surge: Standard Rates
          </span>
        </div>

        <div className="space-y-2">
          {VEHICLE_OPTIONS.map((veh) => {
            const isSelected = selectedVehicle.id === veh.id;
            return (
              <div
                key={veh.id}
                onClick={() => setSelectedVehicle(veh)}
                className={`cursor-pointer p-3.5 rounded-2xl border transition-all flex items-center justify-between ${
                  isSelected
                    ? 'bg-blue-600/10 border-blue-500 shadow-md shadow-blue-500/10'
                    : 'bg-neutral-900 border-neutral-800 hover:border-neutral-700'
                }`}
              >
                <div className="flex items-center gap-3.5">
                  <img
                    src={veh.image}
                    alt={veh.name}
                    className="w-14 h-11 object-cover rounded-lg border border-neutral-700 shrink-0"
                  />
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-white">{veh.name}</span>
                      <span className="text-[10px] text-neutral-400 flex items-center gap-0.5 font-semibold bg-neutral-800 px-1.5 py-0.2 rounded">
                        <Users className="w-3 h-3" /> {veh.capacity}
                      </span>
                    </div>
                    <p className="text-[11px] text-neutral-400 mt-0.5 line-clamp-1">{veh.description}</p>
                    <span className="text-[10px] text-blue-400 font-semibold">{veh.eta}</span>
                  </div>
                </div>

                <div className="text-right shrink-0 pl-2">
                  <div className="text-sm font-black text-white">${veh.price.toFixed(2)}</div>
                  <span className="text-[10px] text-neutral-400">est. fare</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Payment Selection & Confirm Button */}
      <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-4 space-y-3">
        <div className="flex items-center justify-between text-xs">
          <div className="flex items-center gap-2 text-neutral-300 font-medium">
            <Wallet className="w-4 h-4 text-emerald-400" />
            <span>Paying with 6Cash Unified Wallet</span>
          </div>
          <span className="text-white font-bold">${user.walletBalance.toFixed(2)} available</span>
        </div>

        <button
          onClick={handleConfirmRide}
          disabled={isMatching}
          className="w-full bg-blue-600 hover:bg-blue-500 disabled:bg-blue-800 text-white font-bold py-3.5 px-4 rounded-xl text-xs flex items-center justify-center gap-2 shadow-xl shadow-blue-600/30 transition-all"
        >
          {isMatching ? (
            <>
              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              <span>Matching with nearest top-rated driver...</span>
            </>
          ) : (
            <>
              <Car className="w-4 h-4" />
              <span>Request {selectedVehicle.name} (${selectedVehicle.price.toFixed(2)})</span>
            </>
          )}
        </button>
      </div>

      {/* Active Ride Tracking Modal */}
      {activeRide && (
        <RideTrackingModal
          ride={activeRide}
          onClose={() => setActiveRide(null)}
        />
      )}
    </div>
  );
}
