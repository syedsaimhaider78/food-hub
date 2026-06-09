import type { LucideIcon } from 'lucide-react';

export interface Restaurant {
  id: number;
  name: string;
  image: string;
  rating: number;
  deliveryTime: string;
  cuisine: string;
  priceRange: '$' | '$$' | '$$$';
}

export interface Category {
  id: string;
  name: string;
  icon: LucideIcon;
}
