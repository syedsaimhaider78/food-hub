import { ShoppingCart, Search, User, UtensilsCrossed } from 'lucide-react';

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 bg-white/90 backdrop-blur-md border-b border-neutral-200 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-4">
          <a href="#" className="flex items-center gap-2 shrink-0">
            <UtensilsCrossed className="h-6 w-6 text-orange-600" />
            <span className="text-xl font-bold tracking-tight text-neutral-900">
              Food<span className="text-orange-600">Hub</span>
            </span>
          </a>

          <div className="hidden md:block flex-1 max-w-xl">
            <label className="relative block">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400 h-4 w-4" />
              <input
                type="text"
                placeholder="Search for restaurants or dishes"
                className="w-full pl-10 pr-4 py-2 text-sm rounded-full bg-neutral-100 border border-transparent focus:outline-none focus:bg-white focus:border-orange-500 transition-colors"
              />
            </label>
          </div>

          <div className="flex items-center gap-1 sm:gap-2">
            <button
              aria-label="Search"
              className="md:hidden p-2 rounded-full text-neutral-600 hover:bg-neutral-100 transition-colors"
            >
              <Search className="h-5 w-5" />
            </button>
            <button
              aria-label="Account"
              className="p-2 rounded-full text-neutral-600 hover:bg-neutral-100 transition-colors"
            >
              <User className="h-5 w-5" />
            </button>
            <button
              aria-label="Cart"
              className="relative p-2 rounded-full text-neutral-600 hover:bg-neutral-100 transition-colors"
            >
              <ShoppingCart className="h-5 w-5" />
              <span className="absolute top-0 right-0 bg-orange-600 text-white text-[10px] font-semibold rounded-full h-4 w-4 flex items-center justify-center">
                0
              </span>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
