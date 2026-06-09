import { UtensilsCrossed } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-neutral-200 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <UtensilsCrossed className="h-5 w-5 text-orange-600" />
          <span className="font-semibold text-neutral-900">
            Food<span className="text-orange-600">Hub</span>
          </span>
        </div>
        <p className="text-sm text-neutral-500">
          &copy; {new Date().getFullYear()} FoodHub. Frontend demo project.
        </p>
      </div>
    </footer>
  );
}
