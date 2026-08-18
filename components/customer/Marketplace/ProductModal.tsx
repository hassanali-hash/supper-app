'use client';

import React, { useState } from 'react';
import { useAppState } from '@/lib/state-context';
import { ProductItem, Store, ProductAddOn } from '@/types';
import { X, Plus, Minus, Check, Star, Sparkles, ShoppingBag } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ProductModalProps {
  product: ProductItem | null;
  store: Store | null;
  onClose: () => void;
}

export function ProductModal({ product, store, onClose }: ProductModalProps) {
  const { addToCart } = useAppState();

  const [quantity, setQuantity] = useState(1);
  const [selectedOptions, setSelectedOptions] = useState<{ [key: string]: string }>({});
  const [selectedAddOns, setSelectedAddOns] = useState<ProductAddOn[]>([]);
  const [specialInstructions, setSpecialInstructions] = useState('');

  if (!product || !store) return null;

  // Initialize required options
  const handleOptionSelect = (optionName: string, choiceName: string) => {
    setSelectedOptions((prev) => ({ ...prev, [optionName]: choiceName }));
  };

  const handleToggleAddOn = (addOn: ProductAddOn) => {
    setSelectedAddOns((prev) => {
      const exists = prev.some((a) => a.id === addOn.id);
      if (exists) return prev.filter((a) => a.id !== addOn.id);
      return [...prev, addOn];
    });
  };

  // Calculate total unit price
  let unitPrice = product.price;
  if (product.options) {
    product.options.forEach((opt) => {
      const selectedChoice = opt.choices.find((c) => c.name === selectedOptions[opt.name]);
      if (selectedChoice) unitPrice += selectedChoice.extraPrice;
    });
  }
  selectedAddOns.forEach((a) => {
    unitPrice += a.price;
  });

  const totalPrice = Number((unitPrice * quantity).toFixed(2));

  const handleAddToCart = () => {
    addToCart({
      cartId: 'c_' + Date.now() + '_' + Math.random().toString(36).substring(2, 6),
      product,
      store,
      quantity,
      selectedOptions,
      selectedAddOns,
      specialInstructions,
      totalPrice
    });
    onClose();
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-lg bg-neutral-900 border border-neutral-800 rounded-3xl shadow-2xl overflow-hidden text-neutral-100 max-h-[90vh] flex flex-col"
        >
          {/* Header Image */}
          <div className="relative h-56 w-full shrink-0 bg-neutral-950">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-neutral-900 via-transparent to-black/40" />

            <button
              onClick={onClose}
              className="absolute top-4 right-4 bg-neutral-950/70 hover:bg-neutral-900 text-neutral-300 hover:text-white p-2 rounded-full backdrop-blur-md transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between">
              <span className="bg-blue-600/90 text-white text-[11px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider backdrop-blur-md">
                {product.category}
              </span>
              <div className="flex items-center gap-1 bg-black/60 backdrop-blur-md px-2.5 py-1 rounded-full text-xs font-semibold text-amber-400">
                <Star className="w-3.5 h-3.5 fill-amber-400" />
                <span>{product.rating}</span>
              </div>
            </div>
          </div>

          {/* Scrollable Content Body */}
          <div className="p-5 overflow-y-auto flex-1 space-y-5">
            <div>
              <div className="flex items-start justify-between gap-3">
                <h2 className="text-xl font-bold text-white tracking-tight">{product.name}</h2>
                <div className="text-right">
                  <div className="text-xl font-extrabold text-white">${product.price.toFixed(2)}</div>
                  {product.originalPrice && (
                    <div className="text-xs text-neutral-500 line-through">
                      ${product.originalPrice.toFixed(2)}
                    </div>
                  )}
                </div>
              </div>
              <p className="text-xs text-neutral-400 mt-2 leading-relaxed">{product.description}</p>
            </div>

            {/* Customization Options (e.g. Patty doneness, Bun style) */}
            {product.options && product.options.map((opt) => (
              <div key={opt.name} className="space-y-2 pt-2 border-t border-neutral-800">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-bold text-white uppercase tracking-wider">
                    {opt.name}
                  </h4>
                  {opt.required && (
                    <span className="text-[10px] bg-blue-500/20 text-blue-400 px-2 py-0.5 rounded font-semibold">
                      Required
                    </span>
                  )}
                </div>
                <div className="space-y-1.5">
                  {opt.choices.map((choice) => {
                    const isSelected = selectedOptions[opt.name] === choice.name;
                    return (
                      <button
                        key={choice.name}
                        type="button"
                        onClick={() => handleOptionSelect(opt.name, choice.name)}
                        className={`w-full flex items-center justify-between p-3 rounded-xl border text-xs font-medium transition-all ${
                          isSelected
                            ? 'bg-blue-600/10 border-blue-500 text-white'
                            : 'bg-neutral-950/60 border-neutral-800 text-neutral-300 hover:border-neutral-700'
                        }`}
                      >
                        <div className="flex items-center gap-2.5">
                          <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                            isSelected ? 'border-blue-500 bg-blue-500 text-white' : 'border-neutral-600'
                          }`}>
                            {isSelected && <Check className="w-3 h-3 stroke-[3]" />}
                          </div>
                          <span>{choice.name}</span>
                        </div>
                        {choice.extraPrice > 0 && (
                          <span className="text-neutral-400 font-semibold">+${choice.extraPrice.toFixed(2)}</span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}

            {/* Add-ons Section */}
            {product.addOns && product.addOns.length > 0 && (
              <div className="space-y-2 pt-2 border-t border-neutral-800">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-bold text-white uppercase tracking-wider">
                    Popular Add-Ons & Extras
                  </h4>
                  <span className="text-[10px] text-neutral-400 font-medium">Optional</span>
                </div>
                <div className="space-y-1.5">
                  {product.addOns.map((addon) => {
                    const isChecked = selectedAddOns.some((a) => a.id === addon.id);
                    return (
                      <button
                        key={addon.id}
                        type="button"
                        onClick={() => handleToggleAddOn(addon)}
                        className={`w-full flex items-center justify-between p-3 rounded-xl border text-xs font-medium transition-all ${
                          isChecked
                            ? 'bg-blue-600/10 border-blue-500 text-white'
                            : 'bg-neutral-950/60 border-neutral-800 text-neutral-300 hover:border-neutral-700'
                        }`}
                      >
                        <div className="flex items-center gap-2.5">
                          <div className={`w-4 h-4 rounded-md border flex items-center justify-center ${
                            isChecked ? 'border-blue-500 bg-blue-500 text-white' : 'border-neutral-600'
                          }`}>
                            {isChecked && <Check className="w-3 h-3 stroke-[3]" />}
                          </div>
                          <span>{addon.name}</span>
                        </div>
                        <span className="text-neutral-400 font-semibold">+${addon.price.toFixed(2)}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Special Instructions */}
            <div className="space-y-1.5 pt-2 border-t border-neutral-800">
              <label className="text-xs font-bold text-white uppercase tracking-wider block">
                Special Kitchen Instructions
              </label>
              <input
                type="text"
                value={specialInstructions}
                onChange={(e) => setSpecialInstructions(e.target.value)}
                placeholder="e.g. dressing on the side, allergies, extra crispy..."
                className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-3 py-2.5 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-blue-500 transition-colors"
              />
            </div>
          </div>

          {/* Footer Quantity & Add to Cart */}
          <div className="p-4 bg-neutral-950 border-t border-neutral-800 flex items-center justify-between gap-4 shrink-0">
            {/* Quantity Selector */}
            <div className="flex items-center bg-neutral-900 border border-neutral-800 rounded-xl p-1">
              <button
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="w-8 h-8 rounded-lg flex items-center justify-center text-neutral-300 hover:bg-neutral-800 transition-colors"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="w-8 text-center text-xs font-bold text-white">{quantity}</span>
              <button
                onClick={() => setQuantity((q) => q + 1)}
                className="w-8 h-8 rounded-lg flex items-center justify-center text-neutral-300 hover:bg-neutral-800 transition-colors"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>

            {/* Add to Cart Button */}
            <button
              onClick={handleAddToCart}
              className="flex-1 bg-blue-600 hover:bg-blue-500 text-white font-bold py-3 px-4 rounded-xl text-xs flex items-center justify-between shadow-lg shadow-blue-600/30 transition-colors"
            >
              <span className="flex items-center gap-2">
                <ShoppingBag className="w-4 h-4" />
                Add to Cart
              </span>
              <span className="font-extrabold">${totalPrice.toFixed(2)}</span>
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
