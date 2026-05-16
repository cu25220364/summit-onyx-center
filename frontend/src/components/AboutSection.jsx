import { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import * as Icons from 'lucide-react';
import restaurantInteriorImg from '../assets/indian_vegetarian_restaurant_interior_warm_lighting.jpg';
import familyRestaurantImg from '../assets/indian_family_restaurant_highway.jpg';

const LeafIcon = Icons['Leaf'] || Icons['HelpCircle'];
const FlameIcon = Icons['Flame'] || Icons['HelpCircle'];
const MapPinIcon = Icons['MapPin'] || Icons['HelpCircle'];
const BedDoubleIcon = Icons['BedDouble'] || Icons['HelpCircle'];
const CheckCircleIcon = Icons['CheckCircle2'] || Icons['HelpCircle'];

const BENEFITS = [
  {
    iconKey: 'Leaf',
    label: 'Pure Vegetarian',
    description: 'Every dish is 100% vegetarian, crafted with fresh, seasonal ingredients. No compromise, ever.',
    accent: '#22c55e',
    bgAccent: '#f0fdf4',
  },
  {
    iconKey: 'Flame',
    label: 'Hygienic Kitchen',
    description: 'Our kitchen follows strict cleanliness standards. Cooked fresh every day with care and precision.',
    accent: '#FF6914',
    bgAccent: '#fff7eb',
  },
  {
    iconKey: 'MapPin',
    label: 'Prime Highway Location',
    description: 'Conveniently situated on the main highway — easy access, ample parking, and a warm welcome.',
    accent: '#f59e0b',
    bgAccent: '#fffbeb',
  },
  {
    iconKey: 'BedDouble',
    label: 'Spacious Rooms Available',
    description: 'Rest and refresh in our clean, comfortable rooms. Ideal for families and travelers on long journeys.',
    accent: '#6366f1',
    bgAccent: '#eef2ff',
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.13,
    },
  },
};

const fadeUpVariants = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: 'easeOut',
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 28, scale: 0.97 },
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

