'use client';

import React, { useState } from 'react';
import { useAppState } from '@/lib/state-context';
import {
  Clock,
  Bike,
  Car,
  Package,
  Wrench,
  Search,
  Star,
  ChevronRight,
  RotateCcw,
  CheckCircle2,
  AlertCircle,
  MapPin,
  Calendar
} from 'lucide-react';
import { OrderTrackingModal } from '../Marketplace/OrderTrackingModal';
import { RideTrackingModal } from '../Rides/RideTrackingModal';
import { ServiceTrackingModal } from '../Services/ServiceTrackingModal';

export function ActivityCenter() {
  const {
    orders,
    rides,
    parcels,
    serviceBookings,
    activeOrder,
    setActiveOrder,
    activeRide,
    setActiveRide,
    activeServiceBooking,
    setActiveServiceBooking,
    showToast
  } = useAppState();

  const [activeTab, setActiveTab] = useState<'all' | 'orders' | 'rides' | 'parcels' | 'services'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <div className="space-y-4 pb-24 text-neutral-100">
      {/* Header with Search & Tabs */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-base font-bold text-white">Unified Activity Hub</h2>
            <p className="text-xs text-neutral-400">All your active & past orders, rides, parcels and bookings</p>
          </div>
        </div>

        {/* Search */}
        <div className="relative">
          <Search className="w-4 h-4 text-neutral-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by order ID, merchant, driver or service..."
            className="w-full bg-neutral-900 border border-neutral-800 rounded-xl pl-10 pr-4 py-2 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-blue-500"
          />
        </div>

        {/* Tab Filters */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
          {[
            { id: 'all', label: 'All Activities' },
            { id: 'orders', label: 'Food & Store Orders' },
            { id: 'rides', label: 'Rides Mobility' },
            { id: 'parcels', label: 'Parcels & Freight' },
            { id: 'services', label: 'Pro Services' },
          ].map((t) => (
            <button
              key={t.id}
              onClick={() => setActiveTab(t.id as any)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                activeTab === t.id
                  ? 'bg-blue-600 text-white shadow-md'
                  : 'bg-neutral-900 text-neutral-400 hover:text-white border border-neutral-800'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* Orders List */}
      {(activeTab === 'all' || activeTab === 'orders') && (
        <div className="space-y-3">
          <h3 className="text-xs font-bold text-neutral-400 uppercase tracking-wider flex items-center gap-1.5">
            <Bike className="w-3.5 h-3.5 text-blue-400" />
            Marketplace Orders ({orders.length})
          </h3>

          <div className="space-y-2.5">
            {orders.map((order) => {
              const isDelivered = order.status === 'delivered';
              return (
                <div
                  key={order.id}
                  className="bg-neutral-900 hover:bg-neutral-850 border border-neutral-800 rounded-2xl p-4 transition-all space-y-3 shadow-md"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <img
                        src={order.storeLogo}
                        alt={order.storeName}
                        className="w-11 h-11 rounded-xl object-cover border border-neutral-700"
                      />
                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="text-xs font-bold text-white">{order.storeName}</h4>
                          <span className="text-[10px] font-mono text-neutral-500">#{order.id}</span>
                        </div>
                        <p className="text-[11px] text-neutral-400 mt-0.5">
                          {order.items.length} items • ${order.total.toFixed(2)}
                        </p>
                      </div>
                    </div>

                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider ${
                      isDelivered
                        ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                        : 'bg-blue-500/20 text-blue-400 border border-blue-500/30 animate-pulse'
                    }`}>
                      {order.status.replace('_', ' ')}
                    </span>
                  </div>

                  <div className="bg-neutral-950/60 rounded-xl p-2.5 text-xs text-neutral-300 space-y-1">
                    {order.items.map((it, idx) => (
                      <div key={idx} className="flex justify-between text-[11px]">
                        <span>{it.quantity}x {it.product.name}</span>
                        <span className="font-semibold text-neutral-200">${it.totalPrice.toFixed(2)}</span>
                      </div>
                    ))}
                  </div>

                  <div className="flex items-center justify-between pt-1">
                    <span className="text-[10px] text-neutral-500 font-mono">{order.createdAt}</span>
                    <button
                      onClick={() => setActiveOrder(order)}
                      className="bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold px-3 py-1.5 rounded-xl flex items-center gap-1 transition-colors"
                    >
                      <span>{isDelivered ? 'View Receipt & Details' : 'Live Track Order'}</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Rides List */}
      {(activeTab === 'all' || activeTab === 'rides') && (
        <div className="space-y-3 pt-2">
          <h3 className="text-xs font-bold text-neutral-400 uppercase tracking-wider flex items-center gap-1.5">
            <Car className="w-3.5 h-3.5 text-purple-400" />
            DriveMond Rides ({rides.length})
          </h3>

          <div className="space-y-2.5">
            {rides.map((ride) => {
              const isCompleted = ride.status === 'completed';
              return (
                <div
                  key={ride.id}
                  className="bg-neutral-900 hover:bg-neutral-850 border border-neutral-800 rounded-2xl p-4 transition-all space-y-3 shadow-md"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-11 h-11 rounded-xl bg-purple-500/20 text-purple-400 flex items-center justify-center font-bold">
                        <Car className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="text-xs font-bold text-white">{ride.vehicle.name}</h4>
                          <span className="text-[10px] font-mono text-neutral-500">#{ride.id}</span>
                        </div>
                        <p className="text-[11px] text-neutral-400 mt-0.5">
                          Driver: {ride.driver?.name} • ${ride.fare.toFixed(2)}
                        </p>
                      </div>
                    </div>

                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider ${
                      isCompleted
                        ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                        : 'bg-purple-500/20 text-purple-400 border border-purple-500/30 animate-pulse'
                    }`}>
                      {ride.status}
                    </span>
                  </div>

                  <div className="bg-neutral-950/60 rounded-xl p-2.5 text-[11px] space-y-1.5">
                    <div className="flex items-center gap-2 text-neutral-300">
                      <div className="w-2 h-2 rounded-full bg-blue-400 shrink-0" />
                      <span className="truncate">{ride.pickupLocation}</span>
                    </div>
                    <div className="flex items-center gap-2 text-neutral-300">
                      <div className="w-2 h-2 rounded-full bg-emerald-400 shrink-0" />
                      <span className="truncate">{ride.dropoffLocation}</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-1">
                    <span className="text-[10px] text-neutral-500 font-mono">{ride.createdAt}</span>
                    <button
                      onClick={() => setActiveRide(ride)}
                      className="bg-neutral-800 hover:bg-neutral-700 text-white text-xs font-bold px-3 py-1.5 rounded-xl flex items-center gap-1 transition-colors"
                    >
                      <span>{isCompleted ? 'Trip Summary' : 'Track Driver Map'}</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Services Bookings List */}
      {(activeTab === 'all' || activeTab === 'services') && (
        <div className="space-y-3 pt-2">
          <h3 className="text-xs font-bold text-neutral-400 uppercase tracking-wider flex items-center gap-1.5">
            <Wrench className="w-3.5 h-3.5 text-amber-400" />
            Demandium Service Appointments ({serviceBookings.length})
          </h3>

          <div className="space-y-2.5">
            {serviceBookings.map((b) => (
              <div
                key={b.id}
                className="bg-neutral-900 hover:bg-neutral-850 border border-neutral-800 rounded-2xl p-4 transition-all space-y-3 shadow-md"
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <img
                      src={b.provider.avatar}
                      alt={b.provider.name}
                      className="w-11 h-11 rounded-xl object-cover border border-neutral-700"
                    />
                    <div>
                      <h4 className="text-xs font-bold text-white">{b.serviceTitle}</h4>
                      <p className="text-[11px] text-neutral-400 mt-0.5">{b.provider.name} • {b.provider.companyName}</p>
                    </div>
                  </div>

                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider bg-amber-500/20 text-amber-400 border border-amber-500/30">
                    {b.status.replace('_', ' ')}
                  </span>
                </div>

                <div className="bg-neutral-950/60 rounded-xl p-2.5 text-xs text-neutral-300 flex items-center justify-between">
                  <div className="flex items-center gap-1.5 text-[11px] text-neutral-300">
                    <Calendar className="w-3.5 h-3.5 text-blue-400" />
                    <span>{b.scheduledDate} ({b.scheduledTimeSlot})</span>
                  </div>
                  <span className="font-extrabold text-white">${b.totalPrice.toFixed(2)}</span>
                </div>

                <div className="flex items-center justify-between pt-1">
                  <span className="text-[10px] text-neutral-500 font-mono">Booked {b.createdAt}</span>
                  <button
                    onClick={() => setActiveServiceBooking(b)}
                    className="bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold px-3 py-1.5 rounded-xl flex items-center gap-1 transition-colors"
                  >
                    <span>View Appointment</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Modals */}
      {activeOrder && (
        <OrderTrackingModal
          order={activeOrder}
          onClose={() => setActiveOrder(null)}
        />
      )}
      {activeRide && (
        <RideTrackingModal
          ride={activeRide}
          onClose={() => setActiveRide(null)}
        />
      )}
      {activeServiceBooking && (
        <ServiceTrackingModal
          booking={activeServiceBooking}
          onClose={() => setActiveServiceBooking(null)}
        />
      )}
    </div>
  );
}
