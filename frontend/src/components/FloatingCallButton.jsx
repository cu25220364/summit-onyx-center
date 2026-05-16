import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';

export default function FloatingCallButton({ phone_number }) {
  const PhoneIcon = Icons['Phone'] || Icons['HelpCircle'];

  const handleCall = () => {
    if (phone_number) {
      window.location.href = `tel:${phone_number}`;
    }
  };

  return (
    <motion.button
      onClick={handleCall}
      aria-label={`Call us at ${phone_number}`}
      className="fixed bottom-24 right-5 z-50 w-14 h-14 rounded-full flex items-center justify-center bg-gradient-to-br from-orange-400 to-orange-600 shadow-lg cursor-pointer"
      initial={{ opacity: 0, scale: 0.5 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ type: 'spring', stiffness: 260, damping: 20, delay: 0.6 }}
      whileHover={{ scale: 1.12 }}
      whileTap={{ scale: 0.92 }}
    >
      <motion.span
        className="absolute inset-0 rounded-full border-2 border-orange-300"
        animate={{ scale: [1, 1.35, 1], opacity: [0.7, 0, 0.7] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
      />
      <PhoneIcon size={22} strokeWidth={2.2} className="text-white relative z-10" />
    </motion.button>
  );
}
