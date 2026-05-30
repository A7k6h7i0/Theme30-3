import { useState, useRef } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { Plus, Minus, MessageCircle } from 'lucide-react';

const faqs = [
  {
    q: 'How far in advance should I order my cake?',
    a: 'We recommend ordering at least 7–14 days in advance for custom cakes, and 3–5 days for standard items. For wedding cakes, we suggest booking 3–6 months ahead to secure your date and allow time for consultations and tastings.',
    category: 'Ordering',
  },
  {
    q: 'Do you offer tastings before I place a large order?',
    a: 'Absolutely! We offer complimentary tasting sessions for orders over $150. During your tasting, you\'ll sample up to 5 cake flavours and 3 frosting options. Tastings can be scheduled Tuesday through Saturday by appointment.',
    category: 'Ordering',
  },
  {
    q: 'Can you accommodate dietary restrictions?',
    a: 'Yes! We offer gluten-free, dairy-free, egg-free, nut-free, and fully vegan options for most of our cakes. Please mention your requirements when ordering. Our kitchen does handle nuts, so we cannot guarantee a completely allergen-free environment.',
    category: 'Dietary',
  },
  {
    q: 'What are your delivery options?',
    a: 'We offer local delivery within 25 miles of our bakery ($15–$35 depending on distance). For wedding and tiered cakes over $200, delivery and setup are complimentary within 30 miles. Nationwide shipping is available for cookies, macarons, and dessert boxes.',
    category: 'Delivery',
  },
  {
    q: 'How should I store my cake?',
    a: 'Most cakes stay fresh at room temperature for 1–2 days or refrigerated for up to 5 days. Remove from the fridge 30–60 minutes before serving to allow it to come to room temperature. Fondant cakes should be kept at room temperature only. We include specific care instructions with every order.',
    category: 'Care',
  },
  {
    q: 'What is your cancellation and refund policy?',
    a: 'Orders cancelled 7+ days before pickup/delivery receive a full refund. Cancellations within 3–7 days receive a 50% refund. Within 48 hours, we are unable to issue refunds as baking will have commenced. We always do our best to accommodate changes where possible.',
    category: 'Policy',
  },
  {
    q: 'Do you do fondant and sugar flower work?',
    a: 'Yes — our pastry chefs are trained in advanced sugar craft. We create everything from delicate hand-rolled fondant roses to elaborate sugar sculptures. Custom sculpted fondant work requires at least 2 weeks lead time and starts from $50 for floral accents.',
    category: 'Custom',
  },
  {
    q: 'Can I see photos of past work before ordering?',
    a: 'Of course! Browse our gallery on Instagram (@maisondouceur) or visit our showroom Tuesday–Saturday between 10am–6pm. During a consultation, we\'ll show you our full portfolio and discuss your vision in detail.',
    category: 'Custom',
  },
];

const categories = ['All', 'Ordering', 'Dietary', 'Delivery', 'Care', 'Policy', 'Custom'];

function FAQItem({ faq, index, isOpen, onToggle }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      className={`border rounded-2xl overflow-hidden transition-colors duration-200 ${
        isOpen ? 'border-gold-400/50 bg-cream-50' : 'border-cream-200 bg-white/70 hover:border-gold-300/60'
      }`}
    >
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between gap-4 p-5 md:p-6 text-left"
      >
        <div className="flex items-start gap-3 flex-1 min-w-0">
          <span className="text-xs font-dm font-bold px-2 py-0.5 rounded-full mt-0.5 shrink-0"
            style={{ background: '#F0CF7030', color: '#9A7A1E' }}>
            {faq.category}
          </span>
          <span className={`font-playfair font-semibold text-base md:text-lg leading-tight ${isOpen ? 'text-choco-800' : 'text-choco-700'}`}>
            {faq.q}
          </span>
        </div>
        <div className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 ${
          isOpen ? 'bg-gold-500 text-white' : 'bg-cream-200 text-choco-600'
        }`}>
          {isOpen ? <Minus size={14} /> : <Plus size={14} />}
        </div>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="px-5 md:px-6 pb-5 md:pb-6">
              <div className="pl-[4.5rem]">
                <p className="text-choco-600 font-dm text-sm md:text-base leading-relaxed">
                  {faq.a}
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function FAQ() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });
  const [openIndex, setOpenIndex] = useState(0);
  const [activeCategory, setActiveCategory] = useState('All');

  const filtered = activeCategory === 'All' ? faqs : faqs.filter(f => f.category === activeCategory);

  return (
    <section id="faq" className="py-24 md:py-32" style={{ background: 'linear-gradient(180deg, #FFF5E8 0%, #FFFBF5 100%)' }}>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div ref={ref} className="text-center mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            className="inline-flex items-center gap-2 px-4 py-2 bg-gold-200/60 rounded-full text-gold-700 text-sm font-dm font-semibold mb-4"
          >
            <MessageCircle size={14} /> Frequently Asked Questions
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            className="font-playfair text-4xl md:text-5xl lg:text-6xl font-bold text-choco-800 mb-4"
          >
            Everything You
            <br />
            <span className="text-gradient-gold italic">Need to Know</span>
          </motion.h2>
          <div className="section-divider" />
        </div>

        {/* Category filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2 }}
          className="flex flex-wrap justify-center gap-2 mb-8"
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-sm font-dm font-semibold transition-all duration-200 ${
                activeCategory === cat
                  ? 'bg-choco-700 text-cream-100 shadow-lg shadow-choco-700/20'
                  : 'bg-cream-100 text-choco-600 hover:bg-cream-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* FAQ Items */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.3 }}
          className="space-y-3"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((faq, i) => (
              <FAQItem
                key={faq.q}
                faq={faq}
                index={i}
                isOpen={openIndex === i}
                onToggle={() => setOpenIndex(openIndex === i ? -1 : i)}
              />
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Still have questions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6 }}
          className="mt-12 text-center p-8 rounded-3xl"
          style={{
            background: 'linear-gradient(135deg, rgba(212,175,55,0.1), rgba(232,114,138,0.08))',
            border: '1px solid rgba(212,175,55,0.2)'
          }}
        >
          <div className="text-4xl mb-3">🎂</div>
          <h3 className="font-playfair text-2xl font-bold text-choco-800 mb-2">Still have questions?</h3>
          <p className="text-choco-500 font-dm mb-5">
            Our team is happy to help — reach out anytime
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.05 }}
              className="btn-primary"
            >
              Send us a message
            </motion.a>
            <motion.a
              href="tel:+15558247890"
              whileHover={{ scale: 1.05 }}
              className="btn-outline !border-choco-300 !text-choco-600 hover:!bg-cream-100"
            >
              Call us: (555) 824-7890
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
