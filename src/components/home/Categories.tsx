import { categories } from '../../data/categories';

export default function Categories() {
  return (
    <section className="py-12 sm:py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-neutral-900">
            Browse by category
          </h2>
          <p className="text-neutral-500 mt-1">Pick a craving, find your meal.</p>
        </div>

        <div className="grid grid-cols-3 sm:grid-cols-3 md:grid-cols-6 gap-3 sm:gap-4">
          {categories.map((category) => {
            const Icon = category.icon;
            return (
              <button
                key={category.id}
                className="group flex flex-col items-center justify-center gap-2 p-4 sm:p-5 bg-white rounded-xl border border-neutral-200 hover:border-orange-300 hover:shadow-sm transition-all"
              >
                <span className="flex items-center justify-center h-12 w-12 rounded-full bg-orange-50 group-hover:bg-orange-100 transition-colors">
                  <Icon className="h-6 w-6 text-orange-600" />
                </span>
                <span className="text-sm font-medium text-neutral-700">
                  {category.name}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
