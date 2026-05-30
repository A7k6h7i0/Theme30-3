import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const steps = [
  {
    number: '01',
    title: 'Consultation',
    description: 'Tell us your vision. We\'ll discuss flavours, design, size, and every detail that makes your cake uniquely yours.',
    icon: '💬',
    image: 'https://images.unsplash.com/photo-1551404473-2b59b5e7a6d5?auto=format&fit=crop&w=500&q=80',
  },
  {
    number: '02',
    title: 'Tasting Session',
    description: 'Experience our flavours first-hand. Sample our finest creations and choose what delights your palate.',
    icon: '🍽️',
    image: 'https://images.unsplash.com/photo-1627308595229-7830a5c91f9f?auto=format&fit=crop&w=500&q=80',
  },
  {
    number: '03',
    title: 'Baking Magic',
    description: 'Our pastry chefs craft your cake with premium organic ingredients, perfecting every layer with love.',
    icon: '👨‍🍳',
    image: 'https://images.unsplash.com/photo-1612203985729-70726954388c?auto=format&fit=crop&w=500&q=80',
  },
  {
    number: '04',
    title: 'Delivered Fresh',
    description: 'Your cake arrives in perfect condition, beautifully packaged, and ready to be the star of your celebration.',
    icon: '🎁',
    image: 'https://images.unsplash.com/photo-1622621746668-59fb299bc4d7?auto=format&fit=crop&w=500&q=80',
  },
];

const milestones = [
  { year: '2012', event: 'Founded in a small Brooklyn kitchen' },
  { year: '2015', event: 'First James Beard Award nomination' },
  { year: '2018', event: 'Opened flagship New York bakery' },
  { year: '2021', event: 'Featured in Vogue & Brides Magazine' },
  { year: '2024', event: 'Expanded nationwide dessert box shipping' },
];

export default function Process() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });
  const milestoneRef = useRef(null);
  const milestoneInView = useInView(milestoneRef, { once: true, margin: '-80px' });

  return (
    <section id="about" className="py-24 md:py-32 overflow-hidden" style={{ background: 'linear-gradient(180deg, #FFF8F2 0%, #FFFBF5 100%)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div ref={ref} className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            className="inline-flex items-center gap-2 px-4 py-2 bg-gold-200/60 rounded-full text-gold-700 text-sm font-dm font-semibold mb-4"
          >
            ✦ Our Process ✦
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            className="font-playfair text-4xl md:text-5xl lg:text-6xl font-bold text-choco-800 mb-4"
          >
            From Dream to
            <br />
            <span className="text-gradient-gold italic">Delicious Reality</span>
          </motion.h2>
          <div className="section-divider mb-4" />
          <motion.p
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.2 }}
            className="text-choco-500 font-dm text-lg max-w-lg mx-auto"
          >
            Every great cake starts with a conversation. Here's how we bring your vision to life.
          </motion.p>
        </div>

        {/* Steps grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-24">
          {steps.map((step, i) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="group relative"
            >
              {/* Connector line */}
              {i < steps.length - 1 && (
                <div className="hidden lg:block absolute top-16 left-full w-full h-px z-0"
                  style={{ background: 'linear-gradient(90deg, #D4AF37, transparent)', width: 'calc(100% - 3rem)', left: '50%' }}
                />
              )}

              <div className="relative z-10">
                {/* Image */}
                <div className="relative h-48 rounded-2xl overflow-hidden mb-5 img-zoom">
                  <img
                    src={step.image}
                    alt={step.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-choco-800/60 to-transparent" />
                  <div className="absolute bottom-3 left-3 font-playfair text-4xl font-bold text-white/20">
                    {step.number}
                  </div>
                </div>

                {/* Step number badge */}
                <div className="absolute -top-3 -right-3 w-10 h-10 rounded-full bg-gold-500 flex items-center justify-center z-20 shadow-lg shadow-gold-500/30">
                  <span className="text-choco-900 font-dm font-bold text-xs">{step.number}</span>
                </div>

                <div className="text-2xl mb-2">{step.icon}</div>
                <h3 className="font-playfair text-xl font-bold text-choco-800 mb-2">{step.title}</h3>
                <p className="text-choco-500 font-dm text-sm leading-relaxed">{step.description}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Milestones / Timeline */}
        <div ref={milestoneRef} className="relative max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <motion.h3
              initial={{ opacity: 0, y: 20 }}
              animate={milestoneInView ? { opacity: 1, y: 0 } : {}}
              className="font-playfair text-3xl md:text-4xl font-bold text-choco-800 mb-2"
            >
              Our Sweet <span className="text-gradient-gold italic">Journey</span>
            </motion.h3>
            <div className="section-divider" />
          </div>

          <div className="relative">
            {/* Center line */}
            <div className="absolute left-1/2 -translate-x-px top-0 bottom-0 w-px bg-gradient-to-b from-gold-400 via-rose-300 to-transparent" />

            {milestones.map((m, i) => (
              <motion.div
                key={m.year}
                initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }}
                animate={milestoneInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: i * 0.12 }}
                className={`relative flex items-center mb-8 ${i % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}
              >
                <div className={`w-5/12 ${i % 2 === 0 ? 'text-right pr-8' : 'text-left pl-8'}`}>
                  <div className="font-playfair text-2xl font-bold text-gradient-gold">{m.year}</div>
                  <div className="text-choco-600 font-dm text-sm mt-1">{m.event}</div>
                </div>
                <div className="absolute left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-gold-400 border-4 border-cream-50 shadow-md" />
                <div className="w-5/12" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
