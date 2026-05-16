import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as Icons from 'lucide-react';
import foodImg1 from '../assets/paneer_butter_masala_restaurant.jpg';
import foodImg2 from '../assets/indian_vegetarian_food_platter_bright.jpg';
import foodImg3 from '../assets/fresh_indian_thali_meal.jpg';

const StarIcon = Icons['Star'] || Icons['HelpCircle'];
const LeafIcon = Icons['Leaf'] || Icons['HelpCircle'];
const MessageCircleIcon = Icons['MessageCircle'] || Icons['HelpCircle'];
const UtensilsIcon = Icons['Utensils'] || Icons['HelpCircle'];
const ShieldCheckIcon = Icons['ShieldCheck'] || Icons['HelpCircle'];
const ChevronRightIcon = Icons['ChevronRight'] || Icons['HelpCircle'];

const SLIDES = [
  { id: 1, src: foodImg1, alt: 'Paneer Butter Masala' },
  { id: 2, src: foodImg2, alt: 'Vegetarian Platter' },
  { id: 3, src: foodImg3, alt: 'Fresh Thali Meal' },
];

const BADGES = [
  { icon: LeafIcon, label: '100% Pure Veg', color: 'text-green-600', bg: 'bg-green-50 border-green-100' },
  { icon: ShieldCheckIcon, label: 'Hygienic Kitchen', color: 'text-blue-600', bg: 'bg-blue-50 border-blue-100' },
  { icon: StarIcon, label: '4.8★ Rated', color: 'text-amber-500', bg: 'bg-amber-50 border-amber-100' },
];

