import { useEffect, useState, lazy, Suspense } from 'react';
import Header from '../components/Header';
import HeroBanner from '../components/HeroBanner';
import MenuGrid from '../components/MenuGrid';
import AboutSection from '../components/AboutSection';
import ReviewsCarousel from '../components/ReviewsCarousel';
import GalleryShowcase from '../components/GalleryShowcase';
import ContactSection from '../components/ContactSection';
import Footer from '../components/Footer';
import FloatingWhatsAppButton from '../components/FloatingWhatsAppButton';
import FloatingCallButton from '../components/FloatingCallButton';

const PHONE = '+91 98765 43210';
const WHATSAPP = '+919876543210';
const ADDRESS = '123, NH-48, Near Toll Plaza, Vadodara–Ahmedabad Highway, Gujarat 390001';
const EMAIL = 'hello@redchillihotel.com';
const MAP_EMBED_URL = 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3691.0!2d73.18!3d22.30!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjLCsDE4JzAwLjAiTiA3M8KwMTAnNDguMCJF!5e0!3m2!1sen!2sin!4v1680000000000!5m2!1sen!2sin';

const FOOTER_MAP_URL = 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3691.0!2d73.18!3d22.30!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjLCsDE4JzAwLjAiTiA3M8KwMTAnNDguMCJF!5e0!3m2!1sen!2sin!4v1680000000000!5m2!1sen!2sin';

const HOURS = [
  { days: 'Mon – Fri', time: '7:00 AM – 10:30 PM' },
  { days: 'Sat – Sun', time: '6:30 AM – 11:00 PM' },
  { days: 'Public Holidays', time: '7:00 AM – 11:00 PM' },
];

const SOCIAL_LINKS = {
  facebook: 'https://facebook.com',
  instagram: 'https://instagram.com',
  whatsapp: `https://wa.me/${WHATSAPP.replace(/\D/g, '')}`,
};

const FOOTER_SOCIAL = [
  { label: 'Instagram', icon: 'Instagram', href: 'https://instagram.com' },
  { label: 'Facebook', icon: 'Facebook', href: 'https://facebook.com' },
  { label: 'Youtube', icon: 'Youtube', href: '#' },
];

const FOOTER_LINKS = [
  { label: 'Menu', route: '#menu' },
  { label: 'About', route: '#about' },
  { label: 'Reviews', route: '#reviews' },
  { label: 'Contact', route: '#contact' },
];

const STATIC_MENU = [
  {
    id: 'north-indian',
    label: 'North Indian',
    icon: 'Flame',
    accent: '#FF6914',
    items: [
      { name: 'Paneer Butter Masala', desc: 'Cottage cheese in rich tomato-butter gravy', price: 280 },
      { name: 'Dal Makhani', desc: 'Slow-cooked black lentils with cream and spices', price: 220 },
      { name: 'Veg Biryani', desc: 'Fragrant basmati rice with seasonal vegetables', price: 260 },
    ],
  },
  {
    id: 'south-indian',
    label: 'South Indian',
    icon: 'UtensilsCrossed',
    accent: '#D4500A',
    items: [
      { name: 'Masala Dosa', desc: 'Crispy crepe with spiced potato filling and chutneys', price: 160 },
      { name: 'Idli Sambhar', desc: 'Steamed rice cakes with lentil soup', price: 120 },
    ],
  },
  {
    id: 'snacks',
    label: 'Snacks',
    icon: 'Cookie',
    accent: '#FF8C42',
    items: [
      { name: 'Pav Bhaji', desc: 'Spiced mashed vegetables with buttered pav', price: 140 },
      { name: 'Samosa (2 pcs)', desc: 'Golden fried pastry with spiced potato filling', price: 60 },
    ],
  },
];

