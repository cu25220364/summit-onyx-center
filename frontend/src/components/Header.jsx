import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as Icons from 'lucide-react';

const MenuIcon = Icons['Menu'] || Icons['HelpCircle'];
const XIcon = Icons['X'] || Icons['HelpCircle'];
const MessageCircleIcon = Icons['MessageCircle'] || Icons['HelpCircle'];
const PhoneIcon = Icons['Phone'] || Icons['HelpCircle'];
const FlameIcon = Icons['Flame'] || Icons['HelpCircle'];

const DEFAULT_NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Menu', href: '#menu' },
  { label: 'About', href: '#about' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Contact', href: '#contact' },
];

function Header({ navLinks, onWhatsAppOrder, onCall }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const links = navLinks?.length ? navLinks : DEFAULT_NAV_LINKS;

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (href) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleWhatsApp = () => {
    if (onWhatsAppOrder) {
      onWhatsAppOrder();
    }
  };

  const handleCall = () => {
    if (onCall) {
      onCall();
    }
  };

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.55, ease: 'easeOut' }}
        className={[
          'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
          isScrolled
            ? 'bg-[#FFF7EB]/90 backdrop-blur-xl shadow-[0_4px_32px_rgba(230,120,90,0.14)] border-b border-[#FEE8D6]'
            : 'bg-[#FFF7EB]/70 backdrop-blur-md border-b border-transparent',
        ].join(' ')}
      >
        <div className="max-w-screen-xl mx-auto px-4 md:px-8 lg:px-12">
          <div className="flex items-center justify-between h-16 md:h-20">

            <motion.button
              onClick={() => handleNavClick('#home')}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="flex items-center gap-2 cursor-pointer select-none"
            >
              <span className="flex items-center justify-center w-8 h-8 rounded-full bg-gradient-to-br from-[#FF6914] to-[#FF5A24] shadow-md">
                <FlameIcon className="w-4 h-4 text-white" strokeWidth={2.5} />
              </span>
              <span className="font-inter font-bold text-lg md:text-xl tracking-tight leading-none">
                <span className="text-[#FF6914]">Red Chilli</span>
                <span className="text-[#3D1A00] ml-1 font-semibold text-base md:text-lg">Hotel</span>
              </span>
            </motion.button>

            <nav className="hidden md:flex items-center gap-1 lg:gap-2">
              {links.map((link, i) => (
                <motion.button
                  key={link?.href || i}
                  onClick={() => handleNavClick(link?.href || '#home')}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + i * 0.07, duration: 0.35, ease: 'easeOut' }}
                  whileHover={{ color: '#FF6914', y: -1 }}
                  className="relative px-3 lg:px-4 py-2 text-sm font-inter font-medium text-[#5C3317] rounded-xl transition-colors duration-200 hover:bg-[#FEE8D6]/60 cursor-pointer"
                >
                  {link?.label}
                </motion.button>
              ))}
            </nav>

            <div className="hidden md:flex items-center gap-3">
              <motion.button
                onClick={handleWhatsApp}
                whileHover={{ scale: 1.05, boxShadow: '0 6px 24px rgba(255,105,20,0.30)' }}
                whileTap={{ scale: 0.96 }}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.45, duration: 0.4, ease: 'easeOut' }}
                className="flex items-center gap-2 px-4 lg:px-5 py-2.5 rounded-full bg-gradient-to-r from-[#FF6914] to-[#FF5A24] text-white text-sm font-inter font-semibold shadow-md cursor-pointer"
              >
                <MessageCircleIcon className="w-4 h-4" strokeWidth={2.5} />
                <span>Order on WhatsApp</span>
              </motion.button>

              <motion.button
                onClick={handleCall}
                whileHover={{ scale: 1.05, backgroundColor: '#FEE8D6' }}
                whileTap={{ scale: 0.96 }}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.52, duration: 0.4, ease: 'easeOut' }}
                className="flex items-center gap-2 px-4 lg:px-5 py-2.5 rounded-full border-2 border-[#FF6914] text-[#FF6914] text-sm font-inter font-semibold bg-transparent transition-colors duration-200 cursor-pointer"
              >
                <PhoneIcon className="w-4 h-4" strokeWidth={2.5} />
                <span>Call Us</span>
              </motion.button>
            </div>

            <motion.button
              onClick={() => setMobileOpen((v) => !v)}
              whileTap={{ scale: 0.9 }}
              className="md:hidden flex items-center justify-center w-10 h-10 rounded-xl border border-[#FEE8D6] bg-white/60 text-[#FF6914] cursor-pointer"
              aria-label="Toggle navigation menu"
            >
              <AnimatePresence mode="wait" initial={false}>
                {mobileOpen ? (
                  <motion.span
                    key="close"
                    initial={{ rotate: -45, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 45, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <XIcon className="w-5 h-5" strokeWidth={2.5} />
                  </motion.span>
                ) : (
                  <motion.span
                    key="open"
                    initial={{ rotate: 45, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: -45, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <MenuIcon className="w-5 h-5" strokeWidth={2.5} />
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>
          </div>
        </div>

        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              key="mobile-menu"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3, ease: 'easeInOut' }}
              className="md:hidden overflow-hidden bg-[#FFF7EB]/95 backdrop-blur-xl border-t border-[#FEE8D6]"
            >
              <div className="max-w-screen-xl mx-auto px-4 py-4 flex flex-col gap-1">
                {links.map((link, i) => (
                  <motion.button
                    key={link?.href || i}
                    onClick={() => handleNavClick(link?.href || '#home')}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.06, duration: 0.28, ease: 'easeOut' }}
                    className="w-full text-left px-4 py-3 rounded-xl text-sm font-inter font-medium text-[#5C3317] hover:bg-[#FEE8D6]/70 hover:text-[#FF6914] transition-colors duration-200 cursor-pointer"
                  >
                    {link?.label}
                  </motion.button>
                ))}

                <div className="flex flex-col gap-2 mt-3 pt-3 border-t border-[#FEE8D6]">
                  <motion.button
                    onClick={handleWhatsApp}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.32, duration: 0.28, ease: 'easeOut' }}
                    className="flex items-center justify-center gap-2 w-full py-3 rounded-full bg-gradient-to-r from-[#FF6914] to-[#FF5A24] text-white text-sm font-inter font-semibold shadow-md cursor-pointer"
                  >
                    <MessageCircleIcon className="w-4 h-4" strokeWidth={2.5} />
                    Order on WhatsApp
                  </motion.button>

                  <motion.button
                    onClick={handleCall}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.38, duration: 0.28, ease: 'easeOut' }}
                    className="flex items-center justify-center gap-2 w-full py-3 rounded-full border-2 border-[#FF6914] text-[#FF6914] text-sm font-inter font-semibold bg-transparent cursor-pointer"
                  >
                    <PhoneIcon className="w-4 h-4" strokeWidth={2.5} />
                    Call Us
                  </motion.button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>

      <div className="h-16 md:h-20" aria-hidden="true" />
    </>
  );
}

export default Header;
