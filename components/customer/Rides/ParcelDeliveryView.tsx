'use client';

import React, { useState } from 'react';
import { useAppState } from '@/lib/state-context';
import {
  Package,
  MapPin,
  User,
  Phone,
  FileText,
  ShieldCheck,
  Clock,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  Box,
  Truck
} from 'lucide-react';

export function ParcelDeliveryView() {
  const { user, sendParcel, activeParcel, setActiveParcel, showToast } = useAppState();

  const [senderName, setSenderName] = useState(user.name);
  const [senderPhone, setSenderPhone] = useState(user.phone);
  const [pickupAddress, setPickupAddress] = useState('500 Howard Street, Suite 1400');

  const [recipientName, setRecipientName] = useState('Victoria Sterling');
  const [recipientPhone, setRecipientPhone] = useState('+1 (415) 993-4410');
  const [deliveryAddress, setDeliveryAddress] = useState('100 Bush St, 28th Floor, Financial District');

  const [parcelType, setParcelType] = useState<'document' | 'parcel' | 'fragile' | 'perishable' | 'electronics'>('document');
  const [weightCategory, setWeightCategory] = useState<'< 1kg' | '1-5kg' | '5-15kg' | '15kg+'>('< 1kg');
  const [notes, setNotes] = useState('Corporate contracts — signature verification required on delivery.');

  const [isSubmitting, setIsSubmitting] = useState(false);

  // Calculate dynamic parcel cost
  const baseCost = parcelType === 'document' ? 9.50 : parcelType === 'fragile' ? 16.00 : 12.00;
  const weightAddon = weightCategory === '< 1kg' ? 0 : weightCategory === '1-5kg' ? 3.00 : weightCategory === '5-15kg' ? 7.50 : 14.00;
  const totalCost = baseCost + weightAddon;

  const handleDispatch = () => {
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      sendParcel({
        senderName,
        senderPhone,
        pickupAddress,
        recipientName,
        recipientPhone,
        deliveryAddress,
        parcelType,
        weightCategory,
        notes,
        cost: totalCost
      });
    }, 1200);
  };

  return (
    <div className="space-y-4 pb-20 text-neutral-100">
      {/* Active Parcel Tracking Header if exists */}
      {activeParcel && (
        <div className="bg-gradient-to-r from-blue-950/80 to-indigo-950/80 border border-blue-800/80 rounded-2xl p-4 shadow-lg space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-blue-500/20 text-blue-400 flex items-center justify-center">
                <Truck className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-xs font-bold text-white">Active Parcel In Transit</h3>
                <p className="text-[10px] text-blue-300 font-mono">{activeParcel.trackingNumber}</p>
              </div>
            </div>
            <span className="text-[10px] bg-emerald-500/20 text-emerald-400 font-bold px-2 py-0.5 rounded border border-emerald-500/30">
              Driver Assigned
            </span>
          </div>

          <div className="bg-neutral-950/60 p-3 rounded-xl flex items-center justify-between text-xs">
            <div>
              <span className="text-[10px] text-neutral-400">Courier:</span>
              <p className="font-bold text-white">{activeParcel.driver?.name}</p>
              <p className="text-[10px] text-neutral-400">{activeParcel.driver?.vehiclePlate}</p>
            </div>
            <div className="text-right">
              <span className="text-[10px] text-neutral-400">Recipient:</span>
              <p className="font-bold text-white">{activeParcel.recipientName}</p>
              <p className="text-[10px] text-emerald-400 font-semibold">{activeParcel.estimatedDelivery}</p>
            </div>
          </div>
        </div>
      )}

      {/* Sender Details Form */}
      <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-4 space-y-3 shadow-md">
        <h3 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
          <MapPin className="w-3.5 h-3.5 text-blue-400" />
          Sender Information (Pickup)
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <div>
            <label className="text-[10px] font-bold text-neutral-400 uppercase">Sender Name</label>
            <input
              type="text"
              value={senderName}
              onChange={(e) => setSenderName(e.target.value)}
              className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-3 py-2 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-blue-500 mt-1"
            />
          </div>
          <div>
            <label className="text-[10px] font-bold text-neutral-400 uppercase">Sender Contact Phone</label>
            <input
              type="text"
              value={senderPhone}
              onChange={(e) => setSenderPhone(e.target.value)}
              className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-3 py-2 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-blue-500 mt-1"
            />
          </div>
        </div>

        <div>
          <label className="text-[10px] font-bold text-neutral-400 uppercase">Pickup Address / Suite</label>
          <input
            type="text"
            value={pickupAddress}
            onChange={(e) => setPickupAddress(e.target.value)}
            className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-3 py-2 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-blue-500 mt-1"
          />
        </div>
      </div>

      {/* Recipient Details Form */}
      <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-4 space-y-3 shadow-md">
        <h3 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
          <User className="w-3.5 h-3.5 text-emerald-400" />
          Recipient Information (Dropoff)
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <div>
            <label className="text-[10px] font-bold text-neutral-400 uppercase">Recipient Full Name</label>
            <input
              type="text"
              value={recipientName}
              onChange={(e) => setRecipientName(e.target.value)}
              className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-3 py-2 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-blue-500 mt-1"
            />
          </div>
          <div>
            <label className="text-[10px] font-bold text-neutral-400 uppercase">Recipient Mobile Phone</label>
            <input
              type="text"
              value={recipientPhone}
              onChange={(e) => setRecipientPhone(e.target.value)}
              className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-3 py-2 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-blue-500 mt-1"
            />
          </div>
        </div>

        <div>
          <label className="text-[10px] font-bold text-neutral-400 uppercase">Dropoff Street Address & Unit</label>
          <input
            type="text"
            value={deliveryAddress}
            onChange={(e) => setDeliveryAddress(e.target.value)}
            className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-3 py-2 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-blue-500 mt-1"
          />
        </div>
      </div>

      {/* Parcel Specifications */}
      <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-4 space-y-3 shadow-md">
        <h3 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
          <Box className="w-3.5 h-3.5 text-amber-400" />
          Parcel Classification & Weight
        </h3>

        {/* Type Select */}
        <div>
          <label className="text-[10px] font-bold text-neutral-400 uppercase block mb-1.5">
            Category
          </label>
          <div className="grid grid-cols-3 sm:grid-cols-5 gap-1.5">
            {[
              { id: 'document', label: 'Document' },
              { id: 'parcel', label: 'Box / Package' },
              { id: 'fragile', label: 'Fragile Glass' },
              { id: 'perishable', label: 'Food / Fresh' },
              { id: 'electronics', label: 'Electronics' },
            ].map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setParcelType(t.id as any)}
                className={`py-2 px-1 text-[11px] font-semibold rounded-xl border text-center transition-all ${
                  parcelType === t.id
                    ? 'bg-blue-600 border-blue-500 text-white shadow-sm'
                    : 'bg-neutral-950 border-neutral-800 text-neutral-400 hover:text-white'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        {/* Weight Class */}
        <div>
          <label className="text-[10px] font-bold text-neutral-400 uppercase block mb-1.5">
            Weight Range
          </label>
          <div className="grid grid-cols-4 gap-2">
            {['< 1kg', '1-5kg', '5-15kg', '15kg+'].map((w) => (
              <button
                key={w}
                type="button"
                onClick={() => setWeightCategory(w as any)}
                className={`py-2 text-xs font-bold rounded-xl border text-center transition-all ${
                  weightCategory === w
                    ? 'bg-blue-600 border-blue-500 text-white shadow-sm'
                    : 'bg-neutral-950 border-neutral-800 text-neutral-400 hover:text-white'
                }`}
              >
                {w}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="text-[10px] font-bold text-neutral-400 uppercase">Special Courier Handling Notes</label>
          <input
            type="text"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="e.g. Keep upright, fragile glassware, gate code..."
            className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-3 py-2 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-blue-500 mt-1"
          />
        </div>
      </div>

      {/* Summary & Dispatch CTA */}
      <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-4 space-y-3">
        <div className="flex items-center justify-between text-xs">
          <div>
            <span className="text-neutral-400">Estimated Transit Fee:</span>
            <div className="text-base font-black text-white">${totalCost.toFixed(2)}</div>
          </div>
          <div className="text-right">
            <span className="text-[10px] text-emerald-400 font-semibold bg-emerald-500/10 px-2 py-0.5 rounded">
              Express Courier 30-45m
            </span>
          </div>
        </div>

        <button
          onClick={handleDispatch}
          disabled={isSubmitting}
          className="w-full bg-blue-600 hover:bg-blue-500 disabled:bg-blue-800 text-white font-bold py-3.5 px-4 rounded-xl text-xs flex items-center justify-center gap-2 shadow-xl shadow-blue-600/30 transition-all"
        >
          {isSubmitting ? (
            <>
              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              <span>Dispatching Nearest Courier...</span>
            </>
          ) : (
            <>
              <ShieldCheck className="w-4 h-4" />
              <span>Book & Dispatch Parcel (${totalCost.toFixed(2)})</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}
