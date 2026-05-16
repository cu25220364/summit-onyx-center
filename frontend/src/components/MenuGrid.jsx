import { useState } from 'react';
import paneerImg from '../assets/paneer_butter_masala_indian_curry.jpg';
import biryaniImg from '../assets/veg_biryani_basmati_rice.jpg';
import dosaImg from '../assets/masala_dosa_south_indian.jpg';
import idliImg from '../assets/idli_sambhar_south_indian.jpg';
import pavBhajiImg from '../assets/pav_bhaji_mumbai_street_food.jpg';
import samosaImg from '../assets/samosa_indian_snack.jpg';
import noodlesImg from '../assets/hakka_noodles_chinese_vegetarian.jpg';
import manchurianImg from '../assets/veg_manchurian_chinese.jpg';
import coldCoffeeImg from '../assets/cold_coffee_indian_cafe.jpg';
import thaliImg from '../assets/veg_thali_indian_meal.jpg';

const categories = ['All', 'North Indian', 'South Indian', 'Chinese', 'Snacks', 'Beverages', 'Thalis'];

const menuItems = [
  {
    id: 1,
    name: 'Paneer Butter Masala',
    description: 'Soft cottage cheese in rich, velvety tomato-cashew gravy with aromatic spices.',
    price: 220,
    category: 'North Indian',
    image: paneerImg,
    tag: 'Best Seller',
    tagColor: 'bg-orange-500',
  },
  {
    id: 2,
    name: 'Veg Biryani',
    description: 'Fragrant basmati rice layered with seasonal vegetables and whole spices.',
    price: 180,
    category: 'North Indian',
    image: biryaniImg,
    tag: 'Chef\'s Pick',
    tagColor: 'bg-red-500',
  },
  {
    id: 3,
    name: 'Masala Dosa',
    description: 'Crispy golden crepe filled with spiced potato masala, served with chutneys.',
    price: 120,
    category: 'South Indian',
    image: dosaImg,
    tag: 'Popular',
    tagColor: 'bg-green-600',
  },
  {
    id: 4,
    name: 'Idli Sambhar',
    description: 'Steamed fluffy rice cakes served with piping hot lentil sambhar and chutney.',
    price: 90,
    category: 'South Indian',
    image: idliImg,
    tag: null,
    tagColor: '',
  },
  {
    id: 5,
    name: 'Pav Bhaji',
    description: 'Buttery spiced vegetable mash served with toasted pav — a Mumbai classic.',
    price: 110,
    category: 'Snacks',
    image: pavBhajiImg,
    tag: 'Must Try',
    tagColor: 'bg-yellow-500',
  },
  {
    id: 6,
    name: 'Samosa (2 pcs)',
    description: 'Crispy pastry filled with spiced potatoes and peas. Served with mint chutney.',
    price: 50,
    category: 'Snacks',
    image: samosaImg,
    tag: null,
    tagColor: '',
  },
  {
    id: 7,
    name: 'Hakka Noodles',
    description: 'Wok-tossed thin noodles with crunchy vegetables in a savory Indo-Chinese sauce.',
    price: 160,
    category: 'Chinese',
    image: noodlesImg,
    tag: 'Popular',
    tagColor: 'bg-green-600',
  },
  {
    id: 8,
    name: 'Veg Manchurian',
    description: 'Crispy veggie balls in a tangy, spicy Manchurian gravy with spring onions.',
    price: 170,
    category: 'Chinese',
    image: manchurianImg,
    tag: null,
    tagColor: '',
  },
  {
    id: 9,
    name: 'Cold Coffee',
    description: 'Rich chilled coffee blended with milk and cream — refreshingly indulgent.',
    price: 80,
    category: 'Beverages',
    image: coldCoffeeImg,
    tag: null,
    tagColor: '',
  },
  {
    id: 10,
    name: 'Veg Thali',
    description: 'Complete wholesome meal: dal, sabzi, rice, roti, salad & papad — all fresh daily.',
    price: 200,
    category: 'Thalis',
    image: thaliImg,
    tag: 'Family Fav',
    tagColor: 'bg-red-500',
  },
];

