import {
  UtensilsCrossed, Car, Home, Zap, Popcorn, HeartPulse, ShoppingBag,
  GraduationCap, MoreHorizontal, Briefcase, Laptop, TrendingUp, Gift,
} from 'lucide-react';

const ICON_MAP = {
  UtensilsCrossed, Car, Home, Zap, Popcorn, HeartPulse, ShoppingBag,
  GraduationCap, MoreHorizontal, Briefcase, Laptop, TrendingUp, Gift,
};

export default function CategoryIcon({ name, size = 18, className = '' }) {
  const Icon = ICON_MAP[name] || MoreHorizontal;
  return <Icon size={size} className={className} aria-hidden="true" />;
}
