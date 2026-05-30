import { useState, useRef } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { Check, ChevronRight, ShoppingBag, RotateCcw } from 'lucide-react';

const steps = [
  {
    id: 'size',
    label: 'Size',
    icon: '⊕',
    options: [
      { id: '4inch', label: '4"', desc: 'Serves 4–6', price: 45, visual: { h: 40, w: 80 } },
      { id: '6inch', label: '6"', desc: 'Serves 8–12', price: 75, visual: { h: 55, w: 110 } },
      { id: '8inch', label: '8"', desc: 'Serves 16–20', price: 115, visual: { h: 70, w: 145 } },
      { id: '10inch', label: '10"', desc: 'Serves 25–30', price: 165, visual: { h: 90, w: 185 } },
    ],
  },
  {
    id: 'layers',
    label: 'Layers',
    icon: '⋮',
    options: [
      { id: '1layer', label: 'Single', desc: '1 layer', price: 0 },
      { id: '2layer', label: 'Double', desc: '2 layers', price: 20 },
      { id: '3layer', label: 'Triple', desc: '3 layers', price: 40 },
      { id: 'tiered', label: 'Tiered', desc: '2-tier', price: 80 },
    ],
  },
  {
    id: 'flavor',
    label: 'Flavor',
    icon: '✦',
    options: [
      { id: 'vanilla', label: 'Vanilla Bean', desc: 'Classic & elegant', price: 0, color: '#F5E6D3' },
      { id: 'choco', label: 'Dark Chocolate', desc: 'Rich & indulgent', price: 0, color: '#5C3D1E' },
      { id: 'redvelvet', label: 'Red Velvet', desc: 'Southern classic', price: 5, color: '#9B2335' },
      { id: 'lemon', label: 'Lemon Zest', desc: 'Bright & tangy', price: 5, color: '#F7DC6F' },
      { id: 'strawberry', label: 'Strawberry', desc: 'Fresh & fruity', price: 5, color: '#E8728A' },
      { id: 'caramel', label: 'Salted Caramel', desc: 'Sweet & savory', price: 10, color: '#D4AF37' },
    ],
  },
  {
    id: 'frosting',
    label: 'Frosting',
    icon: '∿',
    options: [
      { id: 'buttercream', label: 'Buttercream', desc: 'Light & smooth', price: 0, color: '#FFF5E8' },
      { id: 'creamcheese', label: 'Cream Cheese', desc: 'Tangy & rich', price: 0, color: '#FFF0DC' },
      { id: 'ganache', label: 'Ganache', desc: 'Glossy & intense', price: 10, color: '#3D2005' },
      { id: 'fondant', label: 'Fondant', desc: 'Smooth finish', price: 15, color: '#F5E6D3' },
      { id: 'whipped', label: 'Whipped Cream', desc: 'Light & airy', price: 0, color: '#FFFFFF' },
    ],
  },
  {
    id: 'decoration',
    label: 'Decoration',
    icon: '❋',
    options: [
      { id: 'simple', label: 'Simple', desc: 'Clean & minimal', price: 0 },
      { id: 'floral', label: 'Floral', desc: 'Fresh flowers', price: 25 },
      { id: 'geometric', label: 'Geometric', desc: 'Modern patterns', price: 20 },
      { id: 'rustic', label: 'Rustic', desc: 'Natural texture', price: 15 },
      { id: 'glamour', label: 'Glamour', desc: 'Gold leaf & sparkle', price: 40 },
      { id: 'custom', label: 'Custom Art', desc: 'Hand-painted', price: 60 },
    ],
  },
];

const flavorColors = {
  vanilla: { base: '#F5E6D3', frosting: '#FFF5E8', accent: '#E8D5C0' },
  choco: { base: '#5C3D1E', frosting: '#8B6347', accent: '#3D2005' },
  redvelvet: { base: '#9B2335', frosting: '#C8A080', accent: '#7B1525' },
  lemon: { base: '#F0D060', frosting: '#FFFADC', accent: '#D4B040' },
  strawberry: { base: '#E87080', frosting: '#FFC0C8', accent: '#C05060' },
  caramel: { base: '#C89040', frosting: '#E8C880', accent: '#A07020' },
};

const decorPatterns = {
  simple: null,
  floral: '🌸',
  geometric: '◇',
  rustic: '≋',
  glamour: '✦',
  custom: '🎨',
};

