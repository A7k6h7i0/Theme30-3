import { useRef, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { Heart, MessageCircle, ExternalLink } from 'lucide-react';
import { InstagramIcon } from './SocialIcons';

const photos = [
  {
    id: 1,
    src: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=500&q=80',
    likes: 2847,
    comments: 143,
    caption: 'A dream in white 🤍 Custom wedding cake with cascading gardenia blooms',
    size: 'tall',
  },
  {
    id: 2,
    src: 'https://images.unsplash.com/photo-1571115177098-24ec42ed204d?auto=format&fit=crop&w=500&q=80',
    likes: 1923,
    comments: 87,
    caption: 'Rainbow cupcake heaven 🌈 Today\'s fresh bake',
    size: 'normal',
  },
  {
    id: 3,
    src: 'https://images.unsplash.com/photo-1486427944299-d1955d23e34d?auto=format&fit=crop&w=500&q=80',
    likes: 3241,
    comments: 198,
    caption: 'Dark chocolate mirror glaze — pure alchemy ✨',
    size: 'normal',
  },
  {
    id: 4,
    src: 'https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?auto=format&fit=crop&w=500&q=80',
    likes: 1567,
    comments: 62,
    caption: 'Spring cupcake collection is here 🌸',
    size: 'normal',
  },
  {
    id: 5,
    src: 'https://images.unsplash.com/photo-1587314168485-3236d6da7243?auto=format&fit=crop&w=500&q=80',
    likes: 4102,
    comments: 231,
    caption: 'Parisian macaron tower — 5 flavours of perfection 🗼',
    size: 'tall',
  },
  {
    id: 6,
    src: 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=500&q=80',
    likes: 1289,
    comments: 44,
    caption: 'Freshly baked shortbread cookies 🍪',
    size: 'normal',
  },
  {
    id: 7,
    src: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=500&q=80',
    likes: 2108,
    comments: 96,
    caption: 'Morning pastries fresh from the oven 🥐',
    size: 'normal',
  },
  {
    id: 8,
    src: 'https://images.unsplash.com/photo-1568051243839-a8cb6ab22793?auto=format&fit=crop&w=500&q=80',
    likes: 1876,
    comments: 78,
    caption: 'Lemon tart with caramelised meringue 🍋',
    size: 'normal',
  },
  {
    id: 9,
    src: 'https://images.unsplash.com/photo-1583350173163-a14a43853564?auto=format&fit=crop&w=500&q=80',
    likes: 2654,
    comments: 115,
    caption: 'Ombre rose cake — shades of love 💗',
    size: 'normal',
  },
  {
    id: 10,
    src: 'https://images.unsplash.com/photo-1614707267537-b85aaf00c4b7?auto=format&fit=crop&w=500&q=80',
    likes: 3087,
    comments: 156,
    caption: 'Gold leaf cupcake close-up ✨🧁',
    size: 'normal',
  },
];

function GalleryItem({ photo, index }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-30px' });
  const [hovered, setHovered] = useState(false);
  const [liked, setLiked] = useState(false);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={inView ? { opacity: 1, scale: 1 } : {}}
      transition={{ duration: 0.5, delay: index * 0.05, ease: [0.22, 1, 0.36, 1] }}
      className={`relative group overflow-hidden rounded-2xl cursor-pointer ${
        photo.size === 'tall' ? 'row-span-2' : ''
      }`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="relative w-full" style={{ paddingBottom: photo.size === 'tall' ? '130%' : '100%' }}>
        <img
          src={photo.src}
          alt={photo.caption}
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          loading="lazy"
        />
      </div>

      {/* Hover overlay */}
      <AnimatePresence>
        {hovered && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="absolute inset-0 bg-choco-900/70 flex flex-col items-center justify-center gap-3 p-4"
          >
            <div className="flex items-center gap-5">
              <button
                onClick={() => setLiked(l => !l)}
                className="flex items-center gap-1.5 text-white font-dm text-sm"
              >
                <Heart
                  size={20}
                  fill={liked ? '#E8728A' : 'none'}
                  className={liked ? 'text-rose-400' : 'text-white'}
                />
                <span>{liked ? photo.likes + 1 : photo.likes}</span>
              </button>
              <div className="flex items-center gap-1.5 text-white font-dm text-sm">
                <MessageCircle size={20} className="text-white" />
                <span>{photo.comments}</span>
              </div>
            </div>
            <motion.p
              initial={{ y: 10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.1 }}
              className="text-cream-200/80 font-dm text-xs text-center px-2 line-clamp-2 leading-relaxed"
            >
              {photo.caption}
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function InstagramGallery() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="gallery" className="py-24 md:py-32 bakery-pattern" style={{ background: '#FFFBF5' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div ref={ref} className="text-center mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-dm font-semibold mb-4"
            style={{
              background: 'linear-gradient(135deg, #f09433 0%,#e6683c 25%,#dc2743 50%,#cc2366 75%,#bc1888 100%)',
              color: 'white',
            }}
          >
            <InstagramIcon size={14} /> @maisondouceur
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            className="font-playfair text-4xl md:text-5xl lg:text-6xl font-bold text-choco-800 mb-4"
          >
            Follow Our
            <br />
            <span className="text-gradient-gold italic">Sweet Journey</span>
          </motion.h2>
          <div className="section-divider mb-4" />
          <motion.p
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.2 }}
            className="text-choco-500 font-dm text-lg max-w-md mx-auto"
          >
            Behind-the-scenes magic, new creations, and daily inspiration
          </motion.p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
          {photos.map((photo, i) => (
            <GalleryItem key={photo.id} photo={photo} index={i} />
          ))}
        </div>

        {/* Follow CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.8 }}
          className="text-center mt-10"
        >
          <motion.a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full font-dm font-semibold text-white"
            style={{
              background: 'linear-gradient(135deg, #f09433 0%,#e6683c 25%,#dc2743 50%,#cc2366 75%,#bc1888 100%)',
              boxShadow: '0 8px 30px rgba(220, 39, 67, 0.3)',
            }}
          >
            <InstagramIcon size={18} />
            Follow on Instagram
            <ExternalLink size={14} />
          </motion.a>
          <p className="text-choco-400 font-dm text-sm mt-3">28.4K followers · Updated daily</p>
        </motion.div>
      </div>
    </section>
  );
}
