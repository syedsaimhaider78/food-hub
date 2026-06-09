import { ArrowRight } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-orange-50 via-white to-amber-50">
      <div
        aria-hidden
        className="absolute -top-24 -right-24 h-72 w-72 rounded-full bg-orange-200/40 blur-3xl"
      />
      <div
        aria-hidden
        className="absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-amber-200/40 blur-3xl"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-24 lg:py-32">
        <div className="max-w-2xl">
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-orange-100 text-orange-700 mb-6">
            Delivering happiness, one meal at a time
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-neutral-900 leading-tight mb-6">
            Great food,{' '}
            <span className="text-orange-600">delivered fast</span> to your door.
          </h1>
          <p className="text-lg text-neutral-600 mb-8 max-w-xl">
            Discover restaurants, browse menus, and get your favorite meals
            delivered in minutes.
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <button className="inline-flex items-center justify-center gap-2 bg-orange-600 text-white px-6 py-3 rounded-full font-medium hover:bg-orange-700 transition-colors">
              Order now <ArrowRight className="h-4 w-4" />
            </button>
            <button className="inline-flex items-center justify-center bg-white text-neutral-900 px-6 py-3 rounded-full font-medium border border-neutral-200 hover:bg-neutral-50 transition-colors">
              Browse menu
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
