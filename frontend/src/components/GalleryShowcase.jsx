import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as Icons from 'lucide-react';
import chilliPotatoImg from '../assets/chilli_potato_snack.jpg';
import noodlesImg from '../assets/chinese_hakka_noodles_vegetables.jpg';
import drinksImg from '../assets/fresh_lime_soda_cold_coffee_drinks.jpg';
import familyRestaurantImg from '../assets/indian_family_restaurant_highway.jpg';
import foodSpreadImg from '../assets/indian_restaurant_food_spread.jpg';
import interiorImg from '../assets/indian_vegetarian_restaurant_interior_warm_lighting.jpg';
import dosaImg from '../assets/masala_dosa_south_indian_food.jpg';
import paneerImg from '../assets/paneer_butter_masala_indian_food.jpg';
import biryaniImg from '../assets/veg_biryani_rice_dish.jpg';
import thaliImg from '../assets/vegetarian_thali_platter.jpg';

const XIcon = Icons['X'] || Icons['HelpCircle'];
const ZoomInIcon = Icons['ZoomIn'] || Icons['HelpCircle'];
const ChevronLeftIcon = Icons['ChevronLeft'] || Icons['HelpCircle'];
const ChevronRightIcon = Icons['ChevronRight'] || Icons['HelpCircle'];

const GALLERY_ITEMS = [
  { id: 1, src: paneerImg, alt: 'Paneer Butter Masala', category: 'Main Course', caption: 'Rich & Creamy Paneer Butter Masala', span: 'tall' },
  { id: 2, src: thaliImg, alt: 'Vegetarian Thali Platter', category: 'Thali', caption: 'Grand Veg Thali — A Complete Feast', span: 'wide' },
  { id: 3, src: dosaImg, alt: 'Masala Dosa', category: 'South Indian', caption: 'Crispy Golden Masala Dosa', span: 'normal' },
  { id: 4, src: biryaniImg, alt: 'Veg Biryani', category: 'Rice', caption: 'Fragrant Veg Dum Biryani', span: 'normal' },
  { id: 5, src: chilliPotatoImg, alt: 'Chilli Potato Snack', category: 'Starters', caption: 'Spicy Crispy Chilli Potato', span: 'tall' },
  { id: 6, src: noodlesImg, alt: 'Hakka Noodles', category: 'Chinese', caption: 'Wok-Tossed Hakka Noodles', span: 'normal' },
  { id: 7, src: drinksImg, alt: 'Fresh Lime Soda & Cold Coffee', category: 'Beverages', caption: 'Refreshing Fresh Lime & Cold Coffee', span: 'wide' },
  { id: 8, src: interiorImg, alt: 'Restaurant Interior', category: 'Ambience', caption: 'Warm, Welcoming Family Dining', span: 'normal' },
  { id: 9, src: foodSpreadImg, alt: 'Food Spread', category: 'Spread', caption: 'An Abundance of Vegetarian Delights', span: 'normal' },
  { id: 10, src: familyRestaurantImg, alt: 'Family Restaurant', category: 'Exterior', caption: 'Your Highway Home — Red Chilli', span: 'normal' },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 32, scale: 0.96 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.55,
      ease: 'easeOut',
    },
  },
};

const modalVariants = {
  hidden: { opacity: 0, scale: 0.88 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.3, ease: 'easeOut' },
  },
  exit: {
    opacity: 0,
    scale: 0.88,
    transition: { duration: 0.22, ease: 'easeIn' },
  },
};

function GalleryCard({ item, index, onOpen }) {
  const [hovered, setHovered] = useState(false);

  const spanClass =
    item?.span === 'tall'
      ? 'row-span-2'
      : item?.span === 'wide'
      ? 'col-span-2'
      : '';

  return (
    <motion.div
      variants={cardVariants}
      className={`relative overflow-hidden rounded-3xl cursor-pointer group ${spanClass} shadow-[0_4px_32px_rgba(230,120,90,0.13)]`}
      style={{ minHeight: item?.span === 'tall' ? '420px' : '200px' }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      onClick={() => onOpen(index)}
      whileTap={{ scale: 0.97 }}
    >
      <motion.img
        src={item?.src}
        alt={item?.alt}
        onError={(e) => { e.currentTarget.src = 'https://placehold.co/600x400/FEE8D6/FF6914?text=Red+Chilli'; }}
        className="w-full h-full object-cover"
        animate={{ scale: hovered ? 1.07 : 1 }}
        transition={{ duration: 0.45, ease: 'easeOut' }}
        style={{ minHeight: '200px' }}
      />
      <motion.div
        className="absolute inset-0 flex flex-col justify-end p-5"
        initial={{ opacity: 0 }}
        animate={{ opacity: hovered ? 1 : 0 }}
        transition={{ duration: 0.28 }}
        style={{
          background:
            'linear-gradient(to top, rgba(30,12,0,0.72) 0%, rgba(255,109,66,0.18) 60%, transparent 100%)',
        }}
      >
        <span className="inline-block text-xs font-semibold tracking-widest uppercase text-orange-300 mb-1 px-2 py-0.5 rounded-full bg-white/10 backdrop-blur-sm w-fit">
          {item?.category}
        </span>
        <p className="text-white font-semibold text-sm md:text-base leading-snug drop-shadow">
          {item?.caption}
        </p>
        <div className="mt-2 flex items-center gap-1.5 text-white/80 text-xs font-medium">
          <ZoomInIcon size={13} />
          <span>View</span>
        </div>
      </motion.div>
    </motion.div>
  );
}

function GalleryModal({ images, activeIndex, onClose, onPrev, onNext }) {
  const item = images?.[activeIndex];

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-10"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-black/60 backdrop-blur-md" />
      <motion.div
        variants={modalVariants}
        initial="hidden"
        animate="visible"
        exit="exit"
        className="relative z-10 bg-white/10 backdrop-blur-2xl border border-white/20 rounded-3xl overflow-hidden shadow-2xl max-w-3xl w-full"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 bg-white/20 hover:bg-white/40 backdrop-blur-sm rounded-full p-2 transition-colors"
          aria-label="Close modal"
        >
          <XIcon size={18} className="text-white" />
        </button>
        <div className="relative">
          <img
            src={item?.src}
            alt={item?.alt}
            onError={(e) => { e.currentTarget.src = 'https://placehold.co/800x500/FEE8D6/FF6914?text=Red+Chilli'; }}
            className="w-full object-cover max-h-[70vh] rounded-t-3xl"
          />
          <button
            onClick={onPrev}
            className="absolute left-3 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/40 backdrop-blur-sm rounded-full p-2.5 transition-colors"
            aria-label="Previous image"
          >
            <ChevronLeftIcon size={20} className="text-white" />
          </button>
          <button
            onClick={onNext}
            className="absolute right-3 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/40 backdrop-blur-sm rounded-full p-2.5 transition-colors"
            aria-label="Next image"
          >
            <ChevronRightIcon size={20} className="text-white" />
          </button>
        </div>
        <div className="px-6 py-4">
          <span className="text-xs font-semibold uppercase tracking-widest text-orange-400">
            {item?.category}
          </span>
          <p className="text-white font-semibold text-lg mt-0.5">{item?.caption}</p>
          <p className="text-white/50 text-xs mt-1">
            {activeIndex + 1} / {images?.length}
          </p>
        </div>
      </motion.div>
    </motion.div>
  );
}

