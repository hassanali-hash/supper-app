'use client';

import React, { useState } from 'react';
import { useAppState } from '@/lib/state-context';
import { Store, ProductItem } from '@/types';
import {
  ArrowLeft,
  Star,
  Clock,
  Bike,
  MapPin,
  Search,
  Plus,
  Flame,
  Leaf,
  ShoppingBag,
  Info,
  Check
} from 'lucide-react';
import { ProductModal } from './ProductModal';

interface StoreDetailProps {
  store: Store;
  onBack: () => void;
}

export function StoreDetail({ store, onBack }: StoreDetailProps) {
  const { cart, setIsCartOpen, setSelectedProduct, selectedProduct } = useAppState();

  const [activeCategory, setActiveCategory] = useState<string>(store.menuCategories[0] || 'All');
  const [searchQuery, setSearchQuery] = useState('');

  const cartTotal = cart.reduce((sum, item) => sum + item.totalPrice, 0);
  const cartItemsCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const filteredItems = store.items.filter((item) => {
    const matchesCategory = activeCategory === 'All' || item.category === activeCategory;
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          item.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-full pb-28 text-neutral-100">
      {/* Banner Header */}
      <div className="relative h-60 w-full bg-neutral-900">
        <img
          src={store.bannerImage}
          alt={store.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/40 to-black/60" />

        {/* Back Button */}
        <button
          onClick={onBack}
          className="absolute top-4 left-4 z-10 bg-neutral-950/70 hover:bg-neutral-900 text-white p-2.5 rounded-full backdrop-blur-md transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>

        {/* Floating Store Info Badge */}
        <div className="absolute -bottom-6 left-4 right-4 bg-neutral-900/95 border border-neutral-800 rounded-2xl p-4 shadow-xl backdrop-blur-md flex items-start gap-3.5">
          <img
            src={store.logoImage}
            alt={store.name}
            className="w-14 h-14 rounded-xl object-cover border border-neutral-700 shrink-0"
          />
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2">
              <h1 className="text-base font-bold text-white truncate">{store.name}</h1>
              {store.isFeatured && (
                <span className="bg-amber-500/20 text-amber-400 border border-amber-500/40 text-[9px] font-bold px-1.5 py-0.5 rounded">
                  FEATURED
                </span>
              )}
            </div>
            <p className="text-xs text-neutral-400 truncate mt-0.5">{store.subCategory}</p>

            <div className="flex items-center gap-3 text-[11px] text-neutral-300 mt-2 flex-wrap">
              <div className="flex items-center gap-1 font-semibold text-amber-400">
                <Star className="w-3.5 h-3.5 fill-amber-400" />
                <span>{store.rating} ({store.reviewsCount})</span>
              </div>
              <span>•</span>
              <div className="flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-blue-400" />
                <span>{store.deliveryTime}</span>
              </div>
              <span>•</span>
              <div className="flex items-center gap-1">
                <Bike className="w-3.5 h-3.5 text-emerald-400" />
                <span>${store.deliveryFee === 0 ? 'Free' : store.deliveryFee.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Menu & Store Body */}
      <div className="mt-10 px-4 space-y-4">
        {/* Search bar inside store */}
        <div className="relative">
          <Search className="w-4 h-4 text-neutral-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={`Search in ${store.name}...`}
            className="w-full bg-neutral-900 border border-neutral-800 rounded-xl pl-10 pr-4 py-2.5 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-blue-500 transition-colors"
          />
        </div>

        {/* Category Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
          <button
            onClick={() => setActiveCategory('All')}
            className={`px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
              activeCategory === 'All'
                ? 'bg-blue-600 text-white shadow-sm'
                : 'bg-neutral-900 text-neutral-400 hover:text-white border border-neutral-800'
            }`}
          >
            All Items
          </button>
          {store.menuCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
                activeCategory === cat
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'bg-neutral-900 text-neutral-400 hover:text-white border border-neutral-800'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Product Items List */}
        <div className="space-y-3 pt-2">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              onClick={() => setSelectedProduct(item)}
              className="group cursor-pointer bg-neutral-900 hover:bg-neutral-850 border border-neutral-800/90 rounded-2xl p-3.5 flex gap-3.5 transition-all hover:border-neutral-700 shadow-sm"
            >
              <div className="flex-1 min-w-0 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-1.5 mb-1">
                    {item.isVegetarian && (
                      <span className="text-emerald-400 flex items-center text-[10px] font-semibold">
                        <Leaf className="w-3 h-3 mr-0.5" /> Veg
                      </span>
                    )}
                    {item.isSpicy && (
                      <span className="text-rose-400 flex items-center text-[10px] font-semibold">
                        <Flame className="w-3 h-3 mr-0.5" /> Spicy
                      </span>
                    )}
                  </div>
                  <h3 className="text-sm font-bold text-white group-hover:text-blue-400 transition-colors">
                    {item.name}
                  </h3>
                  <p className="text-xs text-neutral-400 line-clamp-2 mt-1 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="flex items-center justify-between mt-3 pt-2">
                  <div className="flex items-baseline gap-2">
                    <span className="text-sm font-black text-white">${item.price.toFixed(2)}</span>
                    {item.originalPrice && (
                      <span className="text-xs text-neutral-500 line-through">
                        ${item.originalPrice.toFixed(2)}
                      </span>
                    )}
                  </div>
                  <span className="text-[11px] font-semibold text-blue-400 flex items-center gap-1 bg-blue-500/10 px-2.5 py-1 rounded-lg border border-blue-500/20 group-hover:bg-blue-600 group-hover:text-white transition-all">
                    <Plus className="w-3.5 h-3.5" />
                    Customize
                  </span>
                </div>
              </div>

              {/* Product Thumbnail */}
              <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-xl overflow-hidden bg-neutral-950 shrink-0 border border-neutral-800">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Floating Bottom Cart Bar */}
      {cartItemsCount > 0 && (
        <div className="fixed bottom-16 left-0 right-0 z-30 p-3 bg-gradient-to-t from-neutral-950 via-neutral-950/90 to-transparent">
          <div className="max-w-md mx-auto">
            <button
              onClick={() => setIsCartOpen(true)}
              className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-3.5 px-4 rounded-2xl flex items-center justify-between shadow-2xl shadow-blue-600/50 transition-all border border-blue-400/30"
            >
              <div className="flex items-center gap-2.5">
                <div className="w-6 h-6 rounded-full bg-white/20 text-white text-xs font-black flex items-center justify-center">
                  {cartItemsCount}
                </div>
                <span className="text-xs tracking-tight">View Active Cart</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-black">
                <span>${cartTotal.toFixed(2)}</span>
                <span className="text-blue-200">→</span>
              </div>
            </button>
          </div>
        </div>
      )}

      {/* Product Detail Modal */}
      {selectedProduct && (
        <ProductModal
          product={selectedProduct}
          store={store}
          onClose={() => setSelectedProduct(null)}
        />
      )}
    </div>
  );
}
