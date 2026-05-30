import './index.css';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import FeaturedCakes from './components/FeaturedCakes';
import CakeCategories from './components/CakeCategories';
import Process from './components/Process';
import CustomBuilder from './components/CustomBuilder';
import BestSellers from './components/BestSellers';
import Testimonials from './components/Testimonials';
import InstagramGallery from './components/InstagramGallery';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <FeaturedCakes />
        <CakeCategories />
        <Process />
        <CustomBuilder />
        <BestSellers />
        <Testimonials />
        <InstagramGallery />
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
