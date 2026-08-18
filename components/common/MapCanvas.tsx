'use client';

import React, { useState, useEffect } from 'react';
import { MapPin, Navigation, Car, Shield, Compass, ZoomIn, ZoomOut, RotateCcw } from 'lucide-react';
import { motion } from 'motion/react';

interface MapCanvasProps {
  originName?: string;
  destinationName?: string;
  driverName?: string;
  driverPlate?: string;
  etaMinutes?: number;
  statusText?: string;
  showSurge?: boolean;
  className?: string;
  showDrivers?: boolean;
}

export function MapCanvas({
  originName = '500 Howard Street, SOMA',
  destinationName = 'San Francisco International Airport (SFO)',
  driverName = 'Michael Hastings',
  driverPlate = '8XYZ90',
  etaMinutes = 3,
  statusText = 'Driver is en route to pickup',
  className = 'h-72',
  showDrivers = true
}: MapCanvasProps) {
  const [driverProgress, setDriverProgress] = useState(0.25);
  const [pulse, setPulse] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setDriverProgress((prev) => (prev >= 0.85 ? 0.25 : prev + 0.05));
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className={`relative w-full overflow-hidden rounded-2xl bg-neutral-900 border border-neutral-800 ${className} select-none`}>
      {/* SVG Map Canvas Grid & Roads */}
      <svg className="absolute inset-0 w-full h-full object-cover" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="grid-pattern" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#262626" strokeWidth="0.8" />
          </pattern>
          <linearGradient id="route-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#3b82f6" />
            <stop offset="50%" stopColor="#6366f1" />
            <stop offset="100%" stopColor="#10b981" />
          </linearGradient>
        </defs>

        {/* Base Grid */}
        <rect width="100%" height="100%" fill="#171717" />
        <rect width="100%" height="100%" fill="url(#grid-pattern)" />

        {/* City Blocks and Water Features */}
        <path d="M -50 200 Q 150 240 300 180 T 800 220 L 800 400 L -50 400 Z" fill="#1e293b" opacity="0.4" />
        <rect x="30" y="30" width="140" height="90" rx="12" fill="#262626" opacity="0.6" />
        <rect x="200" y="40" width="180" height="80" rx="12" fill="#262626" opacity="0.6" />
        <rect x="420" y="20" width="190" height="110" rx="12" fill="#262626" opacity="0.6" />
        <rect x="50" y="160" width="120" height="120" rx="12" fill="#262626" opacity="0.6" />
        <rect x="220" y="150" width="160" height="130" rx="12" fill="#262626" opacity="0.6" />

        {/* Secondary Roads */}
        <path d="M 0 80 L 800 80" stroke="#334155" strokeWidth="4" opacity="0.7" />
        <path d="M 0 140 L 800 140" stroke="#334155" strokeWidth="3" opacity="0.5" />
        <path d="M 0 220 L 800 220" stroke="#334155" strokeWidth="5" opacity="0.6" />
        <path d="M 180 0 L 180 400" stroke="#334155" strokeWidth="4" opacity="0.6" />
        <path d="M 400 0 L 400 400" stroke="#334155" strokeWidth="6" opacity="0.8" />
        <path d="M 640 0 L 640 400" stroke="#334155" strokeWidth="4" opacity="0.6" />

        {/* Express Highway Route */}
        <path
          d="M 120 70 C 220 70, 240 180, 400 180 S 550 240, 680 240"
          fill="none"
          stroke="#1e3a8a"
          strokeWidth="8"
          strokeLinecap="round"
          opacity="0.6"
        />
        <path
          d="M 120 70 C 220 70, 240 180, 400 180 S 550 240, 680 240"
          fill="none"
          stroke="url(#route-gradient)"
          strokeWidth="4"
          strokeLinecap="round"
          strokeDasharray="6 4"
        />
      </svg>

      {/* Simulated Live Surrounding Drivers */}
      {showDrivers && (
        <>
          <div className="absolute top-[25%] left-[28%] flex items-center justify-center">
            <div className="w-7 h-7 rounded-full bg-neutral-900/90 border border-neutral-600 flex items-center justify-center text-neutral-300 shadow-md transform -rotate-45">
              <Car className="w-4 h-4 text-blue-400" />
            </div>
          </div>
          <div className="absolute top-[62%] left-[45%] flex items-center justify-center">
            <div className="w-7 h-7 rounded-full bg-neutral-900/90 border border-neutral-600 flex items-center justify-center text-neutral-300 shadow-md transform rotate-12">
              <Car className="w-4 h-4 text-blue-400" />
            </div>
          </div>
          <div className="absolute top-[18%] left-[72%] flex items-center justify-center">
            <div className="w-7 h-7 rounded-full bg-neutral-900/90 border border-neutral-600 flex items-center justify-center text-neutral-300 shadow-md transform rotate-90">
              <Car className="w-4 h-4 text-emerald-400" />
            </div>
          </div>
        </>
      )}

      {/* Pickup Location Pin (Origin) */}
      <div className="absolute top-[20%] left-[15%] -translate-x-1/2 -translate-y-1/2 z-10 flex flex-col items-center">
        <div className="relative">
          <div className="w-8 h-8 rounded-full bg-blue-500/20 border-2 border-blue-500 flex items-center justify-center shadow-lg shadow-blue-500/40">
            <div className="w-3 h-3 rounded-full bg-blue-500 animate-ping absolute" />
            <div className="w-3 h-3 rounded-full bg-blue-500" />
          </div>
        </div>
        <span className="mt-1 bg-neutral-900/90 border border-neutral-700 text-white font-semibold text-[10px] px-2 py-0.5 rounded shadow-md whitespace-nowrap">
          Pickup: {originName.split(',')[0]}
        </span>
      </div>

      {/* Destination Pin */}
      <div className="absolute top-[68%] left-[82%] -translate-x-1/2 -translate-y-1/2 z-10 flex flex-col items-center">
        <div className="w-8 h-8 rounded-full bg-emerald-500/20 border-2 border-emerald-500 flex items-center justify-center shadow-lg shadow-emerald-500/40">
          <MapPin className="w-4 h-4 text-emerald-400" />
        </div>
        <span className="mt-1 bg-neutral-900/90 border border-neutral-700 text-white font-semibold text-[10px] px-2 py-0.5 rounded shadow-md whitespace-nowrap">
          Drop: {destinationName.split(',')[0]}
        </span>
      </div>

      {/* Animated Driver Vehicle on Path */}
      <motion.div
        className="absolute z-20"
        style={{
          top: `${20 + driverProgress * 48}%`,
          left: `${15 + driverProgress * 67}%`,
          transform: 'translate(-50%, -50%)'
        }}
        animate={{ scale: [1, 1.06, 1] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="relative flex flex-col items-center">
          <div className="w-10 h-10 rounded-full bg-blue-600 text-white border-2 border-white flex items-center justify-center shadow-xl shadow-blue-600/50">
            <Car className="w-5 h-5" />
          </div>
          <div className="mt-1 bg-blue-950/90 border border-blue-500/60 text-blue-200 text-[10px] font-bold px-2 py-0.5 rounded shadow-md flex items-center gap-1">
            <span>{driverPlate}</span>
            <span className="text-emerald-400">• {etaMinutes}m</span>
          </div>
        </div>
      </motion.div>

      {/* Map Control Buttons */}
      <div className="absolute top-3 right-3 z-30 flex flex-col gap-1.5 bg-neutral-900/90 border border-neutral-800 p-1 rounded-xl shadow-lg backdrop-blur-md">
        <button className="p-1.5 text-neutral-300 hover:text-white hover:bg-neutral-800 rounded-lg transition-colors">
          <ZoomIn className="w-4 h-4" />
        </button>
        <button className="p-1.5 text-neutral-300 hover:text-white hover:bg-neutral-800 rounded-lg transition-colors">
          <ZoomOut className="w-4 h-4" />
        </button>
        <button className="p-1.5 text-neutral-300 hover:text-white hover:bg-neutral-800 rounded-lg transition-colors">
          <Compass className="w-4 h-4" />
        </button>
      </div>

      {/* Live Status Overlay Header */}
      <div className="absolute bottom-3 left-3 right-3 z-30 bg-neutral-950/90 border border-neutral-800/90 backdrop-blur-md p-2.5 rounded-xl flex items-center justify-between text-xs">
        <div className="flex items-center gap-2">
          <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
          <div>
            <p className="font-semibold text-white tracking-tight">{statusText}</p>
            <p className="text-[11px] text-neutral-400">Driver: {driverName} • {driverPlate}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <div className="bg-blue-500/20 border border-blue-500/40 text-blue-400 text-[11px] font-bold px-2 py-1 rounded-md">
            ETA {etaMinutes} MINS
          </div>
        </div>
      </div>
    </div>
  );
}
