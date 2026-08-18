'use client';

import React, { useState } from 'react';
import { useAppState } from '@/lib/state-context';
import {
  X,
  ShieldCheck,
  CheckCircle2,
  Lock,
  Camera,
  UploadCloud,
  FileText,
  UserCheck,
  Sparkles,
  ArrowRight,
  ArrowLeft,
  AlertCircle,
  Scan
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface KYCFlowModalProps {
  onClose: () => void;
}

export function KYCFlowModal({ onClose }: KYCFlowModalProps) {
  const { user, submitKYC, showToast } = useAppState();

  const [step, setStep] = useState<number>(1);
  const [docType, setDocType] = useState<'passport' | 'drivers_license' | 'national_id'>('passport');
  const [docNumber, setDocNumber] = useState('N99281744A');
  const [fullName, setFullName] = useState(user.name);
  const [dob, setDob] = useState('1994-06-15');
  const [nationality, setNationality] = useState('United States');
  const [ssnLast4, setSsnLast4] = useState('8812');
  const [isLivenessScanning, setIsLivenessScanning] = useState(false);
  const [livenessPassed, setLivenessPassed] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const totalSteps = 5;

  const handleStartLivenessScan = () => {
    setIsLivenessScanning(true);
    setTimeout(() => {
      setIsLivenessScanning(false);
      setLivenessPassed(true);
      showToast('Biometric Liveness Confirmed', '3D facial geometry passed anti-spoofing checks.', 'success');
    }, 2200);
  };

  const handleFinalSubmit = () => {
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      submitKYC(docType, docNumber, {
        fullName,
        dob,
        nationality,
        address: '742 Evergreen Terrace, San Francisco, CA'
      });
      onClose();
    }, 1500);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="w-full max-w-lg bg-neutral-900 border border-neutral-800 rounded-3xl shadow-2xl overflow-hidden text-neutral-100 max-h-[92vh] flex flex-col"
        >
          {/* Header */}
          <div className="p-4 border-b border-neutral-800 flex items-center justify-between bg-neutral-950/90 shrink-0">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-sm font-bold text-white">Identity Verification (KYC / AML)</h2>
                <p className="text-[10px] text-neutral-400">Tier 2 Enterprise Compliance • Encrypted Vault</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="text-neutral-400 hover:text-white p-1.5 rounded-lg hover:bg-neutral-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Stepper Progress Bar */}
          <div className="bg-neutral-950 px-5 py-3 border-b border-neutral-800/80 flex items-center justify-between">
            <div className="flex items-center gap-2">
              {[1, 2, 3, 4, 5].map((s) => (
                <div
                  key={s}
                  className={`h-1.5 rounded-full transition-all ${
                    s === step
                      ? 'w-8 bg-blue-500'
                      : s < step
                      ? 'w-5 bg-emerald-500'
                      : 'w-4 bg-neutral-800'
                  }`}
                />
              ))}
            </div>
            <span className="text-[11px] font-bold text-neutral-400">
              Step {step} of {totalSteps}
            </span>
          </div>

          {/* Scrollable Step Body */}
          <div className="p-6 overflow-y-auto flex-1 space-y-4">
            {/* STEP 1: Overview & Tier Perks */}
            {step === 1 && (
              <div className="space-y-4">
                <div className="text-center space-y-2">
                  <div className="w-16 h-16 rounded-3xl bg-blue-600/20 text-blue-400 border border-blue-500/30 mx-auto flex items-center justify-center">
                    <UserCheck className="w-8 h-8" />
                  </div>
                  <h3 className="text-base font-bold text-white">Upgrade to Tier 2 Verified Account</h3>
                  <p className="text-xs text-neutral-400 max-w-sm mx-auto leading-relaxed">
                    Complete our automated 2-minute identity verification to unlock higher transaction limits and enhanced enterprise privileges.
                  </p>
                </div>

                <div className="bg-neutral-950/80 border border-neutral-800 rounded-2xl p-4 space-y-2.5 text-xs">
                  <h4 className="font-bold text-white uppercase text-[10px] tracking-wider">
                    Tier 2 Verified Benefits:
                  </h4>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-neutral-300">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                      <span>Wallet Limit increased from $2,500 to <strong>$50,000 / month</strong></span>
                    </div>
                    <div className="flex items-center gap-2 text-neutral-300">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                      <span>Unlimited instant P2P transfers and bank withdrawals</span>
                    </div>
                    <div className="flex items-center gap-2 text-neutral-300">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                      <span>Direct corporate invoicing & unified expense export</span>
                    </div>
                    <div className="flex items-center gap-2 text-neutral-300">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                      <span>Priority dispatch for DriveMond rides and pro technicians</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* STEP 2: Legal Personal Information */}
            {step === 2 && (
              <div className="space-y-3.5">
                <h3 className="text-xs font-bold text-white uppercase tracking-wider">
                  1. Personal & Legal Details
                </h3>

                <div>
                  <label className="text-[10px] font-bold text-neutral-400 uppercase">Full Legal Name (as on ID)</label>
                  <input
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-blue-500 mt-1"
                  />
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  <div>
                    <label className="text-[10px] font-bold text-neutral-400 uppercase">Date of Birth</label>
                    <input
                      type="date"
                      value={dob}
                      onChange={(e) => setDob(e.target.value)}
                      className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-blue-500 mt-1"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-bold text-neutral-400 uppercase">Nationality</label>
                    <input
                      type="text"
                      value={nationality}
                      onChange={(e) => setNationality(e.target.value)}
                      className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-blue-500 mt-1"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-[10px] font-bold text-neutral-400 uppercase">Tax ID / SSN Last 4 Digits</label>
                  <input
                    type="password"
                    maxLength={4}
                    value={ssnLast4}
                    onChange={(e) => setSsnLast4(e.target.value)}
                    placeholder="••••"
                    className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-blue-500 mt-1"
                  />
                </div>
              </div>
            )}

            {/* STEP 3: Document Type Selection */}
            {step === 3 && (
              <div className="space-y-3.5">
                <h3 className="text-xs font-bold text-white uppercase tracking-wider">
                  2. Select Government-Issued Document
                </h3>

                <div className="space-y-2">
                  {[
                    { id: 'passport', label: 'International Passport', desc: 'Fastest verification via biometric chip' },
                    { id: 'drivers_license', label: "Driver's License", desc: 'State-issued photo driving permit' },
                    { id: 'national_id', label: 'National ID Card', desc: 'Government identity smartcard' },
                  ].map((d) => {
                    const isSelected = docType === d.id;
                    return (
                      <div
                        key={d.id}
                        onClick={() => setDocType(d.id as any)}
                        className={`cursor-pointer p-3.5 rounded-2xl border transition-all flex items-center justify-between ${
                          isSelected
                            ? 'bg-blue-600/10 border-blue-500 text-white'
                            : 'bg-neutral-950/60 border-neutral-800 text-neutral-300 hover:border-neutral-700'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-lg bg-neutral-800 text-neutral-300 flex items-center justify-center">
                            <FileText className="w-4 h-4" />
                          </div>
                          <div>
                            <div className="text-xs font-bold text-white">{d.label}</div>
                            <div className="text-[10px] text-neutral-400">{d.desc}</div>
                          </div>
                        </div>
                        {isSelected && <CheckCircle2 className="w-4 h-4 text-blue-400" />}
                      </div>
                    );
                  })}
                </div>

                <div>
                  <label className="text-[10px] font-bold text-neutral-400 uppercase">Document Number</label>
                  <input
                    type="text"
                    value={docNumber}
                    onChange={(e) => setDocNumber(e.target.value)}
                    className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-blue-500 mt-1 uppercase"
                  />
                </div>
              </div>
            )}

            {/* STEP 4: Document Photo Upload Simulator */}
            {step === 4 && (
              <div className="space-y-3.5">
                <h3 className="text-xs font-bold text-white uppercase tracking-wider">
                  3. Capture Document Photo
                </h3>

                <div className="border-2 border-dashed border-neutral-700 rounded-2xl p-6 text-center space-y-2 bg-neutral-950/50">
                  <div className="w-12 h-12 rounded-2xl bg-blue-600/20 text-blue-400 mx-auto flex items-center justify-center">
                    <UploadCloud className="w-6 h-6" />
                  </div>
                  <div className="text-xs font-bold text-white">
                    Passport Front Page Scanned
                  </div>
                  <p className="text-[10px] text-neutral-400">
                    High resolution • OCR extracted MRZ checksum valid
                  </p>

                  <div className="pt-2">
                    <span className="inline-flex items-center gap-1.5 bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-[10px] font-bold px-3 py-1 rounded-full">
                      <CheckCircle2 className="w-3 h-3" />
                      Document Image Verified (Ready)
                    </span>
                  </div>
                </div>
              </div>
            )}

            {/* STEP 5: Live 3D Facial Liveness Analysis */}
            {step === 5 && (
              <div className="space-y-4">
                <div className="text-center space-y-1">
                  <h3 className="text-xs font-bold text-white uppercase tracking-wider">
                    4. Biometric 3D Liveness Check
                  </h3>
                  <p className="text-[11px] text-neutral-400">
                    Position your face within the frame to verify live presence.
                  </p>
                </div>

                {/* Simulated Camera Viewfinder */}
                <div className="relative h-64 rounded-3xl bg-neutral-950 border-2 border-neutral-700 overflow-hidden flex items-center justify-center">
                  <img
                    src={user.avatar}
                    alt={user.name}
                    className="w-full h-full object-cover filter grayscale contrast-125 opacity-70"
                  />

                  {/* Oval Face Guide */}
                  <div className={`absolute w-36 h-48 rounded-[50%] border-2 transition-all ${
                    livenessPassed
                      ? 'border-emerald-400 shadow-[0_0_20px_rgba(52,211,153,0.4)]'
                      : isLivenessScanning
                      ? 'border-blue-400 animate-pulse shadow-[0_0_20px_rgba(59,130,246,0.4)]'
                      : 'border-neutral-500 border-dashed'
                  }`} />

                  {/* Scanning Laser Line */}
                  {isLivenessScanning && (
                    <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-blue-400 to-transparent animate-bounce" />
                  )}

                  {/* Status Overlay */}
                  <div className="absolute bottom-3 left-4 right-4 bg-black/80 backdrop-blur-md px-3 py-1.5 rounded-xl text-center">
                    {livenessPassed ? (
                      <span className="text-xs text-emerald-400 font-bold flex items-center justify-center gap-1.5">
                        <CheckCircle2 className="w-4 h-4" /> 3D Liveness Verified & Matched
                      </span>
                    ) : isLivenessScanning ? (
                      <span className="text-xs text-blue-400 font-bold animate-pulse flex items-center justify-center gap-1.5">
                        <Scan className="w-4 h-4 animate-spin" /> Analyzing 128 Facial Keypoints...
                      </span>
                    ) : (
                      <span className="text-xs text-neutral-300 font-medium">
                        Look straight into camera
                      </span>
                    )}
                  </div>
                </div>

                {!livenessPassed && (
                  <button
                    onClick={handleStartLivenessScan}
                    disabled={isLivenessScanning}
                    className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-2.5 rounded-xl text-xs flex items-center justify-center gap-2 shadow-md transition-colors"
                  >
                    <Camera className="w-4 h-4" />
                    <span>{isLivenessScanning ? 'Scanning...' : 'Start Liveness Verification'}</span>
                  </button>
                )}
              </div>
            )}
          </div>

          {/* Footer Controls */}
          <div className="p-4 bg-neutral-950 border-t border-neutral-800 shrink-0 flex items-center justify-between gap-3">
            {step > 1 ? (
              <button
                onClick={() => setStep((s) => s - 1)}
                className="bg-neutral-900 hover:bg-neutral-800 border border-neutral-700 text-neutral-300 font-semibold py-3 px-4 rounded-xl text-xs flex items-center gap-1 transition-colors"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Back</span>
              </button>
            ) : (
              <div />
            )}

            {step < totalSteps ? (
              <button
                onClick={() => setStep((s) => s + 1)}
                className="bg-blue-600 hover:bg-blue-500 text-white font-bold py-3 px-6 rounded-xl text-xs flex items-center gap-1.5 shadow-md transition-colors"
              >
                <span>Continue</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            ) : (
              <button
                onClick={handleFinalSubmit}
                disabled={!livenessPassed || isSubmitting}
                className="bg-emerald-600 hover:bg-emerald-500 disabled:bg-emerald-950 text-white font-bold py-3 px-6 rounded-xl text-xs flex items-center gap-2 shadow-lg shadow-emerald-600/30 transition-all"
              >
                {isSubmitting ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    <span>Executing AML Sanction Screen...</span>
                  </>
                ) : (
                  <>
                    <Lock className="w-4 h-4" />
                    <span>Submit & Activate Tier 2</span>
                  </>
                )}
              </button>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
