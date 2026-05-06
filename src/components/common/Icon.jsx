import React from 'react';
import { 
  Leaf, Search, ShoppingBag, Package, User, 
  ChevronRight, ChevronLeft, Plus, Minus, Trash2, 
  Truck, Star, Info, Check, Camera, TrendingUp, 
  Users, Box, Bell, Home, ArrowRight, ArrowLeft,
  Settings, LogOut, CreditCard, LayoutDashboard,
  MapPin, Filter, Wallet, Download, ChevronDown,
  Sun, Moon
} from 'lucide-react';

const icons = {
  leaf: Leaf,
  search: Search,
  cart: ShoppingBag,
  shoppingBag: ShoppingBag,
  orders: Package,
  package: Package,
  profile: User,
  user: User,
  'chevron-right': ChevronRight,
  chevronRight: ChevronRight,
  'chevron-left': ChevronLeft,
  chevronLeft: ChevronLeft,
  'chevron-down': ChevronDown,
  chevronDown: ChevronDown,
  plus: Plus,
  minus: Minus,
  trash: Trash2,
  trash2: Trash2,
  tracking: Truck,
  truck: Truck,
  star: Star,
  info: Info,
  check: Check,
  camera: Camera,
  finance: TrendingUp,
  trendingUp: TrendingUp,
  farmers: Users,
  users: Users,
  stock: Box,
  box: Box,
  bell: Bell,
  home: Home,
  'arrow-right': ArrowRight,
  arrowRight: ArrowRight,
  'arrow-left': ArrowLeft,
  arrowLeft: ArrowLeft,
  settings: Settings,
  logout: LogOut,
  wallet: Wallet,
  creditCard: CreditCard,
  dashboard: LayoutDashboard,
  'map-pin': MapPin,
  mapPin: MapPin,
  filter: Filter,
  download: Download,
  sun: Sun,
  moon: Moon
};

const Icon = ({ name, size = 24, color = 'currentColor', strokeWidth = 2, style }) => {
  const LucideIcon = icons[name] || Info;
  return <LucideIcon size={size} color={color} strokeWidth={strokeWidth} style={style} />;
};

export default Icon;
