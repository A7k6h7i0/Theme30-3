import { useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, useMotionValue, useSpring } from 'framer-motion';
import { ArrowRight, Star, ChevronDown, Sparkles, Award } from 'lucide-react';

const FloatingShape = ({ children, className, delay = 0, duration = 6 }) => (
  <motion.div
    className={`absolute pointer-events-none select-none ${className}`}
    animate={{
      y: [0, -20, -8, -18, 0],
      rotate: [0, 3, -2, 4, 0],
      scale: [1, 1.05, 0.98, 1.03, 1],
    }}
    transition={{
      duration,
      delay,
      repeat: Infinity,
      ease: 'easeInOut',
    }}
  >
    {children}
  </motion.div>
);

const Sprinkle = ({ x, y, color, delay, size = 8 }) => (
  <motion.div
    className="absolute rounded-full pointer-events-none"
    style={{ left: `${x}%`, top: `${y}%`, width: size, height: size * 3, background: color, borderRadius: 4, transformOrigin: 'center' }}
    animate={{
      y: [0, -30, 0],
      rotate: [0, 180, 360],
      opacity: [0.7, 1, 0.7],
    }}
    transition={{ duration: 4 + delay, delay, repeat: Infinity, ease: 'easeInOut' }}
  />
);

const sprinkles = [
  { x: 8, y: 20, color: '#E8728A', delay: 0, size: 5 },
  { x: 15, y: 60, color: '#D4AF37', delay: 0.5, size: 6 },
  { x: 85, y: 25, color: '#F4A0B5', delay: 1, size: 4 },
  { x: 92, y: 65, color: '#D4AF37', delay: 1.5, size: 7 },
  { x: 5, y: 80, color: '#E8728A', delay: 2, size: 5 },
  { x: 95, y: 45, color: '#F0CF70', delay: 0.8, size: 4 },
  { x: 20, y: 88, color: '#D4AF37', delay: 1.2, size: 6 },
  { x: 78, y: 82, color: '#E8728A', delay: 0.3, size: 5 },
];

const stats = [
  { value: '10K+', label: 'Happy Customers' },
  { value: '500+', label: 'Cake Designs' },
  { value: '12', label: 'Years of Magic' },
  { value: '4.9★', label: 'Avg. Rating' },
];

