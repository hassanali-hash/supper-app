'use client';

import React, { useState } from 'react';
import { useAppState } from '@/lib/state-context';
import { Store } from '@/types';
import {
  Search,
  SlidersHorizontal,
  Star,
  Clock,
  Bike,
  Sparkles,
  Utensils,
  ShoppingBag,
  Pill,
  Smartphone,
  ChevronRight
} from 'lucide-react';
import { StoreDetail } from './StoreDetail';

export function StoreListing() {
  const { stores, selectedStore, setSelectedStore, activeServiceVertical } = useAppState();

  const [activeCategory, setActiveCategory] = useState<string>(activeServiceVertical || 'all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'rating' | 'time' | 'fee'>('rating');

  // If a store is selected, show StoreDetail
  if (selectedStore) {
    return <StoreDetail store={selectedStore} onBack={() => setSelectedStore(null)} />;
  }

  const categories = [
    { id: 'all', label: 'All Stores', icon: Sparkles },
    { id: 'food', label: 'Food & Dining', icon: Utensils },
    { id: 'grocery', label: 'Grocery & Fresh', icon: ShoppingBag },
    { id: 'pharmacy', label: 'Pharmacy 24/7', icon: Pill },
    { id: 'shopping', label: 'Retail & Electronics', icon: Smartphone },
  ];

  const filteredStores = stores
    .filter((store) => {
      const matchCategory = activeCategory === 'all' || store.category === activeCategory;
      const matchSearch =
        store.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        store.subCategory.toLowerCase().includes(searchQuery.toLowerCase()) ||
        store.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));
      return matchCategory && matchSearch;
    })
    .sort((a, b) => {
      if (sortBy === 'rating') return b.rating - a.rating;
      if (sortBy === 'fee') return a.deliveryFee - b.deliveryFee;
      return parseInt(a.deliveryTime) - parseInt(b.deliveryTime);
    });

  return (
    <div className="space-y-4 text-neutral-100 pb-20">
      {/* Search and Sort Filter Header */}
      <div className="flex items-center gap-2">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-neutral-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search stores, dishes, groceries or meds..."
            className="w-full bg-neutral-900 border border-neutral-800 rounded-xl pl-10 pr-4 py-2.5 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-blue-500 transition-colors"
          />
        </div>

        {/* Sort Select */}
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value as any)}
          className="bg-neutral-900 border border-neutral-800 rounded-xl px-2.5 py-2.5 text-xs text-neutral-300 focus:outline-none focus:border-blue-500"
        >
          <option value="rating">★ Highest Rated</option>
          <option value="time">⚡ Fastest Delivery</option>
          <option value="fee">🏷️ Lowest Delivery Fee</option>
        </select>
      </div>

      {/* Category Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
        {categories.map((cat) => {
          const Icon = cat.icon;
          const isSelected = activeCategory === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                isSelected
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-600/20'
                  : 'bg-neutral-900 text-neutral-400 hover:text-white border border-neutral-800 hover:border-neutral-700'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{cat.label}</span>
            </button>
          );
        })}
      </div>

      {/* Store Cards Grid */}
      <div className="space-y-4">
        {filteredStores.map((store) => (
          <div
            key={store.id}
            onClick={() => setSelectedStore(store)}
            className="group cursor-pointer bg-neutral-900 hover:bg-neutral-850 border border-neutral-800 rounded-2xl overflow-hidden transition-all hover:border-neutral-700 shadow-md"
          >
            {/* Store Cover Banner */}
            <div className="relative h-40 w-full bg-neutral-950">
              <img
                src={store.bannerImage}
                alt={store.name}
                className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-neutral-900 via-transparent to-black/40" />

              {/* Badges on Banner */}
              <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
                {store.isFeatured ? (
                  <span className="bg-amber-500 text-neutral-950 text-[10px] font-black px-2 py-0.5 rounded-full shadow">
                    FEATURED
                  </span>
                ) : (
                  <span className="bg-neutral-900/80 text-neutral-200 text-[10px] font-semibold px-2 py-0.5 rounded-full backdrop-blur-md">
                    {store.category.toUpperCase()}
                  </span>
                )}

                <div className="flex items-center gap-1 bg-black/70 backdrop-blur-md px-2 py-0.5 rounded-full text-xs font-bold text-amber-400">
                  <Star className="w-3.5 h-3.5 fill-amber-400" />
                  <span>{store.rating}</span>
                </div>
              </div>

              {/* Delivery Time Pill */}
              <div className="absolute bottom-3 left-3 flex items-center gap-2">
                <span className="bg-neutral-900/90 text-white text-[11px] font-bold px-2.5 py-1 rounded-lg backdrop-blur-md flex items-center gap-1 border border-neutral-700">
                  <Clock className="w-3 h-3 text-blue-400" />
                  {store.deliveryTime}
                </span>
                <span className="bg-neutral-900/90 text-emerald-400 text-[11px] font-bold px-2.5 py-1 rounded-lg backdrop-blur-md flex items-center gap-1 border border-neutral-700">
                  <Bike className="w-3 h-3 text-emerald-400" />
                  {store.deliveryFee === 0 ? 'Free Delivery' : `$${store.deliveryFee.toFixed(2)} Fee`}
                </span>
              </div>
            </div>

            {/* Store Information */}
            <div className="p-4">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="text-sm font-bold text-white group-hover:text-blue-400 transition-colors">
                    {store.name}
                  </h3>
                  <p className="text-xs text-neutral-400 mt-0.5">{store.subCategory}</p>
                </div>
                <div className="text-right">
                  <span className="text-[11px] text-neutral-400 font-medium">{store.distance}</span>
                </div>
              </div>

              {/* Tags and Mini Menu Teasers */}
              <div className="flex items-center gap-1.5 mt-3 flex-wrap">
                {store.tags.map((t) => (
                  <span
                    key={t}
                    className="text-[10px] font-medium bg-neutral-800/80 text-neutral-300 px-2 py-0.5 rounded-md border border-neutral-700/50"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
