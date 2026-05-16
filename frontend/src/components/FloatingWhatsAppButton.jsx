import { motion, AnimatePresence } from 'framer-motion';
import * as Icons from 'lucide-react';

const MessageCircleIcon = Icons['MessageCircle'] || Icons['HelpCircle'];

export default function FloatingWhatsAppButton({ whatsapp_contact }) {
  const phone = whatsapp_contact?.replace(/\D/g, '') || '919999999999';
  const message = encodeURIComponent('Hello! I would like to place an order at Red Chilli Hotel & Restaurant. Please assist me.');
  const href = `https://wa.me/${phone}?text=${message}`;

  return (
    <AnimatePresence>
      <motion.a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Order on WhatsApp"
        className="fixed bottom-6 right-5 z-50 flex items-center gap-2.5 bg-green-500 text-white pl-4 pr-5 py-3.5 rounded-full shadow-lg cursor-pointer select-none"
        initial={{ opacity: 0, scale: 0.5, y: 40 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.5, y: 40 }}
        transition={{ type: 'spring', stiffness: 260, damping: 20, delay: 0.6 }}
        whileHover={{ scale: 1.08, boxShadow: '0 8px 32px rgba(34,197,94,0.45)' }}
        whileTap={{ scale: 0.95 }}
      >
        <motion.span
          className="absolute inset-0 rounded-full bg-green-400 opacity-60"
          animate={{ scale: [1, 1.55, 1], opacity: [0.6, 0, 0.6] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
        />
        <MessageCircleIcon size={22} strokeWidth={2.2} className="relative z-10 shrink-0" />
        <span className="relative z-10 text-sm font-semibold tracking-wide leading-none">
          Order on WhatsApp
        </span>
      </motion.a>
    </AnimatePresence>
  );
}