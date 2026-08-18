'use client';

import React, { useState } from 'react';
import { useAppState } from '@/lib/state-context';
import { ServiceProvider, ServiceCategory } from '@/types';
import {
  Wrench,
  Search,
  Star,
  ShieldCheck,
  Award,
  Calendar,
  Clock,
  ChevronRight,
  Sparkles,
  Droplet,
  Zap,
  Hammer,
  Wind,
  Heart,
  Cpu,
  Palette
} from 'lucide-react';
import { ServiceDetailModal } from './ServiceDetailModal';

export function ServicesListing() {
  const { serviceCategories, serviceProviders, selectedProvider, setSelectedProvider } = useAppState();

  const [activeCategoryId, setActiveCategoryId] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const getCategoryIcon = (iconName: string) => {
    switch (iconName) {
      case 'wind': return Wind;
      case 'droplet': return Droplet;
      case 'zap': return Zap;
      case 'sparkles': return Sparkles;
      case 'wrench': return Wrench;
      case 'palette': return Palette;
      case 'hammer': return Hammer;
      case 'heart': return Heart;
      case 'cpu': return Cpu;
      default: return Wrench;
    }
  };

  const filteredProviders = serviceProviders.filter((prov) => {
    const matchesCategory = activeCategoryId === 'all' || prov.category === activeCategoryId;
    const matchesSearch =
      prov.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      prov.companyName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      prov.bio.toLowerCase().includes(searchQuery.toLowerCase()) ||
      prov.servicesOffered.some((s) => s.title.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="space-y-4 pb-20 text-neutral-100">
      {/* Search Input */}
      <div className="relative">
        <Search className="w-4 h-4 text-neutral-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search plumbers, electricians, AC repair, cleaners..."
          className="w-full bg-neutral-900 border border-neutral-800 rounded-xl pl-10 pr-4 py-2.5 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-blue-500 transition-colors"
        />
      </div>

      {/* 9 Service Categories Grid Carousel */}
      <div>
        <div className="flex items-center justify-between mb-2.5">
          <h3 className="text-xs font-bold text-white uppercase tracking-wider">
            On-Demand Service Categories
          </h3>
          <span className="text-[10px] text-blue-400 font-semibold cursor-pointer">
            View All ({serviceCategories.length})
          </span>
        </div>

        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-2">
          {serviceCategories.map((cat) => {
            const Icon = getCategoryIcon(cat.iconName);
            const isSelected = activeCategoryId === cat.id;

            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategoryId(isSelected ? 'all' : cat.id)}
                className={`p-3 rounded-2xl border text-left flex flex-col items-center justify-center text-center gap-1.5 transition-all ${
                  isSelected
                    ? 'bg-blue-600/10 border-blue-500 text-white shadow-md'
                    : 'bg-neutral-900 hover:bg-neutral-850 border-neutral-800 text-neutral-300'
                }`}
              >
                <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${
                  isSelected ? 'bg-blue-600 text-white' : 'bg-neutral-800 text-neutral-300'
                }`}>
                  <Icon className="w-4 h-4" />
                </div>
                <span className="text-[11px] font-bold tracking-tight line-clamp-1">
                  {cat.name.split('&')[0]}
                </span>
                <span className="text-[9px] text-neutral-500">from ${cat.startingPrice}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Verified Providers List */}
      <div className="space-y-3 pt-2">
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
            Top Vetted Masters & Technicians
          </h3>
          <span className="text-[10px] text-neutral-400 font-semibold">
            {filteredProviders.length} Experts Available
          </span>
        </div>

        <div className="space-y-3">
          {filteredProviders.map((provider) => (
            <div
              key={provider.id}
              onClick={() => setSelectedProvider(provider)}
              className="group cursor-pointer bg-neutral-900 hover:bg-neutral-850 border border-neutral-800 rounded-2xl p-4 transition-all hover:border-neutral-700 shadow-md space-y-3"
            >
              {/* Provider Header */}
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3">
                  <img
                    src={provider.avatar}
                    alt={provider.name}
                    className="w-13 h-13 rounded-2xl object-cover border border-neutral-700 shrink-0"
                  />
                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="text-sm font-bold text-white group-hover:text-blue-400 transition-colors">
                        {provider.name}
                      </h4>
                      {provider.verified && (
                        <span className="bg-emerald-500/20 text-emerald-400 text-[9px] font-bold px-1.5 py-0.2 rounded border border-emerald-500/30 flex items-center gap-0.5">
                          <ShieldCheck className="w-2.5 h-2.5" /> VERIFIED
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-neutral-400 mt-0.5 font-medium">{provider.companyName}</p>

                    <div className="flex items-center gap-3 text-[11px] text-neutral-300 mt-1.5 flex-wrap">
                      <div className="flex items-center gap-1 text-amber-400 font-bold">
                        <Star className="w-3.5 h-3.5 fill-amber-400" />
                        <span>{provider.rating} ({provider.reviewCount} reviews)</span>
                      </div>
                      <span>•</span>
                      <div className="text-neutral-400 font-semibold">
                        {provider.experienceYears} yrs exp
                      </div>
                    </div>
                  </div>
                </div>

                <div className="text-right shrink-0">
                  <div className="text-sm font-black text-white">${provider.hourlyRate}/hr</div>
                  <span className="text-[10px] text-neutral-500">Base Rate</span>
                </div>
              </div>

              {/* Bio summary */}
              <p className="text-xs text-neutral-400 line-clamp-2 leading-relaxed">
                {provider.bio}
              </p>

              {/* Badges */}
              <div className="flex items-center gap-1.5 flex-wrap">
                {provider.badges.map((b) => (
                  <span
                    key={b}
                    className="text-[10px] bg-neutral-950 text-neutral-300 px-2 py-0.5 rounded-md border border-neutral-800 font-medium"
                  >
                    ✓ {b}
                  </span>
                ))}
              </div>

              {/* Services teaser bar */}
              <div className="pt-2 border-t border-neutral-800/80 flex items-center justify-between">
                <span className="text-[11px] text-blue-400 font-semibold">
                  {provider.servicesOffered.length} fixed-price packages available
                </span>
                <span className="text-xs font-bold text-white flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                  Book Appointment <ChevronRight className="w-3.5 h-3.5 text-blue-400" />
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Provider Details & Booking Modal */}
      {selectedProvider && (
        <ServiceDetailModal
          provider={selectedProvider}
          onClose={() => setSelectedProvider(null)}
        />
      )}
    </div>
  );
}
