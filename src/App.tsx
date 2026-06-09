import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Hero from './components/home/Hero';
import Categories from './components/home/Categories';
import RestaurantList from './components/restaurant/RestaurantList';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-neutral-900">
      <Navbar />
      <main className="flex-1 pt-16">
        <Hero />
        <Categories />
        <RestaurantList />
      </main>
      <Footer />
    </div>
  );
}