function GalleryShowcase({ images }) {
  const galleryData = images?.length ? images : GALLERY_ITEMS;
  const [modalIndex, setModalIndex] = useState(null);

  const openModal = useCallback((index) => setModalIndex(index), []);
  const closeModal = useCallback(() => setModalIndex(null), []);
  const prevImage = useCallback(() =>
    setModalIndex((i) => (i <= 0 ? galleryData.length - 1 : i - 1)),
    [galleryData.length]
  );
  const nextImage = useCallback(() =>
    setModalIndex((i) => (i >= galleryData.length - 1 ? 0 : i + 1)),
    [galleryData.length]
  );

  return (
    <section
      id="gallery"
      className="relative py-20 md:py-28 overflow-hidden"
      style={{
        background:
          'linear-gradient(160deg, #FFF7EB 0%, #FEE8D6 40%, #FFF3E6 80%, #FFFAF4 100%)',
      }}
    >
      <div
        className="absolute inset-0 pointer-events-none opacity-30"
        style={{
          backgroundImage:
            'radial-gradient(circle at 80% 10%, #FF6914 0%, transparent 40%), radial-gradient(circle at 10% 90%, #FFB347 0%, transparent 45%)',
        }}
      />
      <div className="relative z-10 max-w-screen-xl mx-auto px-4 md:px-10 lg:px-16">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="text-center mb-14"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-orange-500 mb-3">
            Pure Vegetarian · Hygienic · Family Dining
          </p>
          <h2 className="text-3xl md:text-5xl font-bold text-stone-800 leading-tight mb-4">
            A Visual Feast
          </h2>
          <div className="flex justify-center mb-5">
            <span className="block h-1 w-16 rounded-full bg-gradient-to-r from-[#FF6914] to-[#FF5A24]" />
          </div>
          <p className="text-stone-500 text-base md:text-lg max-w-xl mx-auto leading-relaxed">
            From sizzling starters to indulgent main courses — explore the colours,
            aromas, and warmth of Red Chilli.
          </p>
        </motion.div>

        <div className="hidden md:block">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
            className="grid grid-cols-4 auto-rows-[200px] gap-4"
          >
            {galleryData?.map((item, idx) => (
              <GalleryCard key={item?.id ?? idx} item={item} index={idx} onOpen={openModal} />
            ))}
          </motion.div>
        </div>

        <div className="md:hidden -mx-4">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex gap-4 overflow-x-auto px-4 pb-4 snap-x snap-mandatory scrollbar-hide"
            style={{ WebkitOverflowScrolling: 'touch' }}
          >
            {galleryData?.map((item, idx) => (
              <motion.div
                key={item?.id ?? idx}
                className="flex-shrink-0 w-64 h-72 relative overflow-hidden rounded-3xl cursor-pointer shadow-[0_4px_32px_rgba(230,120,90,0.14)] snap-start"
                whileTap={{ scale: 0.96 }}
                onClick={() => openModal(idx)}
              >
                <img
                  src={item?.src}
                  alt={item?.alt}
                  onError={(e) => { e.currentTarget.src = 'https://placehold.co/400x500/FEE8D6/FF6914?text=Red+Chilli'; }}
                  className="w-full h-full object-cover"
                />
                <div
                  className="absolute inset-0 flex flex-col justify-end p-4"
                  style={{
                    background:
                      'linear-gradient(to top, rgba(30,12,0,0.65) 0%, transparent 60%)',
                  }}
                >
                  <span className="text-[10px] font-semibold uppercase tracking-widest text-orange-300 mb-1">
                    {item?.category}
                  </span>
                  <p className="text-white text-sm font-semibold leading-snug">
                    {item?.caption}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      <AnimatePresence>
        {modalIndex !== null && (
          <GalleryModal
            images={galleryData}
            activeIndex={modalIndex}
            onClose={closeModal}
            onPrev={prevImage}
            onNext={nextImage}
          />
        )}
      </AnimatePresence>
    </section>
  );
}

export default GalleryShowcase;
