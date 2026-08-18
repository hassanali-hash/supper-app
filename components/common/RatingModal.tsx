'use client';

import React, { useState } from 'react';
import { Star, ThumbsUp, X, Heart, ShieldCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface RatingModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  subtitle: string;
  entityName: string;
  entityAvatar?: string;
  type: 'order' | 'ride' | 'service';
  onSubmit: (rating: number, review: string, tip?: number) => void;
}

export function RatingModal({
  isOpen,
  onClose,
  title,
  subtitle,
  entityName,
  entityAvatar,
  type,
  onSubmit
}: RatingModalProps) {
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [review, setReview] = useState('');
  const [tipAmount, setTipAmount] = useState<number>(type === 'ride' ? 3.0 : 0);

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[999] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="w-full max-w-md bg-neutral-900 border border-neutral-800 rounded-2xl shadow-2xl p-6 text-neutral-100 relative"
        >
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-neutral-400 hover:text-white p-1 rounded-lg"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex flex-col items-center text-center">
            {entityAvatar ? (
              <img
                src={entityAvatar}
                alt={entityName}
                className="w-16 h-16 rounded-full object-cover border-2 border-blue-500 shadow-lg mb-3"
              />
            ) : (
              <div className="w-16 h-16 rounded-full bg-blue-600/20 border-2 border-blue-500 text-blue-400 flex items-center justify-center mb-3">
                <ThumbsUp className="w-8 h-8" />
              </div>
            )}

            <h3 className="text-lg font-bold text-white">{title}</h3>
            <p className="text-xs text-neutral-400 mt-0.5">{subtitle}</p>

            {/* Star Rating Select */}
            <div className="flex items-center gap-2 my-5">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setRating(star)}
                  onMouseEnter={() => setHoverRating(star)}
                  onMouseLeave={() => setHoverRating(0)}
                  className="p-1 transition-transform hover:scale-110"
                >
                  <Star
                    className={`w-8 h-8 ${
                      (hoverRating || rating) >= star
                        ? 'fill-amber-400 text-amber-400'
                        : 'text-neutral-600'
                    } transition-colors`}
                  />
                </button>
              ))}
            </div>

            {/* Gratuity Tip Selection (for Rides or Delivery) */}
            {(type === 'ride' || type === 'order') && (
              <div className="w-full mb-4 bg-neutral-950/60 p-3 rounded-xl border border-neutral-800">
                <div className="flex items-center justify-between text-xs font-semibold text-neutral-300 mb-2">
                  <span className="flex items-center gap-1.5">
                    <Heart className="w-3.5 h-3.5 text-rose-400" />
                    Add Driver / Courier Tip
                  </span>
                  <span className="text-emerald-400 font-bold">${tipAmount.toFixed(2)}</span>
                </div>
                <div className="grid grid-cols-4 gap-2">
                  {[0, 2.0, 3.5, 5.0].map((amt) => (
                    <button
                      key={amt}
                      type="button"
                      onClick={() => setTipAmount(amt)}
                      className={`py-1.5 text-xs font-semibold rounded-lg border transition-all ${
                        tipAmount === amt
                          ? 'bg-blue-600 border-blue-500 text-white shadow-sm'
                          : 'bg-neutral-900 border-neutral-700 text-neutral-300 hover:bg-neutral-800'
                      }`}
                    >
                      {amt === 0 ? 'No Tip' : `+$${amt}`}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Feedback textarea */}
            <div className="w-full text-left">
              <label className="text-xs font-semibold text-neutral-300 block mb-1.5">
                Share your feedback (Optional)
              </label>
              <textarea
                value={review}
                onChange={(e) => setReview(e.target.value)}
                placeholder="What went well? How was the service, timing and communication?"
                rows={3}
                className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-3 py-2 text-xs text-neutral-100 placeholder-neutral-500 focus:outline-none focus:border-blue-500 transition-colors resize-none"
              />
            </div>

            {/* Submit button */}
            <button
              onClick={() => {
                onSubmit(rating, review, tipAmount);
                onClose();
              }}
              className="w-full mt-4 bg-blue-600 hover:bg-blue-500 text-white font-bold py-3 px-4 rounded-xl text-xs transition-colors flex items-center justify-center gap-2 shadow-lg shadow-blue-600/30"
            >
              <ShieldCheck className="w-4 h-4" />
              Submit Rating & Feedback
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
