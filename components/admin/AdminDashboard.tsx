'use client';

import React, { useState } from 'react';
import { useAppState } from '@/lib/state-context';
import {
  LayoutDashboard,
  Store as StoreIcon,
  Car,
  Wrench,
  Wallet,
  ShieldCheck,
  FileText,
  Users,
  Activity,
  DollarSign,
  TrendingUp,
  Clock,
  CheckCircle2,
  AlertTriangle,
  RefreshCw,
  Search,
  SlidersHorizontal,
  Download,
  Filter,
  Eye,
  Check,
  X,
  Server,
  Database,
  Lock,
  Cpu,
  Zap,
  Globe,
  Sparkles
} from 'lucide-react';

type AdminSection = 'overview' | 'marketplace' | 'rides' | 'services' | 'wallet' | 'security_infra' | 'audit_logs';

export function AdminDashboard() {
  const {
    stores,
    serviceProviders,
    orders,
    rides,
    auditLogs,
    adminUsers,
    supportTickets,
    showToast
  } = useAppState();

  const [activeTab, setActiveTab] = useState<AdminSection>('overview');
  const [searchQuery, setSearchQuery] = useState('');
  const [isSimulatingBackup, setIsSimulatingBackup] = useState(false);
  const [isSimulatingFailover, setIsSimulatingFailover] = useState(false);

  const adminKPIs = {
    gmv: '$1,840,000.00',
    marketplaceOrders: 14920,
    activeRides: 842,
    walletVolume: '$4,210,000.00'
  };

  const navItems: { id: AdminSection; label: string; icon: React.ElementType; badge?: string }[] = [
    { id: 'overview', label: 'Ecosystem Pulse', icon: LayoutDashboard },
    { id: 'marketplace', label: '6amMart Commerce', icon: StoreIcon, badge: '6 Stores' },
    { id: 'rides', label: 'DriveMond Mobility', icon: Car, badge: '842 Fleet' },
    { id: 'services', label: 'Demandium Services', icon: Wrench, badge: '4 Masters' },
    { id: 'wallet', label: '6Cash & Settlement', icon: Wallet, badge: '$4.2M Vol' },
    { id: 'security_infra', label: 'Security & DevOps', icon: Server, badge: '99.99%' },
    { id: 'audit_logs', label: 'Audit Trail & Logs', icon: FileText },
  ];

  const handleTriggerBackup = () => {
    setIsSimulatingBackup(true);
    setTimeout(() => {
      setIsSimulatingBackup(false);
      showToast('Automated Snapshot Complete', 'Encrypted cross-region snapshot (Postgres & Firestore) generated: snap-20260818-prod.', 'success');
    }, 1800);
  };

  const handleTriggerFailover = () => {
    setIsSimulatingFailover(true);
    setTimeout(() => {
      setIsSimulatingFailover(false);
      showToast('DR Chaos Simulation Succeeded', 'Primary us-west1 simulated outage; secondary us-east1 active in 410ms with 0 data loss.', 'success');
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100 flex flex-col md:flex-row">
      {/* Sidebar Navigation */}
      <aside className="w-full md:w-64 bg-neutral-900 border-r border-neutral-800 p-4 shrink-0 flex flex-col justify-between">
        <div className="space-y-6">
          {/* Brand Header */}
          <div className="flex items-center gap-3 px-2">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-white font-black text-sm shadow-xl shadow-blue-600/30">
              N1
            </div>
            <div>
              <h1 className="text-sm font-bold text-white tracking-tight">N1 Control Center</h1>
              <span className="text-[10px] text-emerald-400 font-mono flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                Production Enterprise
              </span>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id);
                  }}
                  className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                    isActive
                      ? 'bg-blue-600 text-white shadow-md shadow-blue-600/30'
                      : 'text-neutral-400 hover:text-white hover:bg-neutral-800/60'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <Icon className="w-4 h-4" />
                    <span>{item.label}</span>
                  </div>
                  {item.badge && (
                    <span className={`text-[9px] font-bold px-1.5 py-0.2 rounded ${
                      isActive ? 'bg-white/20 text-white' : 'bg-neutral-800 text-neutral-400'
                    }`}>
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* System Health Status Footer */}
        <div className="bg-neutral-950/80 border border-neutral-800 rounded-2xl p-3 space-y-2 mt-4">
          <div className="flex items-center justify-between text-[11px]">
            <span className="text-neutral-400">API Gateway Status</span>
            <span className="text-emerald-400 font-bold">Optimal (14ms)</span>
          </div>
          <div className="w-full h-1.5 rounded-full bg-neutral-800 overflow-hidden">
            <div className="w-full h-full bg-emerald-500 rounded-full" />
          </div>
          <div className="flex items-center justify-between text-[10px] text-neutral-500 font-mono">
            <span>v2.8.4-enterprise</span>
            <span>TLS 1.3 / mTLS</span>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 p-4 md:p-6 overflow-y-auto max-h-screen">
        {/* SECTION 1: OVERVIEW PULSE */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            {/* Header Banner */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h2 className="text-xl font-bold text-white tracking-tight">Super App Unified Operational Pulse</h2>
                <p className="text-xs text-neutral-400">
                  Cross-vertical telemetry spanning 6amMart, DriveMond, Demandium and 6Cash.
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => showToast('Sync Refreshed', 'Live telemetry reconciled across all shards.', 'info')}
                  className="bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 text-neutral-300 px-3 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>Sync Metrics</span>
                </button>
              </div>
            </div>

            {/* 4 Unified Executive KPI Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-4 space-y-2 shadow-md">
                <div className="flex items-center justify-between text-neutral-400">
                  <span className="text-xs font-bold uppercase tracking-wider">Gross Merchandise Value</span>
                  <DollarSign className="w-4 h-4 text-emerald-400" />
                </div>
                <div className="text-2xl font-black text-white">{adminKPIs.gmv}</div>
                <div className="flex items-center gap-1 text-[11px] text-emerald-400 font-bold">
                  <TrendingUp className="w-3 h-3" />
                  <span>+18.4% vs last period</span>
                </div>
              </div>

              <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-4 space-y-2 shadow-md">
                <div className="flex items-center justify-between text-neutral-400">
                  <span className="text-xs font-bold uppercase tracking-wider">Commerce Orders</span>
                  <StoreIcon className="w-4 h-4 text-blue-400" />
                </div>
                <div className="text-2xl font-black text-white">{adminKPIs.marketplaceOrders.toLocaleString()}</div>
                <span className="text-[11px] text-neutral-400">Across 6 merchant categories</span>
              </div>

              <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-4 space-y-2 shadow-md">
                <div className="flex items-center justify-between text-neutral-400">
                  <span className="text-xs font-bold uppercase tracking-wider">Active Ride Fleet</span>
                  <Car className="w-4 h-4 text-purple-400" />
                </div>
                <div className="text-2xl font-black text-white">{adminKPIs.activeRides} Drivers</div>
                <span className="text-[11px] text-purple-400 font-semibold">98.2% on-time dispatch</span>
              </div>

              <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-4 space-y-2 shadow-md">
                <div className="flex items-center justify-between text-neutral-400">
                  <span className="text-xs font-bold uppercase tracking-wider">6Cash Volume</span>
                  <Wallet className="w-4 h-4 text-amber-400" />
                </div>
                <div className="text-2xl font-black text-white">{adminKPIs.walletVolume}</div>
                <span className="text-[11px] text-amber-400 font-semibold">0.00% fraud chargeback</span>
              </div>
            </div>

            {/* Vertical Revenue Distribution & Active Operations */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {/* Revenue Matrix */}
              <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-5 space-y-4 shadow-md">
                <h3 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
                  <Activity className="w-4 h-4 text-blue-400" />
                  Ecosystem Revenue Breakdown
                </h3>

                <div className="space-y-3">
                  <div>
                    <div className="flex justify-between text-xs font-semibold mb-1">
                      <span className="text-neutral-300">6amMart Food & Commerce (15% take-rate)</span>
                      <span className="text-white font-bold">$740,000 (40.2%)</span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-neutral-950 overflow-hidden">
                      <div className="bg-amber-500 h-full w-[40.2%]" />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-xs font-semibold mb-1">
                      <span className="text-neutral-300">DriveMond Mobility & Parcels (18% commission)</span>
                      <span className="text-white font-bold">$510,000 (27.7%)</span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-neutral-950 overflow-hidden">
                      <div className="bg-blue-500 h-full w-[27.7%]" />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-xs font-semibold mb-1">
                      <span className="text-neutral-300">Demandium Pro Services (12% platform fee)</span>
                      <span className="text-white font-bold">$380,000 (20.6%)</span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-neutral-950 overflow-hidden">
                      <div className="bg-purple-500 h-full w-[20.6%]" />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-xs font-semibold mb-1">
                      <span className="text-neutral-300">6Cash Interbank & Card Processing Fees</span>
                      <span className="text-white font-bold">$210,000 (11.5%)</span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-neutral-950 overflow-hidden">
                      <div className="bg-emerald-500 h-full w-[11.5%]" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Real-time Order & Ride Dispatch Monitor */}
              <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-5 space-y-4 shadow-md">
                <h3 className="text-xs font-bold text-white uppercase tracking-wider flex items-center justify-between">
                  <span className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-emerald-400" />
                    Live Ecosystem Transactions
                  </span>
                  <span className="text-[10px] text-emerald-400 font-mono font-bold animate-pulse">
                    ● Real-Time Feed
                  </span>
                </h3>

                <div className="space-y-2 max-h-56 overflow-y-auto">
                  {orders.slice(0, 3).map((o) => (
                    <div key={o.id} className="bg-neutral-950/60 border border-neutral-800 p-2.5 rounded-xl flex items-center justify-between text-xs">
                      <div>
                        <span className="font-bold text-white">{o.storeName}</span>
                        <p className="text-[10px] text-neutral-400">Order #{o.id} • {o.items.length} items</p>
                      </div>
                      <div className="text-right">
                        <span className="font-extrabold text-blue-400">${o.total.toFixed(2)}</span>
                        <span className="text-[9px] block text-emerald-400 uppercase font-bold">{o.status}</span>
                      </div>
                    </div>
                  ))}

                  {rides.map((r) => (
                    <div key={r.id} className="bg-neutral-950/60 border border-neutral-800 p-2.5 rounded-xl flex items-center justify-between text-xs">
                      <div>
                        <span className="font-bold text-white">DriveMond • {r.vehicle.name}</span>
                        <p className="text-[10px] text-neutral-400">Driver: {r.driver?.name}</p>
                      </div>
                      <div className="text-right">
                        <span className="font-extrabold text-purple-400">${r.fare.toFixed(2)}</span>
                        <span className="text-[9px] block text-blue-400 uppercase font-bold">{r.status}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* SECTION 2: 6amMart COMMERCE MANAGEMENT */}
        {activeTab === 'marketplace' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-lg font-bold text-white">6amMart Multi-Vendor Commerce Directory</h2>
                <p className="text-xs text-neutral-400">Manage approved merchant listings, menus, delivery radius & commissions.</p>
              </div>
              <button
                onClick={() => showToast('Merchant Onboarding', 'Opened multi-vendor store onboarding wizard.', 'info')}
                className="bg-blue-600 hover:bg-blue-500 text-white font-bold px-3.5 py-2 rounded-xl text-xs flex items-center gap-1.5 transition-colors shadow-md"
              >
                <span>+ Add Merchant Partner</span>
              </button>
            </div>

            <div className="bg-neutral-900 border border-neutral-800 rounded-2xl overflow-hidden shadow-md">
              <table className="w-full text-left text-xs">
                <thead className="bg-neutral-950/80 border-b border-neutral-800 text-neutral-400 uppercase text-[10px] font-bold tracking-wider">
                  <tr>
                    <th className="p-3.5">Store / Merchant</th>
                    <th className="p-3.5">Category</th>
                    <th className="p-3.5">Rating / Reviews</th>
                    <th className="p-3.5">Delivery Fee</th>
                    <th className="p-3.5">Commission</th>
                    <th className="p-3.5">Status</th>
                    <th className="p-3.5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-800">
                  {stores.map((store) => (
                    <tr key={store.id} className="hover:bg-neutral-850/60 transition-colors">
                      <td className="p-3.5 flex items-center gap-3">
                        <img
                          src={store.logoImage}
                          alt={store.name}
                          className="w-9 h-9 rounded-lg object-cover border border-neutral-700"
                        />
                        <div>
                          <div className="font-bold text-white">{store.name}</div>
                          <div className="text-[10px] text-neutral-400">{store.subCategory}</div>
                        </div>
                      </td>
                      <td className="p-3.5 uppercase font-bold text-[10px] text-blue-400">
                        {store.category}
                      </td>
                      <td className="p-3.5 text-amber-400 font-bold">
                        ★ {store.rating} ({store.reviewsCount})
                      </td>
                      <td className="p-3.5 font-medium text-neutral-300">
                        {store.deliveryFee === 0 ? 'Free' : `$${store.deliveryFee.toFixed(2)}`}
                      </td>
                      <td className="p-3.5 font-bold text-emerald-400">
                        15.0%
                      </td>
                      <td className="p-3.5">
                        <span className="bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-[10px] font-bold px-2 py-0.5 rounded-full">
                          ACTIVE & OPEN
                        </span>
                      </td>
                      <td className="p-3.5 text-right">
                        <button
                          onClick={() => showToast('Store Config', `Viewing catalog config for ${store.name}`, 'info')}
                          className="bg-neutral-800 hover:bg-neutral-700 text-neutral-300 font-bold px-2.5 py-1 rounded-lg text-[11px] transition-colors"
                        >
                          Manage Catalog
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* SECTION 3: DRIVEMOND MOBILITY & FLEET */}
        {activeTab === 'rides' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-lg font-bold text-white">DriveMond Fleet Operations & Dynamic Pricing</h2>
                <p className="text-xs text-neutral-400">Live vehicle telemetry, driver vetting status, and surge multipliers.</p>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs text-emerald-400 font-bold bg-emerald-500/10 px-2.5 py-1.5 rounded-xl border border-emerald-500/20">
                  Surge: 1.0x (Standard)
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="bg-neutral-900 border border-neutral-800 p-4 rounded-2xl">
                <div className="text-xs text-neutral-400 font-bold uppercase">Online Drivers</div>
                <div className="text-2xl font-black text-white mt-1">842</div>
                <span className="text-[10px] text-emerald-400">98.4% acceptance rate</span>
              </div>
              <div className="bg-neutral-900 border border-neutral-800 p-4 rounded-2xl">
                <div className="text-xs text-neutral-400 font-bold uppercase">Average Pickup Time</div>
                <div className="text-2xl font-black text-blue-400 mt-1">3.4 mins</div>
                <span className="text-[10px] text-neutral-400">San Francisco Metro Area</span>
              </div>
              <div className="bg-neutral-900 border border-neutral-800 p-4 rounded-2xl">
                <div className="text-xs text-neutral-400 font-bold uppercase">Fleet Electric Share</div>
                <div className="text-2xl font-black text-emerald-400 mt-1">68.5%</div>
                <span className="text-[10px] text-neutral-400">Tesla / EV Zero Emission</span>
              </div>
            </div>

            <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-4 space-y-3">
              <h3 className="text-xs font-bold text-white uppercase tracking-wider">
                Fleet Drivers Roster
              </h3>
              <div className="space-y-2">
                {[
                  { name: 'Michael Hastings', car: 'Tesla Model Y (8XYZ90)', rating: 4.98, trips: 3420, status: 'On Trip' },
                  { name: 'Carlos Mendoza', car: 'Yamaha NMAX (7WXY88)', rating: 4.96, trips: 1890, status: 'Available' },
                  { name: 'Dmitri Pavlov', car: 'Cadillac Escalade ESV (1LUX99)', rating: 5.0, trips: 4210, status: 'Available' },
                ].map((d) => (
                  <div key={d.name} className="bg-neutral-950/60 border border-neutral-800 p-3 rounded-xl flex items-center justify-between text-xs">
                    <div>
                      <span className="font-bold text-white">{d.name}</span>
                      <p className="text-[11px] text-neutral-400">{d.car} • {d.trips} trips</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-amber-400 font-bold">★ {d.rating}</span>
                      <span className="bg-blue-500/20 text-blue-400 text-[10px] font-bold px-2 py-0.5 rounded">
                        {d.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* SECTION 4: DEMANDIUM SERVICES */}
        {activeTab === 'services' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-lg font-bold text-white">Demandium Service Provider Verification</h2>
                <p className="text-xs text-neutral-400">Licensed specialists, background check credentials & hourly pricing.</p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {serviceProviders.map((sp) => (
                <div key={sp.id} className="bg-neutral-900 border border-neutral-800 rounded-2xl p-4 space-y-3">
                  <div className="flex items-start gap-3">
                    <img
                      src={sp.avatar}
                      alt={sp.name}
                      className="w-12 h-12 rounded-xl object-cover border border-neutral-700"
                    />
                    <div>
                      <h4 className="text-xs font-bold text-white">{sp.name}</h4>
                      <p className="text-[10px] text-neutral-400">{sp.companyName}</p>
                      <div className="flex items-center gap-2 text-[10px] text-amber-400 font-bold mt-1">
                        <span>★ {sp.rating} ({sp.reviewCount})</span>
                        <span className="text-neutral-500">•</span>
                        <span className="text-white">${sp.hourlyRate}/hr</span>
                      </div>
                    </div>
                  </div>

                  <div className="bg-neutral-950/60 p-2.5 rounded-xl space-y-1 text-[11px]">
                    <span className="font-bold text-neutral-300">Certifications:</span>
                    {sp.badges.map((b) => (
                      <div key={b} className="text-emerald-400">✓ {b}</div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* SECTION 5: 6CASH WALLET & SETTLEMENT */}
        {activeTab === 'wallet' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-lg font-bold text-white">6Cash Settlement Ledger & AML Compliance</h2>
                <p className="text-xs text-neutral-400">Real-time interbank settlement, P2P velocity, and automated fraud flags.</p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="bg-neutral-900 border border-neutral-800 p-4 rounded-2xl">
                <div className="text-xs text-neutral-400 font-bold uppercase">Daily Settled Volume</div>
                <div className="text-2xl font-black text-white mt-1">$420,950.00</div>
                <span className="text-[10px] text-emerald-400">ACH Next-Day Batch</span>
              </div>
              <div className="bg-neutral-900 border border-neutral-800 p-4 rounded-2xl">
                <div className="text-xs text-neutral-400 font-bold uppercase">KYC Verification Queue</div>
                <div className="text-2xl font-black text-blue-400 mt-1">12 Pending</div>
                <span className="text-[10px] text-neutral-400">Automated OCR & Liveness</span>
              </div>
              <div className="bg-neutral-900 border border-neutral-800 p-4 rounded-2xl">
                <div className="text-xs text-neutral-400 font-bold uppercase">AML Risk Threshold</div>
                <div className="text-2xl font-black text-emerald-400 mt-1">0.02% Low</div>
                <span className="text-[10px] text-neutral-400">Sanction screening passed</span>
              </div>
            </div>
          </div>
        )}

        {/* SECTION 6: SECURITY & DEVOPS INFRASTRUCTURE SIMULATOR */}
        {activeTab === 'security_infra' && (
          <div className="space-y-4">
            <div>
              <h2 className="text-lg font-bold text-white">Enterprise Infrastructure, CI/CD & Disaster Recovery</h2>
              <p className="text-xs text-neutral-400">Simulate enterprise failover, automated encrypted backups, and pipeline health.</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Automated Backups Simulation */}
              <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-5 space-y-3 shadow-md">
                <div className="flex items-center gap-2.5 text-blue-400">
                  <Database className="w-5 h-5" />
                  <h3 className="text-xs font-bold text-white uppercase tracking-wider">
                    Automated Database Snapshots
                  </h3>
                </div>
                <p className="text-xs text-neutral-400 leading-relaxed">
                  Continuous point-in-time recovery (PITR) with AES-256 cross-region replication to multi-cloud storage.
                </p>

                <button
                  onClick={handleTriggerBackup}
                  disabled={isSimulatingBackup}
                  className="w-full bg-blue-600 hover:bg-blue-500 disabled:bg-blue-900 text-white font-bold py-2.5 px-3 rounded-xl text-xs flex items-center justify-center gap-2 transition-all shadow"
                >
                  {isSimulatingBackup ? (
                    <>
                      <div className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      <span>Generating Encrypted Snapshot...</span>
                    </>
                  ) : (
                    <>
                      <Download className="w-4 h-4" />
                      <span>Trigger On-Demand Snapshot</span>
                    </>
                  )}
                </button>
              </div>

              {/* Disaster Recovery Failover Simulation */}
              <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-5 space-y-3 shadow-md">
                <div className="flex items-center gap-2.5 text-purple-400">
                  <Server className="w-5 h-5" />
                  <h3 className="text-xs font-bold text-white uppercase tracking-wider">
                    Disaster Recovery & Chaos Testing
                  </h3>
                </div>
                <p className="text-xs text-neutral-400 leading-relaxed">
                  Simulate zero-downtime cluster failover between primary zone (us-west1) and secondary hot standby (us-east1).
                </p>

                <button
                  onClick={handleTriggerFailover}
                  disabled={isSimulatingFailover}
                  className="w-full bg-purple-600 hover:bg-purple-500 disabled:bg-purple-900 text-white font-bold py-2.5 px-3 rounded-xl text-xs flex items-center justify-center gap-2 transition-all shadow"
                >
                  {isSimulatingFailover ? (
                    <>
                      <div className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      <span>Simulating Sub-Second Failover...</span>
                    </>
                  ) : (
                    <>
                      <Zap className="w-4 h-4" />
                      <span>Run Disaster Recovery Failover Test</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* SECTION 7: AUDIT LOGS & COMPLIANCE */}
        {activeTab === 'audit_logs' && (
          <div className="space-y-4">
            <div>
              <h2 className="text-lg font-bold text-white">Immutable Enterprise Audit Trail</h2>
              <p className="text-xs text-neutral-400">Cryptographically hashed admin activity, role assignments, and security events.</p>
            </div>

            <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-4 space-y-2">
              {auditLogs.map((log) => (
                <div key={log.id} className="bg-neutral-950/60 border border-neutral-800 p-3 rounded-xl flex items-center justify-between text-xs">
                  <div>
                    <div className="font-bold text-white">{log.action}</div>
                    <p className="text-[10px] text-neutral-400">{log.details}</p>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] font-mono text-neutral-500">{log.timestamp}</span>
                    <span className="text-[9px] block text-blue-400 font-bold">{log.user}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
