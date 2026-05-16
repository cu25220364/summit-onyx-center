import { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as Icons from 'lucide-react';

const DEFAULT_REVIEWS = [
  {
    id: 1,
    name: 'Rajesh Sharma',
    location: 'Jaipur, Rajasthan',
    rating: 5,
    review: 'Absolutely divine vegetarian thali! The paneer butter masala was rich, creamy, and full of authentic flavors. A true gem on the highway — our family stops here every single trip.',
    avatar: 'https://placehold.co/80x80/FEE8D6/FF6914?text=RS',
    initial: 'RS',
  },
  {
    id: 2,
    name: 'Priya Mehta',
    location: 'Ahmedabad, Gujarat',
    rating: 5,
    review: 'Spotlessly clean, wonderfully warm ambiance, and the masala dosa was crisp to perfection. I appreciate how family-friendly and hygienic everything is. Will always recommend Red Chilli!',
    avatar: 'https://placehold.co/80x80/FEE8D6/FF6914?text=PM',
    initial: 'PM',
  },
  {
    id: 3,
    name: 'Ankit Verma',
    location: 'Udaipur, Rajasthan',
    rating: 5,
    review: 'The veg biryani here is nothing short of extraordinary — aromatic, perfectly spiced, generous portions. Highway dining has never felt this premium. My go-to stop every time!',
    avatar: 'https://placehold.co/80x80/FEE8D6/FF6914?text=AV',
    initial: 'AV',
  },
  {
    id: 4,
    name: 'Sunita Agarwal',
    location: 'Jodhpur, Rajasthan',
    rating: 4,
    review: 'Chilli potato snacks paired with fresh lime soda — a match made in heaven! The staff is courteous, the kitchen is clearly hygienic. A wonderful pure-veg oasis on the road.',
    avatar: 'https://placehold.co/80x80/FEE8D6/FF6914?text=SA',
    initial: 'SA',
  },
  {
    id: 5,
    name: 'Deepak Joshi',
    location: 'Kota, Rajasthan',
    rating: 5,
    review: 'Travelling with elderly parents, we needed clean, sattvic food — Red Chilli delivered beyond expectations. The dal-rice combo was soul-warming. Highly recommend for families!',
    avatar: 'https://placehold.co/80x80/FEE8D6/FF6914?text=DJ',
    initial: 'DJ',
  },
];

function StarRating({ rating, max = 5 }) {
  const StarIcon = Icons['Star'] || Icons['HelpCircle'];
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: max }).map((_, i) => {
        const filled = i < Math.floor(rating);
        const partial = !filled && i < rating;
        return (
          <span key={i} className="relative inline-block">
            <StarIcon
              size={16}
              className="text-amber-200"
              strokeWidth={1.5}
            />
            {(filled || partial) && (
              <StarIcon
                size={16}
                className="absolute inset-0 text-amber-400"
                fill="#FBBF24"
                strokeWidth={0}
                style={partial ? { clipPath: `inset(0 ${(1 - (rating % 1)) * 100}% 0 0)` } : {}}
              />
            )}
          </span>
        );
      })}
      <span className="ml-1.5 text-xs font-semibold text-amber-500 font-inter">{rating.toFixed(1)}</span>
    </div>
  );
}

const SLIDE_VARIANTS = {
  enter: (dir) => ({
    x: dir > 0 ? 120 : -120,
    opacity: 0,
    scale: 0.92,
  }),
  center: {
    x: 0,
    opacity: 1,
    scale: 1,
    transition: { duration: 0.55, ease: 'easeOut' },
  },
  exit: (dir) => ({
    x: dir > 0 ? -120 : 120,
    opacity: 0,
    scale: 0.92,
    transition: { duration: 0.4, ease: 'easeIn' },
  }),
};

