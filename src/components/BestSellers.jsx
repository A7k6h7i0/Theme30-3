import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { ShoppingBag, Star, Heart, Flame, TrendingUp } from 'lucide-react';

const featured = {
  id: 'main',
  name: 'The Grand Duchess',
  tagline: 'Our Signature Masterpiece',
  description:
    'Six layers of alternating dark chocolate ganache and vanilla bean cream, wrapped in hand-painted gold fondant with cascading sugar flowers. This is not just a cake — it\'s an edible work of art that has graced over 500 wedding tables.',
  price: 340,
  serves: '30–40 guests',
  rating: 5.0,
  reviews: 248,
  prepTime: '5–7 days',
  image: 'https://images.unsplash.com/photo-1622621746668-59fb299bc4d7?auto=format&fit=crop&w=900&q=85',
  tags: ['Wedding', 'Signature', 'Gold Leaf', 'Custom'],
  ingredients: ['Belgian Chocolate', 'Madagascar Vanilla', 'Gold Leaf', 'Fresh Flowers'],
};

const bestsellers = [
  {
    id: 'b1',
    name: 'Raspberry Royale',
    category: 'Celebration',
    price: 89,
    rating: 4.9,
    orders: '2.1k orders',
    image: 'https://images.unsplash.com/photo-1571115177098-24ec42ed204d?auto=format&fit=crop&w=300&q=80',
    hot: true,
  },
  {
    id: 'b2',
    name: 'Citrus Sunrise Tart',
    category: 'Pastry',
    price: 48,
    rating: 4.8,
    orders: '1.8k orders',
    image: 'https://images.unsplash.com/photo-1568051243839-a8cb6ab22793?auto=format&fit=crop&w=300&q=80',
    hot: false,
  },
  {
    id: 'b3',
    name: 'Macaron Tower',
    category: 'Special',
    price: 135,
    rating: 5.0,
    orders: '940 orders',
    image: 'https://images.unsplash.com/photo-1587314168485-3236d6da7243?auto=format&fit=crop&w=300&q=80',
    hot: true,
  },
  {
    id: 'b4',
    name: 'Honey Lavender Cake',
    category: 'Seasonal',
    price: 98,
    rating: 4.9,
    orders: '1.2k orders',
    image: 'https://images.unsplash.com/photo-1583350173163-a14a43853564?auto=format&fit=crop&w=300&q=80',
    hot: false,
  },
  {
    id: 'b5',
    name: 'Triple Berry Pavlova',
    category: 'Dessert',
    price: 65,
    rating: 4.8,
    orders: '880 orders',
    image: 'https://images.unsplash.com/photo-1612203985729-70726954388c?auto=format&fit=crop&w=300&q=80',
    hot: false,
  },
];

