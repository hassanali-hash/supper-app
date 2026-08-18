'use client';

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import {
  PlatformView,
  MainTab,
  ServiceCategoryType,
  UserProfile,
  Store,
  ProductItem,
  CartItem,
  OrderRecord,
  OrderStatus,
  VehicleOption,
  RideRecord,
  ParcelRecord,
  ServiceCategory,
  ServiceProvider,
  ServiceBookingRecord,
  ServiceBookingStatus,
  WalletTransaction,
  AppNotification,
  AdminUserRecord,
  AuditLogEntry,
  SupportTicket,
  Address,
  KYCStatus
} from '@/types';
import {
  INITIAL_USER,
  STORES_DATA,
  VEHICLE_OPTIONS,
  SERVICE_CATEGORIES,
  SERVICE_PROVIDERS,
  INITIAL_TRANSACTIONS,
  INITIAL_NOTIFICATIONS,
  ADMIN_USERS_LIST,
  AUDIT_LOGS_DATA,
  SUPPORT_TICKETS_DATA
} from '@/lib/mock-data';
import confetti from 'canvas-confetti';

export interface ToastItem {
  id: string;
  title: string;
  message: string;
  type: 'success' | 'info' | 'warning' | 'error';
  timestamp: number;
}

interface AppStateContextType {
  currentView: PlatformView;
  setCurrentView: (v: PlatformView) => void;
  customerTab: MainTab;
  setCustomerTab: (t: MainTab) => void;
  activeServiceVertical: ServiceCategoryType | null;
  setActiveServiceVertical: (s: ServiceCategoryType | null) => void;
  
  // Auth
  user: UserProfile;
  isAuthenticated: boolean;
  loginUser: (email?: string) => void;
  logoutUser: () => void;
  updateUserProfile: (updates: Partial<UserProfile>) => void;
  
  // Marketplace / 6amMart
  stores: Store[];
  selectedStore: Store | null;
  setSelectedStore: (s: Store | null) => void;
  selectedProduct: ProductItem | null;
  setSelectedProduct: (p: ProductItem | null) => void;
  cart: CartItem[];
  addToCart: (item: CartItem) => void;
  updateCartQuantity: (cartId: string, delta: number) => void;
  removeFromCart: (cartId: string) => void;
  clearCart: () => void;
  orders: OrderRecord[];
  activeOrder: OrderRecord | null;
  setActiveOrder: (o: OrderRecord | null) => void;
  placeOrder: (deliveryAddress: Address, paymentMethod: string, instructions?: string, discount?: number) => OrderRecord;
  updateOrderStatus: (orderId: string, status: OrderStatus) => void;
  
  // Rides / DriveMond
  rides: RideRecord[];
  activeRide: RideRecord | null;
  setActiveRide: (r: RideRecord | null) => void;
  bookRide: (pickup: string, dropoff: string, vehicle: VehicleOption, fare: number) => RideRecord;
  cancelRide: (rideId: string) => void;
  completeRide: (rideId: string, tip?: number, rating?: number, review?: string) => void;
  parcels: ParcelRecord[];
  activeParcel: ParcelRecord | null;
  setActiveParcel: (p: ParcelRecord | null) => void;
  sendParcel: (parcel: Partial<ParcelRecord>) => ParcelRecord;
  
  // Demandium / Services
  serviceCategories: ServiceCategory[];
  serviceProviders: ServiceProvider[];
  selectedProvider: ServiceProvider | null;
  setSelectedProvider: (p: ServiceProvider | null) => void;
  serviceBookings: ServiceBookingRecord[];
  activeServiceBooking: ServiceBookingRecord | null;
  setActiveServiceBooking: (b: ServiceBookingRecord | null) => void;
  bookService: (provider: ServiceProvider, serviceTitle: string, date: string, timeSlot: string, address: Address, price: number, instructions?: string) => ServiceBookingRecord;
  updateServiceBookingStatus: (bookingId: string, status: ServiceBookingStatus) => void;
  completeServiceBooking: (bookingId: string, rating?: number, review?: string) => void;
  
  // 6Cash / Wallet
  transactions: WalletTransaction[];
  addWalletMoney: (amount: number, source: string) => void;
  sendWalletMoney: (recipient: string, amount: number, note?: string) => boolean;
  
  // KYC
  submitKYC: (docType: string, docNumber: string, personalData: { fullName: string; dob: string; nationality: string; address: string }) => void;
  updateKYCStatus: (userId: string, status: KYCStatus) => void;
  
  // Notifications
  notifications: AppNotification[];
  unreadNotificationCount: number;
  markNotificationAsRead: (id: string) => void;
  markAllNotificationsAsRead: () => void;
  
  // Admin Data
  adminUsers: AdminUserRecord[];
  auditLogs: AuditLogEntry[];
  supportTickets: SupportTicket[];
  addAuditLog: (action: string, module: string, details: string, status?: 'success' | 'warning' | 'critical') => void;
  