export default function ReviewsCarousel({ reviews }) {
  const data = (reviews && reviews.length > 0) ? reviews : DEFAULT_REVIEWS;
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);
  const [paused, setPaused] = useState(false);
  const dragStartX = useRef(null);

  const ChevronLeftIcon = Icons['ChevronLeft'] || Icons['HelpCircle'];
  const ChevronRightIcon = Icons['ChevronRight'] || Icons['HelpCircle'];
  const QuoteIcon = Icons['Quote'] || Icons['HelpCircle'];

  const goTo = useCallback((index, dir) => {
    setDirection(dir);
    setCurrent(index);
  }, []);

  const next = useCallback(() => {
    goTo((current + 1) % data.length, 1);
  }, [current, data.length, goTo]);

  const prev = useCallback(() => {
    goTo((current - 1 + data.length) % data.length, -1);
  }, [current, data.length, goTo]);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(next, 6000);
    return () => clearInterval(timer);
  }, [next, paused]);

  const review = data?.[current];

  const handleDragStart = (e) => {
    dragStartX.current = e.type === 'touchstart'
      ? e.touches?.[0]?.clientX
      : e.clientX;
  };

  const handleDragEnd = (e) => {
    const endX = e.type === 'touchend'
      ? e.changedTouches?.[0]?.clientX
      : e.clientX;
    const delta = (dragStartX.current ?? 0) - endX;
    if (Math.abs(delta) > 40) {
      delta > 0 ? next() : prev();
    }
    dragStartX.current = null;
  };

  return (
    <section
      id="reviews"
      className="relative w-full overflow-hidden py-20 md:py-28 px-4"
    >
      <div
        className="absolute inset-0 -z-10"
        aria-hidden="true"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-[#FFF7EB] via-[#FEF3E2] to-[#FEE8D6]" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[500px] rounded-full bg-[#FF6914]/6 blur-3xl" />
        <div className="absolute bottom-0 right-0 w-64 h-64 rounded-full bg-[#FF6914]/8 blur-2xl" />
        <svg className="absolute inset-0 w-full h-full opacity-[0.04]" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="dots" x="0" y="0" width="24" height="24" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="1.5" fill="#FF6914" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#dots)" />
        </svg>
      </div>

      <div className="max-w-screen-xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="text-center mb-14"
        >
          <span className="inline-block text-xs font-semibold tracking-[0.22em] uppercase text-[#FF6914] mb-3 font-inter">
            Guest Experiences
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-[#1A0A00] leading-tight font-inter tracking-tight">
            What Our Guests Say
          </h2>
          <p className="mt-3 text-base text-[#7A5C44] font-inter max-w-md mx-auto">
            Real stories from families and travelers who made Red Chilli their favorite highway stop.
          </p>
        </motion.div>

        <div className="relative flex items-center justify-center gap-4">
          <button
            onClick={() => { setPaused(true); prev(); }}
            aria-label="Previous review"
            className="hidden md:flex items-center justify-center w-12 h-12 rounded-full bg-white/80 border border-[#FF6914]/20 shadow-md text-[#FF6914] hover:bg-[#FF6914] hover:text-white transition-all duration-200 flex-shrink-0"
          >
            <ChevronLeftIcon size={22} />
          </button>

          <div
            className="relative w-full max-w-2xl min-h-[320px] md:min-h-[280px] cursor-grab active:cursor-grabbing select-none"
            onMouseDown={handleDragStart}
            onMouseUp={handleDragEnd}
            onTouchStart={handleDragStart}
            onTouchEnd={handleDragEnd}
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            aria-label="Customer reviews carousel"
          >
            <AnimatePresence custom={direction} mode="wait">
              <motion.div
                key={current}
                custom={direction}
                variants={SLIDE_VARIANTS}
                initial="enter"
                animate="center"
                exit="exit"
                className="absolute inset-0"
              >
                <div
                  className="relative h-full rounded-[28px] p-8 md:p-10"
                  style={{
                    background: 'rgba(255,255,255,0.72)',
                    backdropFilter: 'blur(20px)',
                    WebkitBackdropFilter: 'blur(20px)',
                    border: '1.5px solid rgba(255,105,20,0.13)',
                    boxShadow: '0 8px 40px rgba(230,120,90,0.13), 0 1.5px 0 rgba(255,255,255,0.8) inset',
                  }}
                >
                  <div className="absolute top-7 right-8 opacity-10">
                    <QuoteIcon size={64} className="text-[#FF6914]" fill="#FF6914" strokeWidth={0} />
                  </div>

                  <div className="flex items-center gap-4 mb-5">
                    <div className="relative flex-shrink-0">
                      <img
                        src={review?.avatar}
                        alt={review?.name ?? 'Reviewer'}
                        className="w-14 h-14 rounded-full object-cover border-2 border-[#FF6914]/30 shadow-md"
                        onError={(e) => {
                          e.currentTarget.src = `https://placehold.co/80x80/FEE8D6/FF6914?text=${review?.initial ?? 'R'}`;
                        }}
                      />
                      <span className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-[#FF6914] flex items-center justify-center" aria-hidden="true">
                        <span className="w-2.5 h-2.5 rounded-full bg-white" />
                      </span>
                    </div>
                    <div>
                      <p className="text-base font-bold text-[#1A0A00] font-inter leading-tight">
                        {review?.name}
                      </p>
                      <p className="text-xs text-[#A07050] font-inter mt-0.5">
                        {review?.location}
                      </p>
                      <div className="mt-1.5">
                        <StarRating rating={review?.rating ?? 5} />
                      </div>
                    </div>
                  </div>

                  <blockquote className="text-[#3D1F0A] text-base md:text-lg font-inter leading-relaxed italic relative z-10">
                    &ldquo;{review?.review}&rdquo;
                  </blockquote>

                  <div className="mt-5 flex items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-green-50 border border-green-200 text-green-700 text-xs font-semibold font-inter">
                      <span className="w-1.5 h-1.5 rounded-full bg-green-500 inline-block" />
                      Pure Vegetarian
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFF0E6] border border-[#FF6914]/20 text-[#FF6914] text-xs font-semibold font-inter">
                      Verified Guest
                    </span>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <button
            onClick={() => { setPaused(true); next(); }}
            aria-label="Next review"
            className="hidden md:flex items-center justify-center w-12 h-12 rounded-full bg-white/80 border border-[#FF6914]/20 shadow-md text-[#FF6914] hover:bg-[#FF6914] hover:text-white transition-all duration-200 flex-shrink-0"
          >
            <ChevronRightIcon size={22} />
          </button>
        </div>

        <div className="flex md:hidden items-center justify-center gap-4 mt-6">
          <button
            onClick={() => { setPaused(true); prev(); }}
            aria-label="Previous review"
            className="flex items-center justify-center w-10 h-10 rounded-full bg-white/80 border border-[#FF6914]/20 shadow-md text-[#FF6914]"
          >
            <ChevronLeftIcon size={18} />
          </button>
          <button
            onClick={() => { setPaused(true); next(); }}
            aria-label="Next review"
            className="flex items-center justify-center w-10 h-10 rounded-full bg-white/80 border border-[#FF6914]/20 shadow-md text-[#FF6914]"
          >
            <ChevronRightIcon size={18} />
          </button>
        </div>

        <div className="flex items-center justify-center gap-2.5 mt-8" role="tablist" aria-label="Review navigation dots">
          {data.map((_, i) => (
            <button
              key={i}
              role="tab"
              aria-selected={i === current}
              aria-label={`Go to review ${i + 1}`}
              onClick={() => goTo(i, i > current ? 1 : -1)}
              className="transition-all duration-300 rounded-full"
              style={{
                width: i === current ? 28 : 8,
                height: 8,
                background: i === current ? '#FF6914' : 'rgba(255,105,20,0.22)',
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
