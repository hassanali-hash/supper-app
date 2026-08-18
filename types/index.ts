export type PlatformView = 'mobile' | 'web' | 'admin';

export type MainTab = 'home' | 'activity' | 'wallet' | 'notifications' | 'profile';

export type ServiceCategoryType = 
  | 'food' 
  | 'grocery' 
  | 'shopping' 
  | 'pharmacy' 
  | 'ride' 
  | 'parcel' 
  | 'services' 
  | 'wallet';

export type KYCStatus = 'NOT_VERIFIED' | 'PENDING' | 'VERIFIED' | 'REJECTED';

export type OrderStatus = 'placed' | 'confirmed' | 'preparing' | 'rider_assigned' | 'on_the_way' | 'delivered' | 'cancelled';

export type RideStatus = 'searching' | 'matched' | 'driver_arrived' | 'in_progress' | 'completed' | 'cancelled';

export type ParcelStatus = 'requested' | 'driver_assigned' | 'collected' | 'in_transit' | 'delivered';

export type ServiceBookingStatus = 'requested' | 'accepted' | 'provider_en_route' | 'in_progress' | 'completed' | 'cancelled';

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  phone: string;
  avatar: string;
  kycStatus: KYCStatus;
  kycSubmittedDate?: string;
  kycDocType?: string;
  kycDocNumber?: string;
  walletBalance: number;
  rewardPoints: number;
  cashbackBalance: number;
  savedAddresses: Address[];
  paymentMethods: PaymentMethod[];
  twoFactorEnabled: boolean;
  biometricEnabled: boolean;
  activeSessions: SessionInfo[];
  privacyConsent: {
    marketing: boolean;
    analytics: boolean;
    location: boolean;
    pushNotifications: boolean;
  };
}

export interface Address {
  id: string;
  title: string;
  tag: 'home' | 'work' | 'other';
  addressLine: string;
  city: string;
  postalCode: string;
  isDefault: boolean;
}

export interface PaymentMethod {
  id: string;
  type: 'wallet' | 'card' | 'apple_pay' | 'cash';
  cardBrand?: 'visa' | 'mastercard' | 'amex';
  last4?: string;
  expiry?: string;
  isDefault: boolean;
}

export interface SessionInfo {
  id: string;
  device: string;
  browser: string;
  ip: string;
  location: string;
  lastActive: string;
  isCurrent: boolean;
}

// Marketplace (6amMart) Types
export interface Store {
  id: string;
  name: string;
  category: 'food' | 'grocery' | 'shopping' | 'pharmacy';
  subCategory: string;
  rating: number;
  reviewsCount: number;
  deliveryTime: string;
  deliveryFee: number;
  minOrder: number;
  isOpen: boolean;
  isFeatured: boolean;
  bannerImage: string;
  logoImage: string;
  address: string;
  distance: string;
  tags: string[];
  menuCategories: string[];
  items: ProductItem[];
}

export interface ProductItem {
  id: string;
  storeId: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: string;
  rating: number;
  isVegetarian?: boolean;
  isSpicy?: boolean;
  inStock: boolean;
  options?: ProductOption[];
  addOns?: ProductAddOn[];
}

export interface ProductOption {
  name: string;
  required: boolean;
  choices: { name: string; extraPrice: number }[];
}

export interface ProductAddOn {
  id: string;
  name: string;
  price: number;
}

export interface CartItem {
  cartId: string;
  product: ProductItem;
  store: Store;
  quantity: number;
  selectedOptions: { [key: string]: string };
  selectedAddOns: ProductAddOn[];
  specialInstructions: string;
  totalPrice: number;
}

export interface OrderRecord {
  id: string;
  storeId: string;
  storeName: string;
  storeLogo: string;
  storeCategory: 'food' | 'grocery' | 'shopping' | 'pharmacy';
  items: CartItem[];
  subtotal: number;
  deliveryFee: number;
  serviceFee: number;
  tax: number;
  discount: number;
  total: number;
  status: OrderStatus;
  deliveryAddress: Address;
  deliveryInstructions?: string;
  paymentMethod: string;
  createdAt: string;
  estimatedDeliveryTime: string;
  rider?: {
    name: string;
    phone: string;
    avatar: string;
    vehiclePlate: string;
    rating: number;
    latitude: number;
    longitude: number;
  };
}

// DriveMond (Rides & Parcel)
export interface VehicleOption {
  id: string;
  name: string;
  category: 'economy' | 'comfort' | 'premium' | 'green' | 'bike';
  capacity: number;
  eta: string;
  price: number;
  baseFare: number;
  description: string;
  image: string;
  surgeMultiplier?: number;
}