export default function HeroBanner({ onWhatsAppOrder, onViewMenu }) {
  const [slide, setSlide] = useState(0);
  const [imgErrors, setImgErrors] = useState({});

  useEffect(() => {
    const t = setInterval(() => setSlide(p => (p + 1) % SLIDES.length), 4200);
    return () => clearInterval(t);
  }, []);

  const handleImgError = id => setImgErrors(p => ({ ...p, [id]: true }));

  const handleWhatsApp = () => {
    window.open('https://wa.me/919999999999?text=Hi%2C%20I%20would%20like%20to%20order%20food', '_blank');
    if (typeof onWhatsAppOrder === 'function') onWhatsAppOrder();
  };

  const handleViewMenu = () => {
    const el = document.querySelector('#menu');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    if (typeof onViewMenu === 'function') onViewMenu();
  };

  return (
    <section id="home" className="relative w-full bg-[#FFFBF5] overflow-hidden">
      {/* Soft background blobs */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full bg-orange-100 opacity-40 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-red-50 opacity-50 blur-[100px] pointer-events-none" />

      <div className="relative z-10 max-w-screen-xl mx-auto px-5 sm:px-8 lg:px-14 pt-12 pb-16 lg:pt-16 lg:pb-20 flex flex-col lg:flex-row items-center gap-12 lg:gap-16 min-h-[92vh]">

        {/* LEFT — Text */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.65, ease: 'easeOut' }}
          className="flex-1 flex flex-col items-start max-w-xl"
        >
          {/* Trust badges row */}
          <div className="flex flex-wrap gap-2 mb-7">
            {BADGES.map((b, i) => {
              const BIcon = b.icon;
              return (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 + i * 0.1, duration: 0.4 }}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border ${b.bg} ${b.color}`}
                >
                  <BIcon className="w-3.5 h-3.5" aria-hidden="true" />
                  {b.label}
                </motion.span>
              );
            })}
          </div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.6, ease: 'easeOut' }}
            className="text-[2.6rem] sm:text-5xl lg:text-[3.4rem] font-bold text-gray-900 leading-[1.12] tracking-tight mb-5"
          >
            Pure <span className="text-orange-500">Vegetarian</span>{' '}
            <br className="hidden sm:block" />
            Dining Experience
          </motion.h1>

          {/* Sub */}
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.38, duration: 0.55, ease: 'easeOut' }}
            className="text-gray-500 text-base sm:text-lg leading-relaxed mb-8 max-w-md"
          >
            Fresh ingredients, authentic flavors and a warm family atmosphere — your perfect highway dining stop.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.5, ease: 'easeOut' }}
            className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto mb-10"
          >
            <motion.button
              onClick={handleWhatsApp}
              whileHover={{ scale: 1.04, boxShadow: '0 8px 30px rgba(255,105,20,0.35)' }}
              whileTap={{ scale: 0.97 }}
              className="flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-gradient-to-r from-orange-500 to-red-500 text-white text-sm font-bold shadow-lg"
              aria-label="Order on WhatsApp"
            >
              <MessageCircleIcon className="w-4.5 h-4.5" />
              Order on WhatsApp
            </motion.button>

            <motion.button
              onClick={handleViewMenu}
              whileHover={{ scale: 1.04, backgroundColor: '#FFF0E6' }}
              whileTap={{ scale: 0.97 }}
              className="flex items-center justify-center gap-2 px-7 py-3.5 rounded-full border-2 border-orange-400 text-orange-600 text-sm font-bold bg-white transition-colors duration-200"
              aria-label="View Menu"
            >
              <UtensilsIcon className="w-4 h-4" />
              View Menu
              <ChevronRightIcon className="w-4 h-4" />
            </motion.button>
          </motion.div>

          {/* Social proof */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7, duration: 0.5 }}
            className="flex items-center gap-3"
          >
            <div className="flex -space-x-2">
              {['🧑', '👩', '👨', '🧕'].map((emoji, i) => (
                <span
                  key={i}
                  className="w-9 h-9 rounded-full border-2 border-white bg-orange-100 flex items-center justify-center text-sm shadow-sm"
                  aria-hidden="true"
                >
                  {emoji}
                </span>
              ))}
            </div>
            <div>
              <p className="text-sm font-bold text-gray-800">5,000+ Happy Families</p>
              <p className="text-xs text-gray-400">Trusted by travellers on the highway</p>
            </div>
          </motion.div>
        </motion.div>

        {/* RIGHT — Image carousel */}
        <motion.div
          initial={{ opacity: 0, x: 40, scale: 0.97 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ duration: 0.7, ease: 'easeOut', delay: 0.2 }}
          className="flex-1 w-full max-w-[520px] relative"
        >
          {/* Main image card */}
          <div className="relative rounded-[2rem] overflow-hidden shadow-2xl w-full aspect-[4/5] sm:aspect-[3/4] lg:aspect-[4/5] bg-orange-100">
            <AnimatePresence mode="wait">
              <motion.div
                key={SLIDES[slide].id}
                initial={{ opacity: 0, scale: 1.05 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.65, ease: 'easeInOut' }}
                className="absolute inset-0"
              >
                {!imgErrors[SLIDES[slide].id] ? (
                  <img
                    src={SLIDES[slide].src}
                    alt={SLIDES[slide].alt}
                    className="w-full h-full object-cover"
                    onError={() => handleImgError(SLIDES[slide].id)}
                    loading="lazy"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-orange-50">
                    <UtensilsIcon className="w-20 h-20 text-orange-300" />
                  </div>
                )}
                {/* gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent" />
              </motion.div>
            </AnimatePresence>

            {/* Slide dots */}
            <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2 z-10">
              {SLIDES.map((s, i) => (
                <button
                  key={s.id}
                  onClick={() => setSlide(i)}
                  aria-label={`Slide ${i + 1}`}
                  className={`h-2 rounded-full transition-all duration-300 ${i === slide ? 'w-6 bg-white' : 'w-2 bg-white/50'}`}
                />
              ))}
            </div>

            {/* Label chip */}
            <div className="absolute top-4 left-4 z-10">
              <AnimatePresence mode="wait">
                <motion.span
                  key={SLIDES[slide].id}
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  transition={{ duration: 0.3 }}
                  className="inline-block px-3 py-1.5 rounded-full bg-white/80 backdrop-blur-sm text-xs font-semibold text-gray-700 shadow"
                >
                  {SLIDES[slide].alt}
                </motion.span>
              </AnimatePresence>
            </div>
          </div>

          {/* Floating card — Pure Veg */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.85, duration: 0.5, ease: 'backOut' }}
            className="absolute -left-5 bottom-16 bg-white rounded-2xl px-4 py-3 shadow-xl border border-green-100 flex items-center gap-3 z-20"
          >
            <div className="w-10 h-10 rounded-xl bg-green-50 flex items-center justify-center flex-shrink-0">
              <LeafIcon className="w-5 h-5 text-green-600" />
            </div>
            <div>
              <p className="text-[11px] text-gray-400 font-medium leading-none mb-0.5">Certified</p>
              <p className="text-sm font-bold text-gray-800 leading-none">Pure Vegetarian</p>
            </div>
          </motion.div>

          {/* Floating card — Rating */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.95, duration: 0.5, ease: 'backOut' }}
            className="absolute -right-4 top-16 bg-white rounded-2xl px-4 py-3 shadow-xl border border-amber-100 flex items-center gap-3 z-20"
          >
            <div className="w-10 h-10 rounded-xl bg-amber-50 flex items-center justify-center flex-shrink-0">
              <StarIcon className="w-5 h-5 text-amber-500 fill-amber-400" />
            </div>
            <div>
              <p className="text-[11px] text-gray-400 font-medium leading-none mb-0.5">Rating</p>
              <p className="text-sm font-bold text-gray-800 leading-none">4.8 / 5.0 ⭐</p>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Bottom divider */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-orange-200 to-transparent" />
    </section>
  );
}
