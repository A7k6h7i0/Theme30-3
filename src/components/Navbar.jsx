import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, Menu, X, Phone, ChevronDown } from 'lucide-react';

const navLinks = [
  { label: 'Home', href: '#hero' },
  { label: 'Menu', href: '#featured', sub: ['Birthday Cakes', 'Wedding Cakes', 'Cupcakes', 'Pastries'] },
  { label: 'Custom Cakes', href: '#builder' },
  { label: 'About', href: '#about' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [cartCount] = useState(2);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      {/* Top bar */}
      <motion.div
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="bg-choco-800 text-cream-200 text-sm py-2 px-4 text-center hidden md:block"
      >
        <span className="opacity-75">Free delivery on orders over $75 · </span>
        <span className="text-gold-400 font-medium">Use code </span>
        <span className="text-gold-300 font-bold tracking-wider">SWEET15</span>
        <span className="opacity-75"> for 15% off your first order</span>
        <span className="ml-4 opacity-75">·</span>
        <span className="ml-4 flex items-center gap-1 inline-flex">
          <Phone size={12} />
          <span>(555) 824-7890</span>
        </span>
      </motion.div>

      {/* Main Navbar */}
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className={`sticky top-0 z-50 w-full transition-all duration-500 ${
          scrolled
            ? 'bg-cream-50/95 backdrop-blur-xl shadow-lg shadow-choco-800/10 py-3'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo */}
          <motion.a
            href="#hero"
            className="flex items-center gap-3 group"
            whileHover={{ scale: 1.02 }}
          >
            <div className="relative w-10 h-10">
              <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="20" cy="20" r="20" fill="#D4AF37" fillOpacity="0.15" />
                <path d="M10 26h20v3a2 2 0 01-2 2H12a2 2 0 01-2-2v-3z" fill="#D4AF37" />
                <path d="M10 20h20v6H10z" fill="#B8952A" />
                <path d="M12 14h16v6H12z" fill="#D4AF37" />
                <path d="M14 10h12v4H14z" fill="#F0CF70" />
                <path d="M18 6l2-4 2 4" stroke="#E8728A" strokeWidth="1.5" strokeLinecap="round" />
                <circle cx="20" cy="5" r="1.5" fill="#E8728A" />
                <path d="M10 20q2-3 4-1t4 1 4-1 4 1" stroke="#FFF5E8" strokeWidth="1.5" strokeLinecap="round" fill="none" />
              </svg>
            </div>
            <div>
              <div
                className="font-playfair font-bold text-xl leading-tight"
                style={{ color: scrolled ? '#3D2005' : '#FFF5E8' }}
              >
                Maison Douceur
              </div>
              <div
                className="text-xs tracking-[0.2em] uppercase font-dm"
                style={{ color: scrolled ? '#D4AF37' : 'rgba(212,175,55,0.85)' }}
              >
                Artisan Patisserie
              </div>
            </div>
          </motion.a>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <div key={link.label} className="relative group">
                <a
                  href={link.href}
                  onMouseEnter={() => link.sub && setActiveDropdown(link.label)}
                  onMouseLeave={() => setActiveDropdown(null)}
                  className={`flex items-center gap-1 px-4 py-2 rounded-full text-sm font-medium font-dm transition-all duration-200
                    ${scrolled
                      ? 'text-choco-700 hover:text-choco-900 hover:bg-cream-100'
                      : 'text-cream-100 hover:text-white hover:bg-white/10'
                    }`}
                >
                  {link.label}
                  {link.sub && <ChevronDown size={14} className="opacity-60" />}
                </a>
                {link.sub && (
                  <AnimatePresence>
                    {activeDropdown === link.label && (
                      <motion.div
                        initial={{ opacity: 0, y: 8, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 8, scale: 0.95 }}
                        transition={{ duration: 0.15 }}
                        onMouseEnter={() => setActiveDropdown(link.label)}
                        onMouseLeave={() => setActiveDropdown(null)}
                        className="absolute top-full left-0 mt-2 w-52 glass-card rounded-2xl shadow-xl overflow-hidden"
                      >
                        {link.sub.map((item) => (
                          <a
                            key={item}
                            href="#featured"
                            className="block px-5 py-3 text-sm text-choco-700 hover:text-choco-900 hover:bg-gold-200/50 transition-colors font-dm"
                          >
                            {item}
                          </a>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                )}
              </div>
            ))}
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-3">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="relative p-2.5 rounded-full transition-all duration-200"
              style={{
                background: scrolled ? 'rgba(255,245,232,0.8)' : 'rgba(255,255,255,0.1)',
                color: scrolled ? '#5C3D1E' : '#FFF5E8'
              }}
            >
              <ShoppingBag size={20} />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-rose-500 text-white text-xs rounded-full flex items-center justify-center font-bold">
                  {cartCount}
                </span>
              )}
            </motion.button>

            <motion.a
              href="#contact"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="hidden md:inline-flex items-center gap-2 btn-primary text-sm px-5 py-2.5"
            >
              Order Now
            </motion.a>

            {/* Mobile menu toggle */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden p-2 rounded-full"
              style={{ color: scrolled ? '#5C3D1E' : '#FFF5E8' }}
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="lg:hidden overflow-hidden bg-cream-50/98 backdrop-blur-xl border-t border-gold-200/50"
            >
              <div className="px-4 py-4 space-y-1">
                {navLinks.map((link, i) => (
                  <motion.a
                    key={link.label}
                    href={link.href}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                    onClick={() => setMobileOpen(false)}
                    className="block px-4 py-3 rounded-xl text-choco-700 font-dm font-medium hover:bg-cream-100 hover:text-choco-900 transition-colors"
                  >
                    {link.label}
                  </motion.a>
                ))}
                <div className="pt-3">
                  <a href="#contact" className="btn-primary w-full text-center block">
                    Order Now
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>
    </>
  );
}
