import { Pizza, Coffee, Sandwich, IceCream, Salad, Beef } from 'lucide-react';
import type { Category } from '../types';

export const categories: Category[] = [
  { id: 'pizza', name: 'Pizza', icon: Pizza },
  { id: 'coffee', name: 'Coffee', icon: Coffee },
  { id: 'burgers', name: 'Burgers', icon: Sandwich },
  { id: 'desserts', name: 'Desserts', icon: IceCream },
  { id: 'healthy', name: 'Healthy', icon: Salad },
  { id: 'steaks', name: 'Steaks', icon: Beef },
];