function CakePreview({ selections }) {
  const flavor = selections.flavor || 'vanilla';
  const colors = flavorColors[flavor] || flavorColors.vanilla;
  const sizeOpt = steps[0].options.find(o => o.id === selections.size) || steps[0].options[1];
  const layersOpt = steps[1].options.find(o => o.id === selections.layers) || steps[1].options[0];
  const numLayers = layersOpt?.id === 'tiered' ? 2 : parseInt(layersOpt?.id) || 1;
  const decor = decorPatterns[selections.decoration] || null;

  const baseW = sizeOpt?.visual?.w || 110;
  const baseH = sizeOpt?.visual?.h || 55;

  return (
    <div className="relative flex flex-col items-center justify-end" style={{ height: 280 }}>
      {/* Plate/Shadow */}
      <div
        className="absolute bottom-6"
        style={{
          width: baseW + 40,
          height: 16,
          background: 'rgba(92,61,30,0.12)',
          borderRadius: '50%',
          filter: 'blur(8px)',
        }}
      />

      {/* Tiered second layer */}
      {(layersOpt?.id === 'tiered') && (
        <motion.div
          layout
          className="relative rounded-lg overflow-hidden"
          style={{
            width: Math.round(baseW * 0.65),
            height: Math.round(baseH * 0.7),
            background: colors.base,
            border: `3px solid ${colors.accent}`,
            marginBottom: -4,
            zIndex: 2,
          }}
        >
          <div
            className="absolute inset-x-0 top-0 h-1/3"
            style={{ background: colors.frosting, opacity: 0.9 }}
          />
          {decor && (
            <div className="absolute inset-0 flex items-center justify-center text-xl opacity-80">
              {decor}
            </div>
          )}
        </motion.div>
      )}

      {/* Main cake body */}
      <motion.div
        layout
        animate={{ scale: [0.96, 1], opacity: [0.8, 1] }}
        key={`${flavor}-${selections.size}-${selections.layers}`}
        transition={{ duration: 0.4, ease: 'easeOut' }}
        className="relative rounded-xl overflow-hidden"
        style={{
          width: baseW,
          height: baseH * (numLayers > 1 && layersOpt?.id !== 'tiered' ? 1.4 : 1),
          background: `linear-gradient(160deg, ${colors.base} 0%, ${colors.accent} 100%)`,
          border: `4px solid ${colors.accent}`,
          boxShadow: `0 8px 30px ${colors.accent}40`,
          zIndex: 1,
        }}
      >
        {/* Frosting top */}
        <div
          className="absolute inset-x-0 top-0"
          style={{
            height: '28%',
            background: colors.frosting,
            opacity: 0.95,
            borderRadius: '0 0 50% 50%',
          }}
        />
        {/* Layer lines */}
        {numLayers > 1 && layersOpt?.id !== 'tiered' && (
          <div
            className="absolute inset-x-0"
            style={{
              top: '48%',
              height: 3,
              background: colors.frosting,
              opacity: 0.7,
            }}
          />
        )}
        {numLayers > 2 && layersOpt?.id !== 'tiered' && (
          <div
            className="absolute inset-x-0"
            style={{
              top: '66%',
              height: 3,
              background: colors.frosting,
              opacity: 0.6,
            }}
          />
        )}
        {/* Decoration symbol */}
        {decor && (
          <div className="absolute inset-0 flex items-center justify-center text-2xl opacity-80 mt-2">
            {decor}
          </div>
        )}
      </motion.div>

      {/* Candles for birthday look */}
      {numLayers > 0 && (
        <div className="absolute flex gap-2" style={{ bottom: baseH * (numLayers > 1 && layersOpt?.id !== 'tiered' ? 1.4 : 1) + 12 + (layersOpt?.id === 'tiered' ? baseH * 0.7 - 4 : 0) }}>
          {[0, 1, 2].map((i) => (
            <div key={i} className="relative flex flex-col items-center">
              <motion.div
                animate={{ scale: [1, 1.2, 1], opacity: [0.8, 1, 0.8] }}
                transition={{ duration: 1.5, delay: i * 0.2, repeat: Infinity }}
                className="w-2 h-2 rounded-full bg-gold-300 mb-0.5"
                style={{ boxShadow: '0 0 6px #F0CF70, 0 0 12px #D4AF37' }}
              />
              <div className="w-1.5 rounded-sm" style={{ height: 14, background: i % 2 === 0 ? colors.accent : colors.frosting }} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default function CustomBuilder() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });
  const [currentStep, setCurrentStep] = useState(0);
  const [selections, setSelections] = useState({
    size: '6inch',
    layers: '1layer',
    flavor: 'vanilla',
    frosting: 'buttercream',
    decoration: 'simple',
  });
  const [message, setMessage] = useState('');

  const totalPrice = steps.reduce((sum, step) => {
    const opt = step.options.find(o => o.id === selections[step.id]);
    return sum + (opt?.price || 0);
  }, 0);

  const handleSelect = (stepId, optId) => {
    setSelections(prev => ({ ...prev, [stepId]: optId }));
  };

  const reset = () => {
    setSelections({ size: '6inch', layers: '1layer', flavor: 'vanilla', frosting: 'buttercream', decoration: 'simple' });
    setMessage('');
    setCurrentStep(0);
  };

  const step = steps[currentStep];

  return (
    <section id="builder" className="py-24 md:py-32 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-cream-100 via-blush-50 to-cream-200" />
      <div className="absolute inset-0 bakery-pattern opacity-50" />
      <div
        className="absolute top-0 right-0 w-96 h-96 rounded-full opacity-20"
        style={{ background: 'radial-gradient(circle, #D4AF37 0%, transparent 70%)', filter: 'blur(60px)' }}
      />
      <div
        className="absolute bottom-0 left-0 w-80 h-80 rounded-full opacity-15"
        style={{ background: 'radial-gradient(circle, #E8728A 0%, transparent 70%)', filter: 'blur(60px)' }}
      />

      <div ref={ref} className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            className="inline-flex items-center gap-2 px-4 py-2 bg-gold-200/60 rounded-full text-gold-700 text-sm font-dm font-semibold mb-4"
          >
            <span>✦</span> Build Your Dream Cake <span>✦</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            className="font-playfair text-4xl md:text-5xl lg:text-6xl font-bold text-choco-800 mb-4"
          >
            Custom Cake
            <br />
            <span className="text-gradient-gold italic">Designer</span>
          </motion.h2>
          <div className="section-divider mb-4" />
          <motion.p
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.2 }}
            className="text-choco-500 font-dm text-lg"
          >
            Design your perfect cake step-by-step. See it come to life in real time.
          </motion.p>
        </div>

        {/* Builder */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.3 }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start"
        >
          {/* Left: Controls */}
          <div className="space-y-6">
            {/* Step tabs */}
            <div className="flex flex-wrap gap-2">
              {steps.map((s, i) => (
                <button
                  key={s.id}
                  onClick={() => setCurrentStep(i)}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-dm font-semibold transition-all duration-200 ${
                    currentStep === i
                      ? 'bg-choco-700 text-cream-100 shadow-lg shadow-choco-700/30'
                      : 'bg-cream-100 text-choco-600 hover:bg-cream-200'
                  }`}
                >
                  {selections[s.id] && i !== currentStep && (
                    <Check size={14} className="text-gold-400" />
                  )}
                  {s.label}
                </button>
              ))}
            </div>

            {/* Step Panel */}
            <div className="glass-card rounded-3xl p-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentStep}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  <h3 className="font-playfair text-xl font-bold text-choco-800 mb-4">
                    {step.icon} Choose {step.label}
                  </h3>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {step.options.map((opt) => {
                      const isSelected = selections[step.id] === opt.id;
                      return (
                        <motion.button
                          key={opt.id}
                          whileHover={{ scale: 1.03 }}
                          whileTap={{ scale: 0.97 }}
                          onClick={() => handleSelect(step.id, opt.id)}
                          className={`relative p-3.5 rounded-2xl text-left transition-all duration-200 border-2 ${
                            isSelected
                              ? 'border-gold-500 bg-gold-200/50 shadow-md shadow-gold-500/20'
                              : 'border-cream-200 bg-white/60 hover:border-gold-300'
                          }`}
                        >
                          {/* Color swatch for flavor/frosting */}
                          {opt.color && (
                            <div
                              className="w-6 h-6 rounded-full mb-2 border-2 border-white shadow-sm"
                              style={{ background: opt.color }}
                            />
                          )}
                          <div className="font-dm font-semibold text-choco-800 text-sm">{opt.label}</div>
                          <div className="text-xs text-choco-500 font-dm mt-0.5">{opt.desc}</div>
                          {opt.price > 0 && (
                            <div className="text-xs text-gold-600 font-bold mt-1">+${opt.price}</div>
                          )}
                          {isSelected && (
                            <div className="absolute top-2 right-2 w-5 h-5 rounded-full bg-gold-500 flex items-center justify-center">
                              <Check size={11} className="text-white" />
                            </div>
                          )}
                        </motion.button>
                      );
                    })}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Message input */}
            <div className="glass-card rounded-2xl p-5">
              <label className="block font-dm font-semibold text-choco-700 text-sm mb-2">
                💌 Custom Message (optional)
              </label>
              <input
                type="text"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="e.g. Happy Birthday, Sarah! 🎂"
                maxLength={50}
                className="w-full bg-white/70 border border-cream-200 rounded-xl px-4 py-2.5 text-choco-700 font-dm text-sm outline-none focus:border-gold-400 focus:ring-2 focus:ring-gold-200 transition-all"
              />
              <div className="text-right text-xs text-choco-400 mt-1">{message.length}/50</div>
            </div>

            {/* Navigation */}
            <div className="flex items-center justify-between">
              <button
                onClick={() => setCurrentStep(prev => Math.max(0, prev - 1))}
                disabled={currentStep === 0}
                className="px-5 py-2.5 rounded-full border-2 border-cream-300 text-choco-600 font-dm font-semibold text-sm disabled:opacity-40 hover:border-choco-400 transition-colors"
              >
                ← Back
              </button>
              <button onClick={reset} className="p-2.5 rounded-full bg-cream-100 text-choco-500 hover:bg-cream-200 transition-colors">
                <RotateCcw size={16} />
              </button>
              {currentStep < steps.length - 1 ? (
                <motion.button
                  onClick={() => setCurrentStep(prev => Math.min(steps.length - 1, prev + 1))}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-choco-700 text-cream-100 font-dm font-semibold text-sm"
                >
                  Next <ChevronRight size={16} />
                </motion.button>
              ) : (
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex items-center gap-2 btn-primary text-sm"
                >
                  <ShoppingBag size={16} /> Add to Order
                </motion.button>
              )}
            </div>
          </div>

          {/* Right: Preview */}
          <div className="sticky top-24">
            <div className="glass-card rounded-3xl p-8 text-center">
              <h3 className="font-playfair text-2xl font-bold text-choco-800 mb-2">
                Your Cake Preview
              </h3>
              <p className="text-choco-500 font-dm text-sm mb-8">
                Updates as you make selections
              </p>

              {/* Cake Visual */}
              <CakePreview selections={selections} />

              {/* Selection summary */}
              <div className="mt-8 space-y-2.5">
                {steps.map((s) => {
                  const opt = s.options.find(o => o.id === selections[s.id]);
                  return (
                    <div key={s.id} className="flex items-center justify-between text-sm">
                      <span className="text-choco-500 font-dm">{s.label}</span>
                      <div className="flex items-center gap-2">
                        {opt?.color && (
                          <div className="w-3 h-3 rounded-full border border-choco-200" style={{ background: opt.color }} />
                        )}
                        <span className="font-dm font-semibold text-choco-700">{opt?.label || '—'}</span>
                        {opt?.price > 0 && (
                          <span className="text-gold-600 text-xs font-bold">+${opt.price}</span>
                        )}
                      </div>
                    </div>
                  );
                })}
                {message && (
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-choco-500 font-dm">Message</span>
                    <span className="font-dm text-choco-600 italic text-xs max-w-[160px] truncate">"{message}"</span>
                  </div>
                )}
              </div>

              {/* Price */}
              <div className="mt-6 pt-6 border-t border-cream-200">
                <div className="flex items-center justify-between mb-4">
                  <span className="font-dm font-semibold text-choco-600">Estimated Total</span>
                  <motion.span
                    key={totalPrice}
                    initial={{ scale: 1.15, color: '#D4AF37' }}
                    animate={{ scale: 1, color: '#3D2005' }}
                    className="font-playfair text-3xl font-bold"
                  >
                    ${totalPrice}
                  </motion.span>
                </div>
                <motion.a
                  href="#contact"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="btn-primary w-full block text-center"
                >
                  Order This Cake
                </motion.a>
                <p className="text-choco-400 text-xs font-dm mt-3">
                  Final price confirmed after consultation · 3–5 day lead time
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