const STATIC_REVIEWS = [
  {
    id: 1,
    name: 'Rajesh Sharma',
    location: 'Jaipur, Rajasthan',
    rating: 5,
    review: 'Absolutely divine vegetarian thali! The paneer butter masala was rich, creamy, and full of authentic flavors. A true gem on the highway.',
    avatar: 'https://placehold.co/80x80/FEE8D6/FF6914?text=RS',
    initial: 'RS',
  },
  {
    id: 2,
    name: 'Priya Mehta',
    location: 'Ahmedabad, Gujarat',
    rating: 5,
    review: 'Spotlessly clean, wonderfully warm ambiance, and the masala dosa was crisp to perfection. Will always recommend Red Chilli!',
    avatar: 'https://placehold.co/80x80/FEE8D6/FF6914?text=PM',
    initial: 'PM',
  },
  {
    id: 3,
    name: 'Ankit Verma',
    location: 'Udaipur, Rajasthan',
    rating: 5,
    review: 'The veg biryani here is nothing short of extraordinary. Highway dining has never felt this premium. My go-to stop every time!',
    avatar: 'https://placehold.co/80x80/FEE8D6/FF6914?text=AV',
    initial: 'AV',
  },
];

const STATIC_GALLERY = null;

function Home() {
  const [menuCategories, setMenuCategories] = useState(STATIC_MENU);
  const [reviews, setReviews] = useState(STATIC_REVIEWS);
  const [gallery, setGallery] = useState(STATIC_GALLERY);

  useEffect(() => {
    const fetchMenu = async () => {
      try {
        const res = await fetch('/api/menu');
        if (!res.ok) return;
        const data = await res.json();
        if (data?.categories?.length) {
          setMenuCategories(data.categories);
        }
      } catch {
        // silent: static fallback already set
      }
    };
    fetchMenu();
  }, []);

  useEffect(() => {
    const fetchReviews = async () => {
      try {
        const res = await fetch('/api/reviews');
        if (!res.ok) return;
        const data = await res.json();
        if (data?.reviews?.length) {
          setReviews(data.reviews);
        }
      } catch {
        // silent: static fallback already set
      }
    };
    fetchReviews();
  }, []);

  useEffect(() => {
    const fetchGallery = async () => {
      try {
        const res = await fetch('/api/gallery');
        if (!res.ok) return;
        const data = await res.json();
        if (data?.gallery?.length) {
          setGallery(data.gallery);
        }
      } catch {
        // silent: static fallback already set
      }
    };
    fetchGallery();
  }, []);

  const handleWhatsAppOrder = () => {
    const phone = WHATSAPP.replace(/\D/g, '');
    const message = encodeURIComponent('Hello! I would like to place an order at Red Chilli Hotel & Restaurant.');
    window.open(`https://wa.me/${phone}?text=${message}`, '_blank', 'noopener,noreferrer');
  };

  const handleCall = () => {
    window.location.href = `tel:${PHONE.replace(/\s/g, '')}`;
  };

  const handleViewMenu = () => {
    const el = document.querySelector('#menu');
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="min-h-screen w-full bg-[#FFF7EB] font-inter overflow-x-hidden">
      <Header
        onWhatsAppOrder={handleWhatsAppOrder}
        onCall={handleCall}
      />
      <main>
        <HeroBanner
          onWhatsAppOrder={handleWhatsAppOrder}
          onViewMenu={handleViewMenu}
          rating={4.8}
        />
        <MenuGrid categories={menuCategories} />
        <AboutSection />
        <ReviewsCarousel reviews={reviews} />
        <GalleryShowcase images={gallery} />
        <ContactSection
          address={ADDRESS}
          phone={PHONE}
          whatsapp={WHATSAPP}
          email={EMAIL}
          hours={HOURS}
          socialLinks={SOCIAL_LINKS}
          mapEmbedUrl={MAP_EMBED_URL}
        />
      </main>
      <Footer
        address={ADDRESS}
        phone={PHONE}
        whatsapp={WHATSAPP}
        hours="Mon – Sun: 6:30 AM – 11:00 PM"
        socialLinks={FOOTER_SOCIAL}
        footerLinks={FOOTER_LINKS}
        mapEmbedUrl={FOOTER_MAP_URL}
      />
      <FloatingWhatsAppButton whatsapp_contact={WHATSAPP} />
      <FloatingCallButton phone_number={PHONE} />
    </div>
  );
}

export default Home;