export interface RideRecord {
  id: string;
  pickupLocation: string;
  dropoffLocation: string;
  pickupCoords: [number, number];
  dropoffCoords: [number, number];
  vehicle: VehicleOption;
  fare: number;
  status: RideStatus;
  createdAt: string;
  paymentMethod: string;
  driver?: {
    name: string;
    phone: string;
    avatar: string;
    carModel: string;
    carColor: string;
    carPlate: string;
    rating: number;
    totalTrips: number;
    etaMinutes: number;
    currentCoords: [number, number];
  };
  durationMinutes?: number;
  distanceKm?: number;
  tip?: number;
  ratingGiven?: number;
  reviewComment?: string;
}

export interface ParcelRecord {
  id: string;
  trackingNumber: string;
  senderName: string;
  senderPhone: string;
  pickupAddress: string;
  recipientName: string;
  recipientPhone: string;
  deliveryAddress: string;
  parcelType: 'document' | 'parcel' | 'fragile' | 'perishable' | 'electronics';
  weightCategory: '< 1kg' | '1-5kg' | '5-15kg' | '15kg+';
  notes?: string;
  cost: number;
  status: ParcelStatus;
  createdAt: string;
  estimatedDelivery: string;
  driver?: {
    name: string;
    phone: string;
    avatar: string;
    vehiclePlate: string;
  };
}

// Demandium (Services)
export interface ServiceCategory {
  id: string;
  name: string;
  iconName: string;
  description: string;
  startingPrice: number;
  popularCount: number;
  image: string;
}

export interface ServiceOffering {
  id: string;
  title: string;
  duration: string;
  price: number;
  description: string;
}

export interface ServiceProvider {
  id: string;
  name: string;
  companyName: string;
  avatar: string;
  rating: number;
  reviewCount: number;
  experienceYears: number;
  verified: boolean;
  category: string;
  hourlyRate: number;
  bio: string;
  badges: string[];
  servicesOffered: ServiceOffering[];
  reviews: {
    userName: string;
    rating: number;
    comment: string;
    date: string;
  }[];
}

export interface ServiceBookingRecord {
  id: string;
  serviceId: string;
  serviceTitle: string;
  category: string;
  provider: ServiceProvider;
  scheduledDate: string;
  scheduledTimeSlot: string;
  address: Address;
  specialInstructions?: string;
  totalPrice: number;
  status: ServiceBookingStatus;
  createdAt: string;
  ratingGiven?: number;
  reviewComment?: string;
}

// 6Cash (Wallet)
export interface WalletTransaction {
  id: string;
  title: string;
  category: 'food' | 'ride' | 'parcel' | 'service' | 'deposit' | 'transfer' | 'cashback' | 'withdrawal';
  type: 'debit' | 'credit';
  amount: number;
  fee: number;
  timestamp: string;
  status: 'completed' | 'pending' | 'failed';
  referenceId: string;
  recipientOrMerchant: string;
  paymentSource?: string;
}

// Notifications
export interface AppNotification {
  id: string;
  category: 'orders' | 'rides' | 'wallet' | 'offers' | 'services' | 'security';
  title: string;
  message: string;
  timestamp: string;
  isRead: boolean;
  actionUrl?: string;
  iconType: string;
}

// Admin Models
export interface AdminKPI {
  totalUsers: number;
  activeUsersToday: number;
  ordersToday: number;
  ridesToday: number;
  serviceBookingsToday: number;
  gmvToday: number;
  totalRevenue: number;
  walletVolume: number;
  conversionRate: number;
  disputeCount: number;
}

export interface AdminUserRecord {
  id: string;
  name: string;
  email: string;
  phone: string;
  kycStatus: KYCStatus;
  walletBalance: number;
  totalOrders: number;
  totalRides: number;
  status: 'active' | 'suspended' | 'under_review';
  joinedDate: string;
  riskScore: 'low' | 'medium' | 'high';
  avatar: string;
}

export interface SystemHealthMetric {
  service: string;
  status: 'healthy' | 'degraded' | 'down';
  latencyMs: number;
  uptime: string;
  cpuLoad: number;
  memoryUsage: number;
  errorRate: number;
}

export interface AuditLogEntry {
  id: string;
  timestamp: string;
  user: string;
  role: string;
  action: string;
  module: string;
  ip: string;
  device: string;
  status: 'success' | 'warning' | 'critical';
  details: string;
}

export interface SupportTicket {
  id: string;
  user: string;
  userEmail: string;
  category: 'order' | 'ride' | 'service' | 'wallet' | 'kyc' | 'general';
  subject: string;
  status: 'open' | 'in_progress' | 'resolved' | 'escalated';
  priority: 'low' | 'medium' | 'high' | 'urgent';
  createdAt: string;
  messages: {
    sender: 'user' | 'agent' | 'system';
    text: string;
    timestamp: string;
  }[];
}
