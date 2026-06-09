import { Star, Clock } from 'lucide-react';
import type { Restaurant } from '../../types';

type RestaurantCardProps = Omit<Restaurant, 'id'>;

export default function RestaurantCard({
  name,
  image,
  rating,
  deliveryTime,
  cuisine,
  priceRange,
}: RestaurantCardProps) {
  return (
    <article className="group bg-white rounded-2xl border border-neutral-200 overflow-hidden hover:border-neutral-300 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200 cursor-pointer">
      <div className="relative aspect-[4/3] overflow-hidden bg-neutral-100">
        <img
          src={image}
          alt={name}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute top-3 left-3 inline-flex items-center gap-1 bg-white/95 backdrop-blur px-2 py-1 rounded-full text-xs font-semibold text-neutral-900 shadow-sm">
          <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
          {rating.toFixed(1)}
        </div>
      </div>

      <div className="p-4">
        <div className="flex items-start justify-between gap-2 mb-1">
          <h3 className="font-semibold text-neutral-900 leading-tight">
            {name}
          </h3>
          <span className="text-sm text-neutral-500 shrink-0">{priceRange}</span>
        </div>
        <p className="text-sm text-neutral-500 mb-3">{cuisine}</p>
        <div className="flex items-center text-sm text-neutral-600">
          <Clock className="h-4 w-4 mr-1.5 text-neutral-400" />
          {deliveryTime} min
        </div>
      </div>
    </article>
  );
}
