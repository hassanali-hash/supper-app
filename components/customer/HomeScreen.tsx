'use client';

import React, { useState } from 'react';
import { useAppState } from '@/lib/state-context';
import { ServiceCategoryType } from '@/types';
import {
  MapPin,
  Search,
  Bell,
  Utensils,
  ShoppingBag,
  Smartphone,
  Pill,
  Car,
  Package,
  Wrench,
  Wallet,
  Star,
  Clock,
  Bike,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Zap,
  ChevronRight
} from 'lucide-react';
import { StoreListing } from './Marketplace/StoreListing';
import { RideBookingView } from './Rides/RideBookingView';
import { ServicesListing } from './Services/ServicesListing';
import { OrderTrackingModal } from './Marketplace/OrderTrackingModal';
import { RideTrackingModal } from './Rides/RideTrackingModal';
import { ServiceTrackingModal } from './Services/ServiceTrackingModal';

export function HomeScreen() {
  const {
    user,
    activeServiceVertical,
    setActiveServiceVertical,
    setCustomerTab,
    stores,
    serviceProviders,
    setSelectedStore,
    setSelectedProvider,
    activeOrder,
    setActiveOrder,
    activeRide,
    setActiveRide,
    activeServiceBooking,
    setActiveServiceBooking,
    unreadNotificationCount,
    setIsAuthModalOpen,
    showToast
  } = useAppState();

  const [searchQuery, setSearchQuery] = useState('');

  // If a specific vertical is chosen, render that vertical view
  if (activeServiceVertical === 'food' || activeServiceVertical === 'grocery' || activeServiceVertical === 'shopping' || activeServiceVertical === 'pharmacy') {
    return (
      <div className="space-y-4">
        {/* Back to All Services breadcrumb */}
        <div className="flex items-center justify-between pb-1">
          <button
            onClick={() => setActiveServiceVertical(null)}
            className="text-xs font-bold text-blue-400 hover:text-blue-300 flex items-center gap-1"
          >
            ← Back to All Super App Verticals
          </button>
          <span className="text-xs font-bold uppercase tracking-wider text-neutral-400">
            {activeServiceVertical === 'food' && '6amMart Food & Dining'}
            {activeServiceVertical === 'grocery' && 'Fresh Groceries & Supermarket'}
            {activeServiceVertical === 'shopping' && 'Retail & Electronics'}
            {activeServiceVertical === 'pharmacy' && '24/7 Certified Pharmacy'}
          </span>
        </div>
        <StoreListing />
      </div>
    );
  }

  if (activeServiceVertical === 'ride') {
    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between pb-1">
          <button
            onClick={() => setActiveServiceVertical(null)}
            className="text-xs font-bold text-blue-400 hover:text-blue-300 flex items-center gap-1"
          >
            ← Back to All Super App Verticals
          </button>
          <span className="text-xs font-bold uppercase tracking-wider text-neutral-400">
            DriveMond Ride & Logistics
          </span>
        </div>
        <RideBookingView />
      </div>
    );
  }

  if (activeServiceVertical === 'services') {
    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between pb-1">
          <button
            onClick={() => setActiveServiceVertical(null)}
            className="text-xs font-bold text-blue-400 hover:text-blue-300 flex items-center gap-1"
          >
            ← Back to All Super App Verticals
          </button>
          <span className="text-xs font-bold uppercase tracking-wider text-neutral-400">
            Demandium Home & Pro Services
          </span>
        </div>
        <ServicesListing />
      </div>
    );
  }

  const primaryServices = [
    {
      id: 'food' as ServiceCategoryType,
      title: 'Food & Dining',
      subtitle: '6amMart • 400+ menus',
      icon: Utensils,
      bg: 'from-amber-600/30 to-orange-600/20',
      border: 'border-amber-500/30',
      color: 'text-amber-400',
    },
    {
      id: 'grocery' as ServiceCategoryType,
      title: 'Grocery Mart',
      subtitle: 'Fresh in 20 mins',
      icon: ShoppingBag,
      bg: 'from-emerald-600/30 to-teal-600/20',
      border: 'border-emerald-500/30',
      color: 'text-emerald-400',
    },
    {
      id: 'ride' as ServiceCategoryType,
      title: 'Book a Ride',
      subtitle: 'DriveMond Mobility',
      icon: Car,
      bg: 'from-blue-600/30 to-indigo-600/20',
      border: 'border-blue-500/30',
      color: 'text-blue-400',
    },
    {
      id: 'services' as ServiceCategoryType,
      title: 'Home & Pro Tech',
      subtitle: 'Demandium Vetted',
      icon: Wrench,
      bg: 'from-purple-600/30 to-violet-600/20',
      border: 'border-purple-500/30',
      color: 'text-purple-400',
    },
    {
      id: 'pharmacy' as ServiceCategoryType,
      title: 'Pharmacy 24/7',
      subtitle: 'Rx & health essentials',
      icon: Pill,
      bg: 'from-rose-600/30 to-pink-600/20',
      border: 'border-rose-500/30',
      color: 'text-rose-400',
    },
    {
      id: 'shopping' as ServiceCategoryType,
      title: 'Retail Stores',
      subtitle: 'Electronics & fashion',
      icon: Smartphone,
      bg: 'from-cyan-600/30 to-blue-600/20',
      border: 'border-cyan-500/30',
      color: 'text-cyan-400',
    },
  ];

  return (
    <div className="space-y-5 pb-24 text-neutral-100">
      {/* Top Header Glance */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div
            onClick={() => setIsAuthModalOpen(true)}
            className="relative cursor-pointer"
          >
            <img
              src={user.avatar}
              alt={user.name}
              className="w-11 h-11 rounded-2xl object-cover border-2 border-neutral-700 hover:border-blue-500 transition-colors shadow-md"
            />
            <span className="absolute -bottom-1 -right-1 w-3.5 h-3.5 rounded-full bg-emerald-500 border-2 border-neutral-950" />
          </div>

          <div>
            <div className="flex items-center gap-1.5 text-neutral-400 text-[11px]">
              <MapPin className="w-3.5 h-3.5 text-blue-400" />
              <span className="font-semibold text-neutral-300">HQ • 500 Howard St, SOMA</span>
            </div>
            <h1 className="text-sm font-bold text-white tracking-tight">
              Welcome, {user.name.split(' ')[0]} 👋
            </h1>
          </div>
        </div>

        {/* 6Cash Quick Glance & Alerts */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setCustomerTab('wallet')}
            className="bg-neutral-900 hover:bg-neutral-850 border border-neutral-800 rounded-2xl px-3 py-1.5 flex items-center gap-1.5 shadow-sm transition-colors"
          >
            <Wallet className="w-3.5 h-3.5 text-emerald-400" />
            <span className="text-xs font-black text-white">${user.walletBalance.toFixed(2)}</span>
          </button>

          <button
            onClick={() => setCustomerTab('notifications')}
            className="relative bg-neutral-900 hover:bg-neutral-850 border border-neutral-800 p-2 rounded-2xl text-neutral-300 transition-colors"
          >
            <Bell className="w-4 h-4" />
            {unreadNotificationCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-blue-500 text-white text-[9px] font-black w-4 h-4 rounded-full flex items-center justify-center">
                {unreadNotificationCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Universal Search Bar */}
      <div className="relative">
        <Search className="w-4 h-4 text-neutral-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search restaurants, fresh food, rides, plumbers, parcels..."
          className="w-full bg-neutral-900 border border-neutral-800 rounded-2xl pl-10 pr-4 py-3 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-blue-500 transition-colors shadow-inner"
        />
      </div>

      {/* Active In-Transit Floating Live Tracker Card (if active) */}
      {(activeOrder || activeRide || activeServiceBooking) && (
        <div className="bg-gradient-to-r from-blue-950/80 to-neutral-900 border border-blue-600/50 rounded-2xl p-3.5 shadow-lg flex items-center justify-between animate-pulse">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-blue-600 text-white flex items-center justify-center font-bold">
              {activeOrder ? <Bike className="w-5 h-5" /> : activeRide ? <Car className="w-5 h-5" /> : <Wrench className="w-5 h-5" />}
            </div>
            <div>
              <div className="text-xs font-bold text-white flex items-center gap-1.5">
                {activeOrder && `Food Order in Progress (${activeOrder.storeName})`}
                {activeRide && `Active DriveMond Trip (${activeRide.vehicle.name})`}
                {activeServiceBooking && `Service Confirmed (${activeServiceBooking.provider.name})`}
              </div>
              <p className="text-[11px] text-blue-300">
                {activeOrder && `Arriving in ${activeOrder.estimatedDeliveryTime}`}
                {activeRide && `Driver Michael is en route`}
                {activeServiceBooking && `${activeServiceBooking.scheduledDate} at ${activeServiceBooking.scheduledTimeSlot}`}
              </p>
            </div>
          </div>

          <button
            onClick={() => {
              if (activeOrder) setActiveOrder(activeOrder);
              if (activeRide) setActiveRide(activeRide);
              if (activeServiceBooking) setActiveServiceBooking(activeServiceBooking);
            }}
            className="bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold px-3 py-1.5 rounded-xl shadow transition-colors"
          >
            Track Live →
          </button>
        </div>
      )}

      {/* 6 Primary Unified Super App Modules Grid */}
      <div className="space-y-2.5">
        <div className="flex items-center justify-between">
          <h2 className="text-xs font-bold text-white uppercase tracking-wider">
            Ecosystem Service Modules
          </h2>
          <span className="text-[10px] text-emerald-400 font-semibold bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
            6amMart • DriveMond • Demandium • 6Cash
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
          {primaryServices.map((srv) => {
            const Icon = srv.icon;
            return (
              <div
                key={srv.id}
                onClick={() => setActiveServiceVertical(srv.id)}
                className={`group cursor-pointer bg-gradient-to-br ${srv.bg} hover:bg-neutral-800/80 border ${srv.border} rounded-2xl p-4 transition-all hover:scale-[1.02] shadow-md flex flex-col justify-between h-28`}
              >
                <div className="flex items-start justify-between">
                  <div className={`w-10 h-10 rounded-xl bg-neutral-950/80 border border-neutral-800 flex items-center justify-center ${srv.color} shadow-sm group-hover:scale-110 transition-transform`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <ChevronRight className="w-4 h-4 text-neutral-500 group-hover:text-white transition-colors" />
                </div>

                <div>
                  <h3 className="text-xs font-extrabold text-white">{srv.title}</h3>
                  <p className="text-[10px] text-neutral-400 font-medium">{srv.subtitle}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* VIP Promotional Carousel Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-blue-900 via-indigo-900 to-purple-900 p-5 shadow-xl border border-blue-500/30 space-y-2 text-white">
        <div className="flex items-center justify-between">
          <span className="bg-amber-400 text-neutral-950 text-[10px] font-black px-2.5 py-0.5 rounded-full uppercase tracking-wider">
            PROMO SPECIAL
          </span>
          <span className="text-xs font-mono font-bold text-blue-200">CODE: N1SUPER</span>
        </div>

        <h3 className="text-base font-black tracking-tight leading-snug">
          20% Off Your Entire Cart Across All 4 Super App Verticals
        </h3>
        <p className="text-xs text-neutral-300">
          Apply code at checkout on burgers, groceries, airport rides, or AC servicing.
        </p>
      </div>

      {/* Featured Merchants Carousel (6amMart) */}
      <div className="space-y-3 pt-2">
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
            <Utensils className="w-3.5 h-3.5 text-amber-400" />
            Top Rated Restaurants & Groceries
          </h3>
          <button
            onClick={() => setActiveServiceVertical('food')}
            className="text-[11px] text-blue-400 font-semibold hover:underline"
          >
            Explore All ({stores.length}) →
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {stores.slice(0, 2).map((store) => (
            <div
              key={store.id}
              onClick={() => {
                setSelectedStore(store);
                setActiveServiceVertical(store.category);
              }}
              className="cursor-pointer bg-neutral-900 hover:bg-neutral-850 border border-neutral-800 rounded-2xl overflow-hidden transition-all shadow-md group"
            >
              <div className="relative h-28 w-full">
                <img
                  src={store.bannerImage}
                  alt={store.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-transparent to-transparent" />
                <div className="absolute bottom-2 left-2 right-2 flex items-center justify-between text-[10px]">
                  <span className="bg-black/70 backdrop-blur-md px-2 py-0.5 rounded text-white font-bold">
                    {store.deliveryTime}
                  </span>
                  <div className="flex items-center gap-1 bg-black/70 backdrop-blur-md px-2 py-0.5 rounded text-amber-400 font-bold">
                    <Star className="w-3 h-3 fill-amber-400" />
                    <span>{store.rating}</span>
                  </div>
                </div>
              </div>

              <div className="p-3">
                <h4 className="text-xs font-bold text-white group-hover:text-blue-400 transition-colors">
                  {store.name}
                </h4>
                <p className="text-[10px] text-neutral-400 mt-0.5">{store.subCategory} • {store.distance}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Top Vetted Professionals Carousel (Demandium) */}
      <div className="space-y-3 pt-2">
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
            <Wrench className="w-3.5 h-3.5 text-purple-400" />
            Demandium Verified Specialists
          </h3>
          <button
            onClick={() => setActiveServiceVertical('services')}
            className="text-[11px] text-blue-400 font-semibold hover:underline"
          >
            Browse Experts →
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {serviceProviders.slice(0, 2).map((prov) => (
            <div
              key={prov.id}
              onClick={() => {
                setSelectedProvider(prov);
                setActiveServiceVertical('services');
              }}
              className="cursor-pointer bg-neutral-900 hover:bg-neutral-850 border border-neutral-800 rounded-2xl p-3.5 transition-all shadow-md flex items-center gap-3 group"
            >
              <img
                src={prov.avatar}
                alt={prov.name}
                className="w-12 h-12 rounded-xl object-cover border border-neutral-700 shrink-0"
              />
              <div className="flex-1 min-w-0">
                <h4 className="text-xs font-bold text-white group-hover:text-blue-400 transition-colors truncate">
                  {prov.name}
                </h4>
                <p className="text-[10px] text-neutral-400 truncate">{prov.companyName}</p>
                <div className="flex items-center gap-2 text-[10px] text-amber-400 font-bold mt-1">
                  <span className="flex items-center">
                    <Star className="w-3 h-3 fill-amber-400 mr-0.5" />
                    {prov.rating} ({prov.reviewCount})
                  </span>
                  <span className="text-neutral-500">•</span>
                  <span className="text-white">${prov.hourlyRate}/hr</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