export default function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 30, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 30, damping: 20 });

  useEffect(() => {
    const handleMouse = (e) => {
      const rect = ref.current?.getBoundingClientRect();
      if (rect) {
        mouseX.set((e.clientX - rect.left - rect.width / 2) / 30);
        mouseY.set((e.clientY - rect.top - rect.height / 2) / 30);
      }
    };
    window.addEventListener('mousemove', handleMouse);
    return () => window.removeEventListener('mousemove', handleMouse);
  }, [mouseX, mouseY]);

  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.15 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } },
  };

  return (
    <section id="hero" ref={ref} className="relative min-h-screen flex flex-col overflow-hidden">
      {/* Background Image with parallax */}
      <motion.div className="absolute inset-0 z-0" style={{ scale }}>
        <img
          src="https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=1920&q=90"
          alt="Elegant wedding cake"
          className="w-full h-full object-cover"
        />
        {/* Gradient overlays */}
        <div className="absolute inset-0 bg-gradient-to-r from-choco-900/90 via-choco-800/70 to-choco-900/50" />
        <div className="absolute inset-0 bg-gradient-to-t from-choco-900/80 via-transparent to-transparent" />
        <div className="absolute inset-0" style={{
          background: 'radial-gradient(ellipse at 30% 50%, rgba(92,61,30,0.3) 0%, transparent 60%)'
        }} />
      </motion.div>

      {/* Floating Sprinkles */}
      {sprinkles.map((s, i) => (
        <Sprinkle key={i} {...s} />
      ))}

      {/* Floating decorative elements */}
      <FloatingShape className="top-[15%] right-[8%] opacity-25 z-10" delay={0} duration={7}>
        <svg width="120" height="120" viewBox="0 0 120 120" fill="none">
          <circle cx="60" cy="60" r="55" stroke="#D4AF37" strokeWidth="1.5" strokeDasharray="8 4" />
          <circle cx="60" cy="60" r="40" stroke="#F0CF70" strokeWidth="1" strokeDasharray="4 6" />
          <circle cx="60" cy="60" r="8" fill="#D4AF37" fillOpacity="0.6" />
        </svg>
      </FloatingShape>

      <FloatingShape className="top-[25%] right-[15%] opacity-40 z-10" delay={1.5} duration={8}>
        <svg width="60" height="60" viewBox="0 0 60 60" fill="none">
          <path d="M30 5l5 15h15l-12 9 5 15-13-9-13 9 5-15L9 20h15z" fill="#D4AF37" fillOpacity="0.7" />
        </svg>
      </FloatingShape>

      <FloatingShape className="bottom-[30%] right-[5%] opacity-30 z-10" delay={0.8} duration={9}>
        <svg width="80" height="80" viewBox="0 0 80 80" fill="none">
          <path d="M40 8C40 8 55 20 55 35C55 44 48 50 40 50C32 50 25 44 25 35C25 20 40 8 40 8Z" fill="#E8728A" fillOpacity="0.5" />
          <path d="M40 15C40 15 50 24 50 34C50 40 45.5 44 40 44C34.5 44 30 40 30 34C30 24 40 15 40 15Z" fill="#F4A0B5" fillOpacity="0.4" />
        </svg>
      </FloatingShape>

      <FloatingShape className="top-[45%] left-[3%] opacity-25 z-10" delay={2} duration={10}>
        <svg width="90" height="90" viewBox="0 0 90 90" fill="none">
          <path d="M45 10 L55 35 L82 35 L60 52 L68 77 L45 60 L22 77 L30 52 L8 35 L35 35 Z" stroke="#D4AF37" strokeWidth="2" fill="none" />
        </svg>
      </FloatingShape>

      <FloatingShape className="bottom-[20%] left-[8%] opacity-35 z-10" delay={0.4} duration={6}>
        <svg width="50" height="50" viewBox="0 0 50 50" fill="none">
          <path d="M25 5C30 15 45 15 45 25C45 35 35 45 25 45C15 45 5 35 5 25C5 15 20 15 25 5Z" fill="#F0CF70" fillOpacity="0.6" />
        </svg>
      </FloatingShape>

      {/* Floating cake illustration */}
      <FloatingShape className="top-[10%] left-[12%] opacity-20 z-10 hidden lg:block" delay={1} duration={8}>
        <svg width="140" height="140" viewBox="0 0 140 140" fill="none">
          <ellipse cx="70" cy="110" rx="55" ry="10" fill="#3D2005" fillOpacity="0.3" />
          <rect x="20" y="70" width="100" height="40" rx="8" fill="#8B6347" />
          <rect x="25" y="40" width="90" height="35" rx="6" fill="#B08060" />
          <rect x="30" y="20" width="80" height="25" rx="5" fill="#C8A880" />
          <path d="M20 70 Q70 55 120 70" stroke="#D4AF37" strokeWidth="3" fill="none" />
          <path d="M25 40 Q70 28 115 40" stroke="#F0CF70" strokeWidth="2.5" fill="none" />
          <circle cx="50" cy="15" r="5" fill="#E8728A" />
          <circle cx="70" cy="12" r="5" fill="#D4AF37" />
          <circle cx="90" cy="15" r="5" fill="#F4A0B5" />
          <rect x="48" y="8" width="3" height="8" fill="#F0CF70" />
          <rect x="68" y="5" width="3" height="8" fill="#E8728A" />
          <rect x="88" y="8" width="3" height="8" fill="#D4AF37" />
        </svg>
      </FloatingShape>

      {/* Main content */}
      <motion.div
        className="relative z-20 flex-1 flex items-center"
        style={{ opacity }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
          <div className="max-w-3xl">
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
            >
              {/* Badge */}
              <motion.div variants={itemVariants} className="inline-flex items-center gap-2 mb-6">
                <div className="flex items-center gap-2 px-4 py-2 rounded-full glass-dark text-gold-300 text-sm font-dm font-medium">
                  <Sparkles size={14} className="text-gold-400" />
                  <span>Artisan Bakery Since 2012</span>
                  <span className="w-1 h-1 rounded-full bg-gold-400" />
                  <Award size={14} className="text-gold-400" />
                  <span>Award Winning</span>
                </div>
              </motion.div>

              {/* Main Heading */}
              <motion.h1
                variants={itemVariants}
                className="font-playfair text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold leading-[0.95] mb-6"
              >
                <span className="text-cream-100">Every Cake</span>
                <br />
                <span className="text-cream-100">Tells a </span>
                <span className="shimmer-text italic">Story</span>
              </motion.h1>

              {/* Subheading */}
              <motion.p
                variants={itemVariants}
                className="text-cream-200/80 font-dm text-lg md:text-xl leading-relaxed mb-8 max-w-xl"
              >
                Handcrafted with premium ingredients and pure love. From intimate birthdays to grand
                weddings — your perfect cake, made to order.
              </motion.p>

              {/* CTA Buttons */}
              <motion.div variants={itemVariants} className="flex flex-wrap gap-4 mb-12">
                <motion.a
                  href="#builder"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.97 }}
                  className="btn-primary flex items-center gap-2 text-base"
                >
                  Design Your Cake
                  <ArrowRight size={18} />
                </motion.a>
                <motion.a
                  href="#featured"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.97 }}
                  className="btn-outline flex items-center gap-2 text-base"
                >
                  View Our Creations
                </motion.a>
              </motion.div>

              {/* Rating */}
              <motion.div variants={itemVariants} className="flex items-center gap-4">
                <div className="flex -space-x-3">
                  {['1005417', '1040881', '1130626', '1239291'].map((id, i) => (
                    <img
                      key={id}
                      src={`https://i.pravatar.cc/40?img=${i + 10}`}
                      alt="Customer"
                      className="w-9 h-9 rounded-full border-2 border-choco-700 object-cover"
                    />
                  ))}
                </div>
                <div>
                  <div className="flex text-gold-400 text-sm">
                    {'★★★★★'}
                  </div>
                  <div className="text-cream-200/70 text-xs font-dm">4.9 from 2,400+ reviews</div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* Stats Bar */}
      <motion.div
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 1 }}
        className="relative z-20 border-t border-white/10"
        style={{ background: 'rgba(42,21,0,0.6)', backdropFilter: 'blur(20px)' }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-white/10">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.2 + i * 0.1 }}
                className="py-5 px-6 text-center"
              >
                <div className="font-playfair text-2xl md:text-3xl font-bold text-gradient-gold">
                  {stat.value}
                </div>
                <div className="text-cream-300/60 text-xs font-dm mt-1 tracking-wide">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8 }}
        className="absolute bottom-24 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 cursor-pointer"
        onClick={() => document.getElementById('featured')?.scrollIntoView({ behavior: 'smooth' })}
      >
        <span className="text-cream-200/40 text-xs font-dm tracking-[0.15em] uppercase">Scroll to explore</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-6 h-10 border-2 border-cream-200/30 rounded-full flex items-start justify-center pt-2"
        >
          <div className="w-1 h-2.5 bg-gold-400 rounded-full" />
        </motion.div>
      </motion.div>
    </section>
  );
}