const VegIcon = () => (
  <span className="inline-flex items-center justify-center w-5 h-5 border-2 border-green-600 rounded-sm flex-shrink-0">
    <span className="w-2.5 h-2.5 rounded-full bg-green-600 block" />
  </span>
);

const MenuCard = ({ item }) => {
  const [imgError, setImgError] = useState(false);

  return (
    <div className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 border border-orange-50 flex flex-col">
      {/* Image */}
      <div className="relative h-52 overflow-hidden bg-orange-50 flex-shrink-0">
        {!imgError ? (
          <img
            src={item.image}
            alt={item.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            onError={() => setImgError(true)}
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-orange-50 to-red-50">
            <span className="text-5xl">🍽️</span>
            <p className="text-orange-400 text-xs mt-2 font-medium">Fresh & Delicious</p>
          </div>
        )}
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />
        {/* Badge */}
        {item.tag && (
          <span className={`absolute top-3 left-3 ${item.tagColor} text-white text-xs font-bold px-2.5 py-1 rounded-full shadow-lg`}>
            {item.tag}
          </span>
        )}
        {/* Price chip */}
        <div className="absolute bottom-3 right-3 bg-white/95 backdrop-blur-sm text-red-600 font-bold text-sm px-3 py-1 rounded-full shadow-md">
          ₹{item.price}
        </div>
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col gap-2 flex-1">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-bold text-gray-800 text-base leading-snug flex-1">{item.name}</h3>
          <VegIcon />
        </div>
        <p className="text-gray-500 text-sm leading-relaxed line-clamp-2">{item.description}</p>

        {/* Order button */}
        <div className="mt-auto pt-3">
          <a
            href={`https://wa.me/919876543210?text=Hi! I'd like to order ${item.name} (₹${item.price}) from Red Chilli Restaurant.`}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-red-500 to-orange-500 hover:from-red-600 hover:to-orange-600 text-white text-sm font-semibold py-2.5 rounded-xl transition-all duration-200 shadow-sm hover:shadow-md"
          >
            <span>🛒</span> Order on WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
};

export default function MenuGrid() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filtered = activeCategory === 'All'
    ? menuItems
    : menuItems.filter(item => item.category === activeCategory);

  return (
    <section id="menu" className="py-20 bg-gradient-to-br from-orange-50 via-amber-50 to-red-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-center mb-12">
          <span className="inline-block bg-red-100 text-red-600 text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4">
            Our Menu
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-800 mb-4 leading-tight">
            Pure Vegetarian <span className="text-red-500">Delights</span>
          </h2>
          <p className="text-gray-500 text-lg max-w-xl mx-auto">
            Every dish crafted fresh daily with hand-picked ingredients and authentic Indian recipes.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-12">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-200 border ${
                activeCategory === cat
                  ? 'bg-red-500 text-white border-red-500 shadow-lg shadow-red-200 scale-105'
                  : 'bg-white text-gray-600 border-orange-200 hover:border-red-300 hover:text-red-500 hover:bg-red-50'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Menu Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filtered.map(item => (
            <MenuCard key={item.id} item={item} />
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <div className="inline-flex flex-col sm:flex-row items-center gap-4 bg-white rounded-2xl px-8 py-6 shadow-xl border border-orange-100">
            <div className="text-left">
              <p className="font-bold text-gray-800 text-lg">Want the full menu?</p>
              <p className="text-gray-500 text-sm">Chat with us on WhatsApp for daily specials & combos</p>
            </div>
            <a
              href="https://wa.me/919876543210?text=Hi! Please share your full menu and today's specials."
              target="_blank"
              rel="noopener noreferrer"
              className="flex-shrink-0 flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white font-bold px-6 py-3 rounded-xl transition-all duration-200 shadow-md hover:shadow-lg"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              Chat Now
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}
