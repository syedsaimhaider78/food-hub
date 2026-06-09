# Food Hub

A simple, modern restaurant browsing UI — the kind of front page you'd see on a
food-delivery app. Browse restaurants, filter by category, and explore.

## Tech stack

- **React 18** with **TypeScript**
- **Vite** for the dev server and build
- **Tailwind CSS** for styling
- **lucide-react** for icons

## Getting started

```bash
npm install
npm run dev
```

The dev server runs at `http://localhost:5173` by default.

### Other scripts

```bash
npm run build    # type-check + production build to dist/
npm run preview  # preview the production build locally
npm run lint     # run ESLint
```

## Project structure

```
src/
  components/
    layout/        # Navbar, Footer
    home/          # Hero, Categories
    restaurant/    # RestaurantCard, RestaurantList
  data/            # restaurants.ts, categories.ts
  types/           # shared TypeScript interfaces
  App.tsx
  main.tsx
```

Restaurant and category data is mocked in `src/data/`. There's no backend —
this is a static UI demo.

## A note from the author

I'm primarily a backend developer; this is a frontend practice project I'm
keeping in my portfolio to show I can also ship clean, presentable UI work.
It started from a bolt.new scaffold and was refactored from there. The focus
is layout, structure, and visual polish — not features.