  // UI Dialog Controls
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  isAuthModalOpen: boolean;
  setIsAuthModalOpen: (open: boolean) => void;
  isKYCModalOpen: boolean;
  setIsKYCModalOpen: (open: boolean) => void;
  isSecurityModalOpen: boolean;
  setIsSecurityModalOpen: (open: boolean) => void;
  isGDPRModalOpen: boolean;
  setIsGDPRModalOpen: (open: boolean) => void;
  isHelpModalOpen: boolean;
  setIsHelpModalOpen: (open: boolean) => void;
  
  // Toasts
  toasts: ToastItem[];
  showToast: (title: string, message: string, type?: 'success' | 'info' | 'warning' | 'error') => void;
  removeToast: (id: string) => void;
  
  // Quick Flow Demos
  quickRunDemoFlow: (flowId: 'flow_a_commerce' | 'flow_b_ride' | 'flow_c_services' | 'flow_d_wallet' | 'flow_e_kyc' | 'flow_f_admin') => void;
}

const AppStateContext = createContext<AppStateContextType | undefined>(undefined);

export function AppStateProvider({ children }: { children: React.ReactNode }) {
  // Platform View
  const [currentView, setCurrentView] = useState<PlatformView>('mobile');
  const [customerTab, setCustomerTab] = useState<MainTab>('home');
  const [activeServiceVertical, setActiveServiceVertical] = useState<ServiceCategoryType | null>(null);

  // User & Auth
  const [user, setUser] = useState<UserProfile>(INITIAL_USER);
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(true);

  // Marketplace (6amMart)
  const [stores] = useState<Store[]>(STORES_DATA);
  const [selectedStore, setSelectedStore] = useState<Store | null>(null);
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [orders, setOrders] = useState<OrderRecord[]>([
    {
      id: 'ORD-98234-SF',
      storeId: 'store_1',
      storeName: 'Artisan Burger Lab & Co.',
      storeLogo: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=150&auto=format&fit=crop&q=80',
      storeCategory: 'food',
      items: [
        {
          cartId: 'c_init_1',
          product: STORES_DATA[0].items[0],
          store: STORES_DATA[0],
          quantity: 1,
          selectedOptions: { 'Patty Doneness': 'Juicy Medium (Chef Recommended)', 'Bun Style': 'Golden Brioche Bun' },
          selectedAddOns: [STORES_DATA[0].items[0].addOns![0]],
          specialInstructions: 'Extra napkins please',
          totalPrice: 21.00
        },
        {
          cartId: 'c_init_2',
          product: STORES_DATA[0].items[2],
          store: STORES_DATA[0],
          quantity: 1,
          selectedOptions: {},
          selectedAddOns: [],
          specialInstructions: '',
          totalPrice: 7.50
        }
      ],
      subtotal: 28.50,
      deliveryFee: 1.99,
      serviceFee: 1.50,
      tax: 2.75,
      discount: 2.00,
      total: 32.74,
      status: 'on_the_way',
      deliveryAddress: INITIAL_USER.savedAddresses[0],
      deliveryInstructions: 'Ring Suite 1400 concierge desk',
      paymentMethod: '6Cash Unified Wallet',
      createdAt: 'Today, 1:15 PM',
      estimatedDeliveryTime: '12-15 mins',
      rider: {
        name: 'Carlos Mendoza',
        phone: '+1 (415) 555-0199',
        avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&auto=format&fit=crop&q=80',
        vehiclePlate: 'Yamaha NMAX (7WXY88)',
        rating: 4.96,
        latitude: 37.7899,
        longitude: -122.4010
      }
    }
  ]);
  const [activeOrder, setActiveOrder] = useState<OrderRecord | null>(null);

  // Rides (DriveMond)
  const [rides, setRides] = useState<RideRecord[]>([
    {
      id: 'RIDE-77812-DM',
      pickupLocation: '500 Howard Street, SOMA',
      dropoffLocation: 'San Francisco International Airport (SFO)',
      pickupCoords: [37.7897, -122.3972],
      dropoffCoords: [37.6213, -122.3790],
      vehicle: VEHICLE_OPTIONS[3],
      fare: 36.50,
      status: 'completed',
      createdAt: 'Yesterday, 6:45 PM',
      paymentMethod: '6Cash Unified Wallet',
      driver: {
        name: 'Michael Hastings',
        phone: '+1 (415) 702-8812',
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
        carModel: 'Tesla Model Y Dual Motor',
        carColor: 'Midnight Silver Metallic',
        carPlate: '8XYZ90',
        rating: 4.98,
        totalTrips: 3420,
        etaMinutes: 0,
        currentCoords: [37.6213, -122.3790]
      },
      durationMinutes: 24,
      distanceKm: 18.4,
      tip: 5.00,
      ratingGiven: 5,
      reviewComment: 'Super clean vehicle, smooth driving, and arrived 5 mins ahead of schedule!'
    }
  ]);
  const [activeRide, setActiveRide] = useState<RideRecord | null>(null);

  // Parcels
  const [parcels, setParcels] = useState<ParcelRecord[]>([
    {
      id: 'PCL-10928-DM',
      trackingNumber: 'N1-PCL-984210',
      senderName: 'Alexander Chen',
      senderPhone: '+1 (415) 890-2341',
      pickupAddress: '500 Howard St, Suite 1400',
      recipientName: 'Victoria Sterling',
      recipientPhone: '+1 (415) 993-4410',
      deliveryAddress: '100 Bush St, 28th Floor',
      parcelType: 'document',
      weightCategory: '< 1kg',
      notes: 'Signatures required on arrival',
      cost: 12.50,
      status: 'delivered',
      createdAt: 'Aug 17, 2026, 2:10 PM',
      estimatedDelivery: 'Delivered at 2:48 PM',
      driver: {
        name: 'David Ortiz',
        phone: '+1 (415) 332-9011',
        avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=150&auto=format&fit=crop&q=80',
        vehiclePlate: 'Express Cargo e-Bike (P-991)'
      }
    }
  ]);
  const [activeParcel, setActiveParcel] = useState<ParcelRecord | null>(null);

  // Demandium Services
  const [serviceCategories] = useState<ServiceCategory[]>(SERVICE_CATEGORIES);
  const [serviceProviders] = useState<ServiceProvider[]>(SERVICE_PROVIDERS);
  const [selectedProvider, setSelectedProvider] = useState<ServiceProvider | null>(null);
  const [serviceBookings, setServiceBookings] = useState<ServiceBookingRecord[]>([
    {
      id: 'SRV-44912-DM',
      serviceId: 'srv_101',
      serviceTitle: 'Full AC Comprehensive Tune-Up & Deep Clean',
      category: 'cat_ac',
      provider: SERVICE_PROVIDERS[0],
      scheduledDate: '2026-08-19',
      scheduledTimeSlot: '10:00 AM - 12:00 PM',
      address: INITIAL_USER.savedAddresses[1],
      specialInstructions: 'Park in guest driveway, side gate is unlocked.',
      totalPrice: 79.00,
      status: 'accepted',
      createdAt: 'Aug 17, 2026, 4:15 PM'
    }
  ]);
  const [activeServiceBooking, setActiveServiceBooking] = useState<ServiceBookingRecord | null>(null);

  // Wallet
  const [transactions, setTransactions] = useState<WalletTransaction[]>(INITIAL_TRANSACTIONS);

  // Notifications
  const [notifications, setNotifications] = useState<AppNotification[]>(INITIAL_NOTIFICATIONS);

  // Admin Data
  const [adminUsers, setAdminUsers] = useState<AdminUserRecord[]>(ADMIN_USERS_LIST);
  const [auditLogs, setAuditLogs] = useState<AuditLogEntry[]>(AUDIT_LOGS_DATA);
  const [supportTickets] = useState<SupportTicket[]>(SUPPORT_TICKETS_DATA);

  // Modals & Drawers
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [isKYCModalOpen, setIsKYCModalOpen] = useState(false);
  const [isSecurityModalOpen, setIsSecurityModalOpen] = useState(false);
  const [isGDPRModalOpen, setIsGDPRModalOpen] = useState(false);
  const [isHelpModalOpen, setIsHelpModalOpen] = useState(false);

  // Toasts
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const showToast = useCallback((title: string, message: string, type: 'success' | 'info' | 'warning' | 'error' = 'success') => {
    const newToast: ToastItem = {
      id: 't_' + Math.random().toString(36).substring(2, 9),
      title,
      message,
      type,
      timestamp: Date.now()
    };
    setToasts((prev) => [newToast, ...prev.slice(0, 4)]);
  }, []);

  const removeToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  // Auto dismiss toasts
  useEffect(() => {
    if (toasts.length === 0) return;
    const timer = setTimeout(() => {
      setToasts((prev) => prev.slice(0, -1));
    }, 4500);
    return () => clearTimeout(timer);
  }, [toasts]);

  // Auth Handlers
  const loginUser = useCallback((email?: string) => {
    setIsAuthenticated(true);
    setIsAuthModalOpen(false);
    showToast('Signed In Successfully', `Welcome back, ${user.name}!`, 'success');
  }, [user.name, showToast]);

  const logoutUser = useCallback(() => {
    setIsAuthenticated(false);
    showToast('Logged Out', 'You have been safely signed out of N1 Super App.', 'info');
  }, [showToast]);

  const updateUserProfile = useCallback((updates: Partial<UserProfile>) => {
    setUser((prev) => ({ ...prev, ...updates }));
    showToast('Profile Updated', 'Your changes have been saved across the ecosystem.', 'success');
  }, [showToast]);

  // Audit Logger
  const addAuditLog = useCallback((action: string, module: string, details: string, status: 'success' | 'warning' | 'critical' = 'success') => {
    const newLog: AuditLogEntry = {
      id: 'log_' + Math.floor(1000 + Math.random() * 9000),
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
      user: user.name,
      role: 'Enterprise User',
      action,
      module,
      ip: '192.88.99.12',
      device: 'N1 Unified Client',
      status,
      details
    };
    setAuditLogs((prev) => [newLog, ...prev]);
  }, [user.name]);

  // Cart Handlers
  const addToCart = useCallback((item: CartItem) => {
    setCart((prev) => {
      const existing = prev.find(
        (i) => i.product.id === item.product.id && JSON.stringify(i.selectedOptions) === JSON.stringify(item.selectedOptions)
      );
      if (existing) {
        return prev.map((i) =>
          i.cartId === existing.cartId
            ? { ...i, quantity: i.quantity + item.quantity, totalPrice: (i.quantity + item.quantity) * (i.totalPrice / i.quantity) }
            : i
        );
      }
      return [...prev, item];
    });
    showToast('Added to Cart', `${item.quantity}x ${item.product.name} added.`, 'success');
  }, [showToast]);

  const updateCartQuantity = useCallback((cartId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) => {
          if (item.cartId === cartId) {
            const newQty = item.quantity + delta;
            if (newQty <= 0) return null;
            const unitPrice = item.totalPrice / item.quantity;
            return { ...item, quantity: newQty, totalPrice: Number((newQty * unitPrice).toFixed(2)) };
          }
          return item;
        })
        .filter(Boolean) as CartItem[]
    );
  }, []);

  const removeFromCart = useCallback((cartId: string) => {
    setCart((prev) => prev.filter((i) => i.cartId !== cartId));
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
  }, []);

  // Place Order
  const placeOrder = useCallback((deliveryAddress: Address, paymentMethod: string, instructions?: string, discount: number = 0) => {
    const subtotal = cart.reduce((sum, item) => sum + item.totalPrice, 0);
    const store = cart[0]?.store || STORES_DATA[0];
    const deliveryFee = store.deliveryFee;
    const serviceFee = 1.50;
    const tax = Number((subtotal * 0.0875).toFixed(2));
    const total = Number(Math.max(0, subtotal + deliveryFee + serviceFee + tax - discount).toFixed(2));

    const newOrder: OrderRecord = {
      id: 'ORD-' + Math.floor(10000 + Math.random() * 90000) + '-SF',
      storeId: store.id,
      storeName: store.name,
      storeLogo: store.logoImage,
      storeCategory: store.category,
      items: [...cart],
      subtotal,
      deliveryFee,
      serviceFee,
      tax,
      discount,
      total,
      status: 'confirmed',
      deliveryAddress,
      deliveryInstructions: instructions || 'Leave at reception desk',
      paymentMethod,
      createdAt: 'Just now',
      estimatedDeliveryTime: '20-25 mins',
      rider: {
        name: 'Carlos Mendoza',
        phone: '+1 (415) 555-0199',
        avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&auto=format&fit=crop&q=80',
        vehiclePlate: 'Yamaha NMAX (7WXY88)',
        rating: 4.96,
        latitude: 37.7899,
        longitude: -122.4010
      }
    };

    setOrders((prev) => [newOrder, ...prev]);
    clearCart();
    setIsCartOpen(false);

    // Deduct wallet if paid via wallet
    if (paymentMethod.toLowerCase().includes('wallet')) {
      setUser((prev) => ({ ...prev, walletBalance: Math.max(0, Number((prev.walletBalance - total).toFixed(2))) }));
      const newTxn: WalletTransaction = {
        id: 'txn_' + Math.floor(1000 + Math.random() * 9000),
        title: store.name,
        category: 'food',
        type: 'debit',
        amount: total,
        fee: 0,
        timestamp: 'Just now',
        status: 'completed',
        referenceId: newOrder.id,
        recipientOrMerchant: store.name,
        paymentSource: '6Cash Unified Wallet'
      };
      setTransactions((prev) => [newTxn, ...prev]);
    }

    // Add notification
    const newNotif: AppNotification = {
      id: 'notif_' + Date.now(),
      category: 'orders',
      title: 'Order Confirmed! 🛍️',
      message: `Your order from ${store.name} (#${newOrder.id}) is being prepared by the kitchen.`,
      timestamp: 'Just now',
      isRead: false,
      iconType: 'shopping-bag'
    };
    setNotifications((prev) => [newNotif, ...prev]);

    addAuditLog('ORDER_PLACED', '6amMart Marketplace', `Order ${newOrder.id} placed for $${total.toFixed(2)} at ${store.name}.`);
    
    // Confetti celebration
    try {
      confetti({ particleCount: 80, spread: 70, origin: { y: 0.6 } });
    } catch {
      // ignore
    }

    showToast('Order Placed Successfully!', `Order #${newOrder.id} has been confirmed.`, 'success');
    setActiveOrder(newOrder);
    return newOrder;
  }, [cart, clearCart, addAuditLog, showToast]);

  const updateOrderStatus = useCallback((orderId: string, status: OrderStatus) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, status } : o))
    );
    if (activeOrder && activeOrder.id === orderId) {
      setActiveOrder((prev) => (prev ? { ...prev, status } : null));
    }
  }, [activeOrder]);

  // Book Ride
  const bookRide = useCallback((pickup: string, dropoff: string, vehicle: VehicleOption, fare: number) => {
    const newRide: RideRecord = {
      id: 'RIDE-' + Math.floor(10000 + Math.random() * 90000) + '-DM',
      pickupLocation: pickup,
      dropoffLocation: dropoff,
      pickupCoords: [37.7897, -122.3972],
      dropoffCoords: [37.6213, -122.3790],
      vehicle,
      fare,
      status: 'matched',
      createdAt: 'Just now',
      paymentMethod: '6Cash Unified Wallet',
      driver: {
        name: 'Michael Hastings',
        phone: '+1 (415) 702-8812',
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
        carModel: vehicle.category === 'premium' ? 'Mercedes-Benz E-Class 350' : 'Tesla Model Y Dual Motor',
        carColor: 'Midnight Silver Metallic',
        carPlate: '8XYZ90',
        rating: 4.98,
        totalTrips: 3420,
        etaMinutes: 3,
        currentCoords: [37.7897, -122.3972]
      },
      durationMinutes: 18,
      distanceKm: 8.5
    };

    setRides((prev) => [newRide, ...prev]);
    setActiveRide(newRide);

    // Deduct wallet
    setUser((prev) => ({ ...prev, walletBalance: Math.max(0, Number((prev.walletBalance - fare).toFixed(2))) }));
    const newTxn: WalletTransaction = {
      id: 'txn_' + Math.floor(1000 + Math.random() * 9000),
      title: `Ride to ${dropoff.split(',')[0]}`,
      category: 'ride',
      type: 'debit',
      amount: fare,
      fee: 0,
      timestamp: 'Just now',
      status: 'completed',
      referenceId: newRide.id,
      recipientOrMerchant: 'DriveMond Mobility',
      paymentSource: '6Cash Unified Wallet'
    };
    setTransactions((prev) => [newTxn, ...prev]);

    // Notification
    setNotifications((prev) => [
      {
        id: 'notif_' + Date.now(),
        category: 'rides',
        title: 'Driver En Route 🚗',
        message: `${newRide.driver?.name} (${newRide.driver?.carPlate}) is arriving in 3 mins at ${pickup.split(',')[0]}.`,
        timestamp: 'Just now',
        isRead: false,
        iconType: 'car'
      },
      ...prev
    ]);

    addAuditLog('RIDE_DISPATCHED', 'DriveMond Mobility', `Dispatched ride ${newRide.id} to driver Michael Hastings (${vehicle.name}).`);
    showToast('Driver Assigned!', 'Michael Hastings is 3 minutes away in a Tesla Model Y.', 'success');

    return newRide;
  }, [addAuditLog, showToast]);

  const cancelRide = useCallback((rideId: string) => {
    setRides((prev) =>
      prev.map((r) => (r.id === rideId ? { ...r, status: 'cancelled' } : r))
    );
    if (activeRide && activeRide.id === rideId) {
      setActiveRide(null);
    }
    showToast('Ride Cancelled', 'Your trip request was cancelled. No cancellation fee was charged.', 'info');
  }, [activeRide, showToast]);

  const completeRide = useCallback((rideId: string, tip: number = 0, rating: number = 5, review?: string) => {
    setRides((prev) =>
      prev.map((r) => {
        if (r.id === rideId) {
          return {
            ...r,
            status: 'completed',
            tip,
            ratingGiven: rating,
            reviewComment: review
          };
        }
        return r;
      })
    );
    if (tip > 0) {
      setUser((prev) => ({ ...prev, walletBalance: Math.max(0, Number((prev.walletBalance - tip).toFixed(2))) }));
      const newTxn: WalletTransaction = {
        id: 'txn_' + Math.floor(1000 + Math.random() * 9000),
        title: 'Driver Gratuity Tip',
        category: 'ride',
        type: 'debit',
        amount: tip,
        fee: 0,
        timestamp: 'Just now',
        status: 'completed',
        referenceId: rideId,
        recipientOrMerchant: 'Michael Hastings',
        paymentSource: '6Cash Unified Wallet'
      };
      setTransactions((prev) => [newTxn, ...prev]);
    }
    try {
      confetti({ particleCount: 60, spread: 60 });
    } catch {
      // ignore
    }
    showToast('Trip Completed', 'Thank you for riding with N1 Mobility!', 'success');
  }, [showToast]);

  // Parcel Delivery
  const sendParcel = useCallback((parcelData: Partial<ParcelRecord>) => {
    const cost = parcelData.cost || 14.50;
    const newParcel: ParcelRecord = {
      id: 'PCL-' + Math.floor(10000 + Math.random() * 90000) + '-DM',
      trackingNumber: 'N1-PCL-' + Math.floor(100000 + Math.random() * 900000),
      senderName: parcelData.senderName || user.name,
      senderPhone: parcelData.senderPhone || user.phone,
      pickupAddress: parcelData.pickupAddress || '500 Howard Street, Suite 1400',
      recipientName: parcelData.recipientName || 'Elena Rostova',
      recipientPhone: parcelData.recipientPhone || '+1 (415) 789-4412',
      deliveryAddress: parcelData.deliveryAddress || '2200 Pacific Avenue, Apt 4B',
      parcelType: parcelData.parcelType || 'parcel',
      weightCategory: parcelData.weightCategory || '1-5kg',
      notes: parcelData.notes || 'Leave at door',
      cost,
      status: 'driver_assigned',
      createdAt: 'Just now',
      estimatedDelivery: 'Within 45 mins',
      driver: {
        name: 'David Ortiz',
        phone: '+1 (415) 332-9011',
        avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=150&auto=format&fit=crop&q=80',
        vehiclePlate: 'Express Courier Van (P-991)'
      }
    };

    setParcels((prev) => [newParcel, ...prev]);
    setActiveParcel(newParcel);

    // Deduct wallet
    setUser((prev) => ({ ...prev, walletBalance: Math.max(0, Number((prev.walletBalance - cost).toFixed(2))) }));
    setTransactions((prev) => [
      {
        id: 'txn_' + Math.floor(1000 + Math.random() * 9000),
        title: `Express Parcel to ${newParcel.recipientName}`,
        category: 'parcel',
        type: 'debit',
        amount: cost,
        fee: 0,
        timestamp: 'Just now',
        status: 'completed',
        referenceId: newParcel.id,
        recipientOrMerchant: 'DriveMond Logistics',
        paymentSource: '6Cash Unified Wallet'
      },
      ...prev
    ]);

    addAuditLog('PARCEL_CREATED', 'DriveMond Logistics', `Created parcel shipment ${newParcel.trackingNumber} for $${cost.toFixed(2)}.`);
    showToast('Parcel Delivery Dispatched', `Courier assigned: David Ortiz (${newParcel.driver?.vehiclePlate})`, 'success');
    return newParcel;
  }, [user, addAuditLog, showToast]);

  // Demandium Service Booking
  const bookService = useCallback((
    provider: ServiceProvider,
    serviceTitle: string,
    date: string,
    timeSlot: string,
    address: Address,
    price: number,
    instructions?: string
  ) => {
    const newBooking: ServiceBookingRecord = {
      id: 'SRV-' + Math.floor(10000 + Math.random() * 90000) + '-DM',
      serviceId: 'srv_' + Math.floor(100 + Math.random() * 900),
      serviceTitle,
      category: provider.category,
      provider,
      scheduledDate: date,
      scheduledTimeSlot: timeSlot,
      address,
      specialInstructions: instructions,
      totalPrice: price,
      status: 'accepted',
      createdAt: 'Just now'
    };

    setServiceBookings((prev) => [newBooking, ...prev]);
    setActiveServiceBooking(newBooking);

    // Deduct wallet
    setUser((prev) => ({ ...prev, walletBalance: Math.max(0, Number((prev.walletBalance - price).toFixed(2))) }));
    setTransactions((prev) => [
      {
        id: 'txn_' + Math.floor(1000 + Math.random() * 9000),
        title: `${provider.companyName} (${serviceTitle})`,
        category: 'service',
        type: 'debit',
        amount: price,
        fee: 0,
        timestamp: 'Just now',
        status: 'completed',
        referenceId: newBooking.id,
        recipientOrMerchant: provider.companyName,
        paymentSource: '6Cash Unified Wallet'
      },
      ...prev
    ]);

    setNotifications((prev) => [
      {
        id: 'notif_' + Date.now(),
        category: 'services',
        title: 'Service Booking Confirmed 🛠️',
        message: `${provider.name} accepted your appointment for ${date} at ${timeSlot}.`,
        timestamp: 'Just now',
        isRead: false,
        iconType: 'wrench'
      },
      ...prev
    ]);

    try {
      confetti({ particleCount: 70, spread: 65 });
    } catch {
      // ignore
    }

    addAuditLog('SERVICE_BOOKED', 'Demandium Services', `Booked ${serviceTitle} with ${provider.name} for $${price.toFixed(2)}.`);
    showToast('Service Booked Successfully', `Appointment confirmed with ${provider.name}.`, 'success');
    return newBooking;
  }, [addAuditLog, showToast]);

  const updateServiceBookingStatus = useCallback((bookingId: string, status: ServiceBookingStatus) => {
    setServiceBookings((prev) =>
      prev.map((b) => (b.id === bookingId ? { ...b, status } : b))
    );
    setActiveServiceBooking((prev) => (prev && prev.id === bookingId ? { ...prev, status } : prev));
  }, []);

  const completeServiceBooking = useCallback((bookingId: string, rating: number = 5, review?: string) => {
    setServiceBookings((prev) =>
      prev.map((b) => (b.id === bookingId ? { ...b, status: 'completed', ratingGiven: rating, reviewComment: review } : b))
    );
    setActiveServiceBooking((prev) => (prev && prev.id === bookingId ? { ...prev, status: 'completed', ratingGiven: rating, reviewComment: review } : prev));
    showToast('Service Completed', 'Thank you for your rating and review!', 'success');
  }, [showToast]);

  // Wallet Operations (6Cash)
  const addWalletMoney = useCallback((amount: number, source: string) => {
    setUser((prev) => ({ ...prev, walletBalance: Number((prev.walletBalance + amount).toFixed(2)) }));
    const newTxn: WalletTransaction = {
      id: 'txn_' + Math.floor(1000 + Math.random() * 9000),
      title: `Top-Up via ${source}`,
      category: 'deposit',
      type: 'credit',
      amount,
      fee: 0,
      timestamp: 'Just now',
      status: 'completed',
      referenceId: 'DEP-' + Math.floor(10000 + Math.random() * 90000) + '-AP',
      recipientOrMerchant: `${source} Deposit`,
      paymentSource: source
    };
    setTransactions((prev) => [newTxn, ...prev]);

    setNotifications((prev) => [
      {
        id: 'notif_' + Date.now(),
        category: 'wallet',
        title: `Wallet Credited ($${amount.toFixed(2)}) 💰`,
        message: `Successfully loaded $${amount.toFixed(2)} into your 6Cash Unified Wallet via ${source}.`,
        timestamp: 'Just now',
        isRead: false,
        iconType: 'wallet'
      },
      ...prev
    ]);

    try {
      confetti({ particleCount: 50, spread: 60 });
    } catch {
      // ignore
    }

    addAuditLog('WALLET_TOPUP', '6Cash Treasury', `Loaded $${amount.toFixed(2)} via ${source}.`);
    showToast('Funds Deposited', `$${amount.toFixed(2)} credited to your 6Cash balance.`, 'success');
  }, [addAuditLog, showToast]);

  const sendWalletMoney = useCallback((recipient: string, amount: number, note?: string): boolean => {
    if (user.walletBalance < amount) {
      showToast('Insufficient Balance', 'Please top-up your wallet before sending.', 'error');
      return false;
    }

    setUser((prev) => ({ ...prev, walletBalance: Number((prev.walletBalance - amount).toFixed(2)) }));
    const newTxn: WalletTransaction = {
      id: 'txn_' + Math.floor(1000 + Math.random() * 9000),
      title: `P2P Transfer to ${recipient}`,
      category: 'transfer',
      type: 'debit',
      amount,
      fee: 0,
      timestamp: 'Just now',
      status: 'completed',
      referenceId: 'P2P-' + Math.floor(10000 + Math.random() * 90000) + '-TX',
      recipientOrMerchant: recipient,
      paymentSource: '6Cash Unified Wallet'
    };
    setTransactions((prev) => [newTxn, ...prev]);

    addAuditLog('P2P_TRANSFER', '6Cash P2P', `Transferred $${amount.toFixed(2)} to ${recipient} (Note: ${note || 'None'}).`);
    showToast('Transfer Sent!', `$${amount.toFixed(2)} has been sent instantly to ${recipient}.`, 'success');
    return true;
  }, [user.walletBalance, addAuditLog, showToast]);

  // KYC Management
  const submitKYC = useCallback((docType: string, docNumber: string, personalData: any) => {
    setUser((prev) => ({
      ...prev,
      kycStatus: 'PENDING',
      kycSubmittedDate: new Date().toISOString().split('T')[0],
      kycDocType: docType,
      kycDocNumber: docNumber,
      name: personalData.fullName || prev.name
    }));

    setAdminUsers((prev) =>
      prev.map((u) => (u.id === user.id ? { ...u, kycStatus: 'PENDING', status: 'under_review' } : u))
    );

    setNotifications((prev) => [
      {
        id: 'notif_' + Date.now(),
        category: 'security',
        title: 'KYC Documents Under Review 📄',
        message: 'Your verification submission has entered automated compliance review. Status will update shortly.',
        timestamp: 'Just now',
        isRead: false,
        iconType: 'shield'
      },
      ...prev
    ]);

    addAuditLog('KYC_SUBMISSION', 'KYC Compliance Engine', `Submitted ${docType} #${docNumber} for compliance audit.`);
    showToast('KYC Submitted', 'Your identity documents are under enterprise verification review.', 'info');
  }, [user.id, addAuditLog, showToast]);

  const updateKYCStatus = useCallback((userId: string, status: KYCStatus) => {
    if (userId === user.id) {
      setUser((prev) => ({ ...prev, kycStatus: status }));
    }
    setAdminUsers((prev) =>
      prev.map((u) => (u.id === userId ? { ...u, kycStatus: status, status: status === 'VERIFIED' ? 'active' : status === 'REJECTED' ? 'suspended' : 'under_review' } : u))
    );

    const title = status === 'VERIFIED' ? 'KYC Approved! ✅' : status === 'REJECTED' ? 'KYC Resubmission Needed ⚠️' : 'KYC Status Updated';
    const message = status === 'VERIFIED' 
      ? 'Your account has full Tier-3 enterprise limits unlocked.'
      : 'Your identity document could not be automatedly matched. Please check document clarity.';

    setNotifications((prev) => [
      {
        id: 'notif_' + Date.now(),
        category: 'security',
        title,
        message,
        timestamp: 'Just now',
        isRead: false,
        iconType: status === 'VERIFIED' ? 'shield-check' : 'shield-alert'
      },
      ...prev
    ]);

    addAuditLog('KYC_STATUS_CHANGE', 'Regulatory Audit', `Updated user ${userId} KYC status to ${status}.`);
    showToast('KYC Status Changed', `Status updated to ${status}.`, status === 'VERIFIED' ? 'success' : 'warning');
  }, [user.id, addAuditLog, showToast]);

  // Notifications
  const markNotificationAsRead = useCallback((id: string) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, isRead: true } : n)));
  }, []);

  const markAllNotificationsAsRead = useCallback(() => {
    setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
    showToast('Notifications Cleared', 'All notifications marked as read.', 'info');
  }, [showToast]);

  const unreadNotificationCount = notifications.filter((n) => !n.isRead).length;

  // Quick Demo Flow Automation
  const quickRunDemoFlow = useCallback((flowId: 'flow_a_commerce' | 'flow_b_ride' | 'flow_c_services' | 'flow_d_wallet' | 'flow_e_kyc' | 'flow_f_admin') => {
    switch (flowId) {
      case 'flow_a_commerce': {
        setCurrentView('mobile');
        setCustomerTab('home');
        setActiveServiceVertical('food');
        setSelectedStore(STORES_DATA[0]);
        setSelectedProduct(STORES_DATA[0].items[0]);
        showToast('Demo Flow A: Food Commerce', 'Selected Artisan Burger Lab -> The Truffle Wagyu Smash modal.', 'info');
        break;
      }
      case 'flow_b_ride': {
        setCurrentView('mobile');
        setCustomerTab('home');
        setActiveServiceVertical('ride');
        showToast('Demo Flow B: DriveMond Ride', 'Opened Ride Booking view with vehicle selectors.', 'info');
        break;
      }
      case 'flow_c_services': {
        setCurrentView('mobile');
        setCustomerTab('home');
        setActiveServiceVertical('services');
        setSelectedProvider(SERVICE_PROVIDERS[0]);
        showToast('Demo Flow C: Demandium Services', 'Opened AC & Climate Control provider profile (Marcus Vance).', 'info');
        break;
      }
      case 'flow_d_wallet': {
        setCurrentView('mobile');
        setCustomerTab('wallet');
        setActiveServiceVertical(null);
        showToast('Demo Flow D: 6Cash Wallet', 'Opened Unified Digital Wallet dashboard with balance and transactions.', 'info');
        break;
      }
      case 'flow_e_kyc': {
        setCurrentView('mobile');
        setCustomerTab('profile');
        setIsKYCModalOpen(true);
        showToast('Demo Flow E: KYC Verification', 'Opened 6-step Identity Verification modal.', 'info');
        break;
      }
      case 'flow_f_admin': {
        setCurrentView('admin');
        showToast('Demo Flow F: Enterprise Admin', 'Switched to Enterprise Operations Command Center.', 'info');
        break;
      }
    }
  }, [showToast]);

  return (
    <AppStateContext.Provider
      value={{
        currentView,
        setCurrentView,
        customerTab,
        setCustomerTab,
        activeServiceVertical,
        setActiveServiceVertical,
        user,
        isAuthenticated,
        loginUser,
        logoutUser,
        updateUserProfile,
        stores,
        selectedStore,
        setSelectedStore,
        selectedProduct,
        setSelectedProduct,
        cart,
        addToCart,
        updateCartQuantity,
        removeFromCart,
        clearCart,
        orders,
        activeOrder,
        setActiveOrder,
        placeOrder,
        updateOrderStatus,
        rides,
        activeRide,
        setActiveRide,
        bookRide,
        cancelRide,
        completeRide,
        parcels,
        activeParcel,
        setActiveParcel,
        sendParcel,
        serviceCategories,
        serviceProviders,
        selectedProvider,
        setSelectedProvider,
        serviceBookings,
        activeServiceBooking,
        setActiveServiceBooking,
        bookService,
        updateServiceBookingStatus,
        completeServiceBooking,
        transactions,
        addWalletMoney,
        sendWalletMoney,
        submitKYC,
        updateKYCStatus,
        notifications,
        unreadNotificationCount,
        markNotificationAsRead,
        markAllNotificationsAsRead,
        adminUsers,
        auditLogs,
        supportTickets,
        addAuditLog,
        isCartOpen,
        setIsCartOpen,
        isAuthModalOpen,
        setIsAuthModalOpen,
        isKYCModalOpen,
        setIsKYCModalOpen,
        isSecurityModalOpen,
        setIsSecurityModalOpen,
        isGDPRModalOpen,
        setIsGDPRModalOpen,
        isHelpModalOpen,
        setIsHelpModalOpen,
        toasts,
        showToast,
        removeToast,
        quickRunDemoFlow
      }}
    >
      {children}
    </AppStateContext.Provider>
  );
}

export function useAppState() {
  const context = useContext(AppStateContext);
  if (!context) {
    throw new Error('useAppState must be used within an AppStateProvider');
  }
  return context;
}
