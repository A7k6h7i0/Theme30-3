import { motion } from 'framer-motion';
import { Heart, ArrowUp, Mail, Phone, MapPin } from 'lucide-react';
import { InstagramIcon, FacebookIcon, YoutubeIcon } from './SocialIcons';

const footerLinks = {
  'Cakes & Sweets': [
    'Wedding Cakes',
    'Birthday Cakes',
    'Custom Cakes',
    'Cupcakes',
    'Macarons',
    'Pastries',
    'Dessert Boxes',
  ],
  'Services': [
    'Cake Consultations',
    'Cake Tasting',
    'Wedding Packages',
    'Corporate Orders',
    'Same-Day Delivery',
    'Gift Wrapping',
  ],
  'Company': [
    'Our Story',
    'Meet the Team',
    'Press & Awards',
    'Sustainability',
    'Careers',
    'Affiliate Program',
  ],
  'Help': [
    'FAQ',
    'Ordering Guide',
    'Dietary Info',
    'Delivery Zones',
    'Return Policy',
    'Contact Us',
  ],
};

export default function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className="relative overflow-hidden" style={{ background: '#1A0B00' }}>
      {/* Top gradient line */}
      <div className="h-px w-full" style={{ background: 'linear-gradient(90deg, transparent, #D4AF37, #E8728A, #D4AF37, transparent)' }} />

      {/* Newsletter strip */}
      <div className="border-b border-white/5" style={{ background: 'rgba(212,175,55,0.06)' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="font-playfair text-2xl font-bold text-cream-100 mb-1">
                Get Sweet Inspiration in Your Inbox
              </h3>
              <p className="text-cream-300/50 font-dm text-sm">
                New cake designs, seasonal offers, and baking tips. No spam, we promise.
              </p>
            </div>
            <div className="flex gap-2 w-full md:w-auto">
              <input
                type="email"
                placeholder="your@email.com"
                className="flex-1 md:w-64 bg-white/8 border border-white/10 rounded-full px-5 py-2.5 text-cream-200 font-dm text-sm outline-none focus:border-gold-400/60 transition-colors placeholder-cream-300/30"
              />
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-primary whitespace-nowrap flex items-center gap-2 text-sm"
              >
                <Mail size={15} />
                Subscribe
              </motion.button>
            </div>
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-10">
          {/* Brand column */}
          <div className="lg:col-span-2">
            {/* Logo */}
            <div className="flex items-center gap-3 mb-5">
              <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" width="40" height="40">
                <circle cx="20" cy="20" r="20" fill="#D4AF37" fillOpacity="0.15" />
                <path d="M10 26h20v3a2 2 0 01-2 2H12a2 2 0 01-2-2v-3z" fill="#D4AF37" />
                <path d="M10 20h20v6H10z" fill="#B8952A" />
                <path d="M12 14h16v6H12z" fill="#D4AF37" />
                <path d="M14 10h12v4H14z" fill="#F0CF70" />
                <path d="M18 6l2-4 2 4" stroke="#E8728A" strokeWidth="1.5" strokeLinecap="round" />
                <circle cx="20" cy="5" r="1.5" fill="#E8728A" />
              </svg>
              <div>
                <div className="font-playfair font-bold text-xl text-cream-100">Maison Douceur</div>
                <div className="text-xs tracking-[0.2em] uppercase font-dm text-gold-500/70">Artisan Patisserie</div>
              </div>
            </div>

            <p className="text-cream-300/50 font-dm text-sm leading-relaxed mb-6 max-w-xs">
              Handcrafted cakes made with premium ingredients, unwavering passion, and a dedication to making your sweetest moments unforgettable.
            </p>

            {/* Contact mini */}
            <div className="space-y-2.5 mb-6">
              {[
                { icon: MapPin, text: '142 Pâtisserie Lane, New York, NY' },
                { icon: Phone, text: '(555) 824-7890' },
                { icon: Mail, text: 'hello@maisondouceur.com' },
              ].map((item) => (
                <div key={item.text} className="flex items-center gap-2.5 text-cream-300/50 font-dm text-xs">
                  <item.icon size={13} className="text-gold-500/60 shrink-0" />
                  {item.text}
                </div>
              ))}
            </div>

            {/* Social */}
            <div className="flex gap-2.5">
              {[
                { Icon: InstagramIcon, href: '#', color: '#E8728A' },
                { Icon: FacebookIcon, href: '#', color: '#4267B2' },
                { Icon: YoutubeIcon, href: '#', color: '#FF0000' },
              ].map(({ Icon, href, color }) => (
                <motion.a
                  key={href + color}
                  href={href}
                  whileHover={{ scale: 1.15, y: -2 }}
                  className="w-9 h-9 rounded-full flex items-center justify-center text-cream-300/50 hover:text-white transition-colors"
                  style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.08)' }}
                  onMouseEnter={e => e.currentTarget.style.background = color + '25'}
                  onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.06)'}
                >
                  <Icon size={15} />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([heading, links]) => (
            <div key={heading}>
              <h4 className="font-dm font-bold text-cream-100/80 text-sm mb-4 tracking-wide">{heading}</h4>
              <ul className="space-y-2.5">
                {links.map(link => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-cream-300/40 font-dm text-sm hover:text-gold-400 transition-colors duration-200"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-cream-300/30 font-dm text-xs">
            © 2026 Maison Douceur. All rights reserved.
          </p>
          <p className="text-cream-300/30 font-dm text-xs flex items-center gap-1">
            Made with <Heart size={11} className="text-rose-400" /> in New York
          </p>
          <div className="flex items-center gap-4">
            {['Privacy Policy', 'Terms', 'Cookies'].map(link => (
              <a key={link} href="#" className="text-cream-300/30 font-dm text-xs hover:text-gold-400 transition-colors">
                {link}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll to top */}
      <motion.button
        onClick={scrollToTop}
        whileHover={{ scale: 1.1, y: -2 }}
        whileTap={{ scale: 0.95 }}
        className="fixed bottom-6 right-6 z-50 w-12 h-12 rounded-full flex items-center justify-center shadow-xl"
        style={{
          background: 'linear-gradient(135deg, #D4AF37, #B8952A)',
          boxShadow: '0 4px 20px rgba(212,175,55,0.4)',
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
      >
        <ArrowUp size={18} className="text-choco-900" />
      </motion.button>
    </footer>
  );
}