export default function BestSellers() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });
  const [liked, setLiked] = useState({});

  return (
    <section id="bestsellers" className="py-24 md:py-32 bg-choco-900 relative overflow-hidden">
      {/* Decorative gradients */}
      <div
        className="absolute top-0 right-0 w-[600px] h-[600px] opacity-10 pointer-events-none"
        style={{ background: 'radial-gradient(circle, #D4AF37 0%, transparent 70%)' }}
      />
      <div
        className="absolute bottom-0 left-0 w-[400px] h-[400px] opacity-8 pointer-events-none"
        style={{ background: 'radial-gradient(circle, #E8728A 0%, transparent 70%)' }}
      />

      <div ref={ref} className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-gold-600/40 text-gold-400 text-sm font-dm font-semibold mb-4"
            style={{ background: 'rgba(212,175,55,0.1)' }}
          >
            <Flame size={14} /> Best Sellers <TrendingUp size={14} />
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            className="font-playfair text-4xl md:text-5xl lg:text-6xl font-bold text-cream-100 mb-4"
          >
            Our Customers'
            <br />
            <span className="shimmer-text italic">Favourites</span>
          </motion.h2>
          <div className="section-divider" />
        </div>

        {/* Content: Featured + List */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-10">
          {/* Featured */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-3 group relative overflow-hidden rounded-3xl"
          >
            <div className="relative h-80 lg:h-[550px] img-zoom">
              <img
                src={featured.image}
                alt={featured.name}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-choco-900/95 via-choco-900/40 to-transparent" />
            </div>

            <div className="absolute inset-0 p-8 flex flex-col justify-end">
              {/* Tagline */}
              <div className="flex items-center gap-2 mb-3">
                <span className="text-gold-400 font-cormorant italic text-base">{featured.tagline}</span>
                <span className="text-gold-600/50">·</span>
                <div className="flex items-center gap-1">
                  <Star size={12} fill="#D4AF37" className="text-gold-400" />
                  <span className="text-gold-400 text-xs font-dm font-bold">{featured.rating}</span>
                  <span className="text-gold-600/60 text-xs">({featured.reviews})</span>
                </div>
              </div>

              <h3 className="font-playfair text-3xl md:text-4xl font-bold text-cream-100 mb-3">
                {featured.name}
              </h3>

              <p className="text-cream-300/70 font-dm text-sm leading-relaxed mb-5 max-w-md opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-500">
                {featured.description}
              </p>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mb-5">
                {featured.tags.map(tag => (
                  <span key={tag} className="text-xs px-3 py-1 rounded-full font-dm font-medium text-gold-300"
                    style={{ background: 'rgba(212,175,55,0.15)', border: '1px solid rgba(212,175,55,0.25)' }}>
                    {tag}
                  </span>
                ))}
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <span className="font-playfair text-4xl font-bold text-cream-100">${featured.price}</span>
                  <div className="text-cream-300/50 text-xs font-dm mt-1">Serves {featured.serves} · {featured.prepTime} lead time</div>
                </div>
                <div className="flex gap-3">
                  <motion.button
                    whileHover={{ scale: 1.08 }}
                    whileTap={{ scale: 0.92 }}
                    className="w-12 h-12 rounded-full glass-dark flex items-center justify-center text-rose-400 border border-rose-400/30"
                  >
                    <Heart size={18} />
                  </motion.button>
                  <motion.a
                    href="#contact"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="btn-primary flex items-center gap-2"
                  >
                    <ShoppingBag size={16} /> Order Now
                  </motion.a>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Best Seller List */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            {bestsellers.map((item, i) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: 40 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.3 + i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="group flex items-center gap-4 glass-dark rounded-2xl p-4 hover:border-gold-500/40 transition-all duration-300 cursor-pointer"
                style={{ border: '1px solid rgba(212,175,55,0.15)' }}
              >
                {/* Rank */}
                <div className="font-playfair text-2xl font-bold text-gradient-gold w-8 text-center shrink-0">
                  {i + 1}
                </div>

                {/* Image */}
                <div className="w-16 h-16 rounded-xl overflow-hidden shrink-0 img-zoom">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover" loading="lazy" />
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <h4 className="font-playfair font-bold text-cream-100 text-sm leading-tight truncate">
                      {item.name}
                    </h4>
                    {item.hot && (
                      <Flame size={12} className="text-rose-400 shrink-0" />
                    )}
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-gold-600/60 font-dm">{item.category}</span>
                    <span className="text-gold-600/30">·</span>
                    <div className="flex items-center gap-0.5">
                      <Star size={10} fill="#D4AF37" className="text-gold-500" />
                      <span className="text-xs text-gold-400 font-dm">{item.rating}</span>
                    </div>
                  </div>
                  <div className="text-xs text-cream-300/30 font-dm mt-0.5">{item.orders}</div>
                </div>

                {/* Price + action */}
                <div className="text-right shrink-0">
                  <div className="font-playfair font-bold text-cream-100">${item.price}</div>
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => setLiked(prev => ({ ...prev, [item.id]: !prev[item.id] }))}
                    className={`mt-1 ${liked[item.id] ? 'text-rose-400' : 'text-cream-300/30 hover:text-rose-400'} transition-colors`}
                  >
                    <Heart size={14} fill={liked[item.id] ? 'currentColor' : 'none'} />
                  </motion.button>
                </div>
              </motion.div>
            ))}

            {/* View all */}
            <motion.a
              href="#featured"
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ delay: 0.9 }}
              whileHover={{ scale: 1.02 }}
              className="flex items-center justify-center gap-2 py-3.5 rounded-2xl border-2 border-gold-600/30 text-gold-400 font-dm font-semibold text-sm hover:border-gold-500 hover:bg-gold-500/10 transition-all"
            >
              View All Products →
            </motion.a>
          </div>
        </div>
      </div>
    </section>
  );
}
