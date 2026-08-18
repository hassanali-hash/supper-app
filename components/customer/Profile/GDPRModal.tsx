'use client';

import React, { useState } from 'react';
import { useAppState } from '@/lib/state-context';
import {
  X,
  ShieldCheck,
  Download,
  Trash2,
  Lock,
  FileSpreadsheet,
  CheckCircle2,
  Info,
  AlertTriangle
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface GDPRModalProps {
  onClose: () => void;
}

export function GDPRModal({ onClose }: GDPRModalProps) {
  const { showToast } = useAppState();

  const [shareAnalytics, setShareAnalytics] = useState(true);
  const [shareLocation, setShareLocation] = useState(true);
  const [marketingEmail, setMarketingEmail] = useState(false);
  const [isExporting, setIsExporting] = useState(false);

  const handleExportData = () => {
    setIsExporting(true);
    setTimeout(() => {
      setIsExporting(false);
      showToast('GDPR Archive Generated', 'Download link for encrypted ZIP package sent to email.', 'success');
    }, 1500);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="w-full max-w-md bg-neutral-900 border border-neutral-800 rounded-3xl shadow-2xl overflow-hidden text-neutral-100 flex flex-col"
        >
          {/* Header */}
          <div className="p-4 border-b border-neutral-800 flex items-center justify-between bg-neutral-950/90 shrink-0">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-blue-400" />
              <div>
                <h2 className="text-sm font-bold text-white">Privacy & GDPR Rights Center</h2>
                <p className="text-[10px] text-neutral-400">CCPA / GDPR / ISO 27701 Compliant</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="text-neutral-400 hover:text-white p-1.5 rounded-lg hover:bg-neutral-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Body */}
          <div className="p-5 space-y-4 text-xs">
            {/* Consent Toggles */}
            <div className="space-y-3">
              <h3 className="font-bold text-white uppercase text-[10px] tracking-wider">
                Granular Data Consents
              </h3>

              <div className="bg-neutral-950/60 border border-neutral-800 rounded-2xl p-3.5 space-y-3">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="font-bold text-white block">Precise Location Geofencing</span>
                    <span className="text-[10px] text-neutral-400">Used for driver dispatch and accurate store ETAs</span>
                  </div>
                  <input
                    type="checkbox"
                    checked={shareLocation}
                    onChange={(e) => setShareLocation(e.target.checked)}
                    className="w-4 h-4 rounded accent-blue-600 cursor-pointer"
                  />
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-neutral-800/80">
                  <div>
                    <span className="font-bold text-white block">Product Analytics & Telemetry</span>
                    <span className="text-[10px] text-neutral-400">Anonymized telemetry to optimize performance</span>
                  </div>
                  <input
                    type="checkbox"
                    checked={shareAnalytics}
                    onChange={(e) => setShareAnalytics(e.target.checked)}
                    className="w-4 h-4 rounded accent-blue-600 cursor-pointer"
                  />
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-neutral-800/80">
                  <div>
                    <span className="font-bold text-white block">Promotional Communications</span>
                    <span className="text-[10px] text-neutral-400">Personalized VIP offers & discount codes</span>
                  </div>
                  <input
                    type="checkbox"
                    checked={marketingEmail}
                    onChange={(e) => setMarketingEmail(e.target.checked)}
                    className="w-4 h-4 rounded accent-blue-600 cursor-pointer"
                  />
                </div>
              </div>
            </div>

            {/* Data Portability */}
            <div className="space-y-2 pt-2 border-t border-neutral-800">
              <h3 className="font-bold text-white uppercase text-[10px] tracking-wider">
                Article 20 Data Portability
              </h3>
              <p className="text-[11px] text-neutral-400">
                Request a complete export archive of all your order records, ride telemetry, wallet transactions, and customer profile details.
              </p>
              <button
                onClick={handleExportData}
                disabled={isExporting}
                className="w-full bg-neutral-800 hover:bg-neutral-700 text-white font-bold py-2.5 px-4 rounded-xl flex items-center justify-center gap-2 transition-colors"
              >
                {isExporting ? (
                  <>
                    <div className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    <span>Compiling JSON/CSV archive...</span>
                  </>
                ) : (
                  <>
                    <Download className="w-4 h-4 text-blue-400" />
                    <span>Download Full Account Archive (.ZIP)</span>
                  </>
                )}
              </button>
            </div>

            {/* Right to Erasure */}
            <div className="bg-rose-950/20 border border-rose-900/40 rounded-2xl p-3.5 space-y-2 pt-3">
              <div className="flex items-center gap-1.5 text-rose-400 font-bold">
                <AlertTriangle className="w-4 h-4" />
                <span>Right to Erasure (Article 17)</span>
              </div>
              <p className="text-[11px] text-neutral-400">
                Permanently purge your account, payment tokens, and ride histories across all 4 super app verticals.
              </p>
              <button
                onClick={() => showToast('Deletion Request Registered', 'Account scheduled for safe purge after 30 days retention cooling period.', 'warning')}
                className="text-xs text-rose-400 hover:text-rose-300 font-bold underline cursor-pointer pt-1 block"
              >
                Request Permanent Account Deletion →
              </button>
            </div>
          </div>

          <div className="p-4 bg-neutral-950 border-t border-neutral-800">
            <button
              onClick={() => {
                showToast('Privacy Preferences Saved', 'Consent configuration updated in trust ledger.', 'success');
                onClose();
              }}
              className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-3 rounded-xl text-xs transition-colors"
            >
              Save Privacy Settings
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