export default function AboutSection({ aboutText }) {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-80px' });
  const [hoveredIndex, setHoveredIndex] = useState(null);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative w-full py-20 md:py-28 overflow-hidden bg-[#FFF7EB]"
    >
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
      >
        <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full opacity-20"
          style={{}}
        />
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-[#FFF7EB] via-[#FEE8D6]/60 to-[#FFF7EB]" />
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-[#FF6914]/8 rounded-full blur-3xl" />
        <div className="absolute top-10 right-0 w-64 h-64 bg-[#FEE8D6]/70 rounded-full blur-2xl" />
      </div>

      <div className="relative z-10 max-w-screen-xl mx-auto px-4 md:px-10 lg:px-12">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="flex flex-col gap-14"
        >
          <motion.div variants={fadeUpVariants} className="flex flex-col items-center text-center gap-4">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold tracking-widest uppercase bg-[#FF6914]/10 text-[#FF6914] border border-[#FF6914]/20">
              <LeafIcon size={13} />
              Our Story
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight tracking-tight max-w-2xl">
              Where Every Meal Feels
              <span className="block bg-gradient-to-r from-[#FF6914] to-[#FF5A24] bg-clip-text text-transparent">
                Like Home
              </span>
            </h2>
            <div className="w-16 h-1 rounded-full bg-gradient-to-r from-[#FF6914] to-[#FF5A24]" />
          </motion.div>

          <motion.div
            variants={fadeUpVariants}
            className="relative rounded-[28px] overflow-hidden shadow-[0_4px_32px_rgba(230,120,90,0.12)] border border-[#FEE8D6]"
          >
            <div className="absolute inset-0 backdrop-blur-sm bg-white/70 z-0" />
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-0">
              <div className="relative h-64 lg:h-auto min-h-[280px] overflow-hidden">
                <img
                  src={restaurantInteriorImg}
                  alt="Red Chilli Restaurant interior with warm lighting"
                  className="absolute inset-0 w-full h-full object-cover"
                  onError={(e) => {
                    e.currentTarget.src = 'https://placehold.co/600x400/FEE8D6/FF6914?text=Restaurant';
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-white/80 lg:block hidden" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                <div className="absolute bottom-4 left-4 flex items-center gap-2 bg-white/90 backdrop-blur-sm rounded-2xl px-4 py-2 shadow-sm">
                  <CheckCircleIcon size={16} className="text-[#22c55e]" />
                  <span className="text-xs font-semibold text-gray-800">Family Friendly</span>
                </div>
              </div>

              <div className="flex flex-col justify-center gap-5 p-8 md:p-10 lg:p-12">
                <p className="text-base md:text-lg text-gray-600 leading-relaxed font-normal">
                  {aboutText || 'Red Chilli Hotel & Restaurant is a beloved highway destination for families seeking pure vegetarian comfort food. From fragrant biryanis to crispy dosas, we serve every dish with the warmth of home and the precision of a professional kitchen.'}
                </p>
                <p className="text-sm md:text-base text-gray-500 leading-relaxed">
                  Nestled on a prime highway location, we have been serving travelers and local families with hygienic, delicious, and wholesome meals. Our spacious dining hall and comfortable guest rooms make us the perfect stop for a hearty meal or an overnight rest.
                </p>
                <div className="flex items-center gap-3 pt-2">
                  <img
                    src={familyRestaurantImg}
                    alt="Highway restaurant exterior"
                    className="w-14 h-14 rounded-2xl object-cover border-2 border-[#FEE8D6] shadow-sm"
                    onError={(e) => {
                      e.currentTarget.src = 'https://placehold.co/56x56/FEE8D6/FF6914?text=RC';
                    }}
                  />
                  <div>
                    <div className="text-sm font-bold text-gray-900">Red Chilli Hotel & Restaurant</div>
                    <div className="text-xs text-[#FF6914] font-medium">Pure Veg · Est. 2005</div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
          >
            {BENEFITS.map((benefit, index) => {
              const BenefitIcon = Icons[benefit.iconKey] || Icons['HelpCircle'];
              const isHovered = hoveredIndex === index;

              return (
                <motion.div
                  key={benefit.label}
                  variants={cardVariants}
                  onMouseEnter={() => setHoveredIndex(index)}
                  onMouseLeave={() => setHoveredIndex(null)}
                  className="relative group cursor-default"
                >
                  <motion.div
                    animate={{
                      y: isHovered ? -6 : 0,
                      boxShadow: isHovered
                        ? '0 16px 48px rgba(230,120,90,0.18)'
                        : '0 4px 24px rgba(230,120,90,0.08)',
                    }}
                    transition={{ duration: 0.28, ease: 'easeOut' }}
                    className="h-full flex flex-col gap-4 p-7 rounded-[24px] bg-white border border-[#FEE8D6]/80"
                  >
                    <motion.div
                      animate={{
                        scale: isHovered ? 1.08 : 1,
                        backgroundColor: isHovered ? benefit.accent + '22' : benefit.bgAccent,
                      }}
                      transition={{ duration: 0.25 }}
                      className="w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0"
                    >
                      <BenefitIcon
                        size={22}
                        style={{ color: benefit.accent }}
                      />
                    </motion.div>

                    <div className="flex flex-col gap-1.5">
                      <h3 className="text-base font-bold text-gray-900 leading-snug">
                        {benefit.label}
                      </h3>
                      <p className="text-sm text-gray-500 leading-relaxed">
                        {benefit.description}
                      </p>
                    </div>

                    <motion.div
                      animate={{ scaleX: isHovered ? 1 : 0 }}
                      transition={{ duration: 0.3, ease: 'easeOut' }}
                      className="h-0.5 rounded-full origin-left"
                      style={{ backgroundColor: benefit.accent }}
                    />
                  </motion.div>
                </motion.div>
              );
            })}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}