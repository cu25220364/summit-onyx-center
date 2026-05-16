import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';

const defaultAddress = '123 Highway NH-48, Near Toll Plaza, Bengaluru – Mysore Road, Karnataka 562109';
const defaultPhone = '+91 98765 43210';
const defaultWhatsapp = '+919876543210';
const defaultHours = 'Mon – Sun: 6:00 AM – 11:00 PM';
const defaultSocialLinks = [
  { label: 'Instagram', icon: 'Instagram', href: '#' },
  { label: 'Facebook', icon: 'Facebook', href: '#' },
  { label: 'Youtube', icon: 'Youtube', href: '#' },
];
const defaultFooterLinks = [
  { label: 'Menu', route: '#menu' },
  { label: 'About', route: '#about' },
  { label: 'Reviews', route: '#reviews' },
  { label: 'Contact', route: '#contact' },
];
const defaultMapEmbedUrl =
  'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3890.123456789!2d77.5945627!3d12.9715987!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTLCsDU4JzE3LjgiTiA3N8KwMzUnNDAuNCJF!5e0!3m2!1sen!2sin!4v1690000000000!5m2!1sen!2sin';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: 'easeOut' } },
};

export default function Footer({
  address = defaultAddress,
  phone = defaultPhone,
  whatsapp = defaultWhatsapp,
  hours = defaultHours,
  socialLinks = defaultSocialLinks,
  footerLinks = defaultFooterLinks,
  mapEmbedUrl = defaultMapEmbedUrl,
}) {
  const MapPinIcon = Icons['MapPin'] || Icons['HelpCircle'];
  const PhoneIcon = Icons['Phone'] || Icons['HelpCircle'];
  const ClockIcon = Icons['Clock'] || Icons['HelpCircle'];
  const MessageCircleIcon = Icons['MessageCircle'] || Icons['HelpCircle'];
  const LeafIcon = Icons['Leaf'] || Icons['HelpCircle'];

  return (
    <footer className="relative w-full mt-0">
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
        style={undefined}
      />

      <div
        className="relative mx-auto"
        style={undefined}
      >
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="bg-[#FFF7EB]/90 backdrop-blur-xl border border-[#FEE8D6] rounded-t-[20px] shadow-[0_-4px_32px_rgba(230,120,90,0.10)] px-6 md:px-12 lg:px-16 pt-14 pb-8 mx-0"
        >
          <div className="max-w-screen-xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-14 mb-10">

              <motion.div variants={itemVariants} className="flex flex-col gap-6">
                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-gradient-to-br from-[#FF6914] to-[#FF5A24] shadow-md">
                    <LeafIcon size={18} className="text-white" strokeWidth={2.2} />
                  </span>
                  <span className="text-2xl font-bold tracking-tight text-[#1a1009] font-inter">
                    Red Chilli
                  </span>
                </div>
                <p className="text-sm text-[#7a5c3a] leading-relaxed font-inter max-w-xs">
                  Pure vegetarian. Hygienic kitchen. A warm highway stop for families and travelers seeking wholesome Indian flavors.
                </p>

                <div className="flex items-center gap-3 mt-1">
                  {socialLinks?.map((social) => {
                    const SocialIcon = Icons[social?.icon] || Icons['HelpCircle'];
                    return (
                      <motion.a
                        key={social?.label}
                        href={social?.href}
                        aria-label={social?.label}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.15, y: -2 }}
                        whileTap={{ scale: 0.95 }}
                        transition={{ duration: 0.18, ease: 'easeOut' }}
                        className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#FEE8D6] hover:bg-gradient-to-br hover:from-[#FF6914] hover:to-[#FF5A24] text-[#FF6914] hover:text-white transition-colors duration-200 shadow-sm border border-[#fbd5b5]"
                      >
                        <SocialIcon size={18} strokeWidth={2} />
                      </motion.a>
                    );
                  })}
                </div>
              </motion.div>

              <motion.div variants={itemVariants} className="flex flex-col gap-5">
                <h3 className="text-xs font-semibold tracking-[0.14em] uppercase text-[#FF6914] font-inter mb-1">
                  Visit & Contact
                </h3>

                <div className="flex items-start gap-3">
                  <span className="mt-0.5 flex-shrink-0 w-8 h-8 rounded-full bg-[#FEE8D6] flex items-center justify-center">
                    <MapPinIcon size={15} className="text-[#FF6914]" strokeWidth={2.2} />
                  </span>
                  <p className="text-sm text-[#4a3520] leading-relaxed font-inter">{address}</p>
                </div>

                <div className="flex items-center gap-3">
                  <span className="flex-shrink-0 w-8 h-8 rounded-full bg-[#FEE8D6] flex items-center justify-center">
                    <ClockIcon size={15} className="text-[#FF6914]" strokeWidth={2.2} />
                  </span>
                  <p className="text-sm text-[#4a3520] font-inter">{hours}</p>
                </div>

                <div className="flex items-center gap-3">
                  <span className="flex-shrink-0 w-8 h-8 rounded-full bg-[#FEE8D6] flex items-center justify-center">
                    <PhoneIcon size={15} className="text-[#FF6914]" strokeWidth={2.2} />
                  </span>
                  <motion.a
                    href={`tel:${phone}`}
                    whileHover={{ x: 2 }}
                    transition={{ duration: 0.15 }}
                    className="text-sm text-[#4a3520] font-inter hover:text-[#FF6914] transition-colors duration-150 font-medium"
                  >
                    {phone}
                  </motion.a>
                </div>

                <div className="flex items-center gap-3">
                  <span className="flex-shrink-0 w-8 h-8 rounded-full bg-[#dcf5e4] flex items-center justify-center">
                    <MessageCircleIcon size={15} className="text-[#22c55e]" strokeWidth={2.2} />
                  </span>
                  <motion.a
                    href={`https://wa.me/${whatsapp?.replace(/[^0-9]/g, '')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ x: 2 }}
                    transition={{ duration: 0.15 }}
                    className="text-sm text-[#4a3520] font-inter hover:text-[#22c55e] transition-colors duration-150 font-medium"
                  >
                    WhatsApp Order
                  </motion.a>
                </div>

                <div className="flex flex-wrap gap-x-5 gap-y-2 mt-2 pt-3 border-t border-[#f2ddc8]">
                  {footerLinks?.map((link) => (
                    <motion.a
                      key={link?.label}
                      href={link?.route}
                      whileHover={{ x: 3, color: '#FF6914' }}
                      transition={{ duration: 0.15 }}
                      className="text-sm text-[#7a5c3a] font-inter hover:text-[#FF6914] transition-colors duration-150"
                    >
                      {link?.label}
                    </motion.a>
                  ))}
                </div>
              </motion.div>

              <motion.div variants={itemVariants} className="flex flex-col gap-4">
                <h3 className="text-xs font-semibold tracking-[0.14em] uppercase text-[#FF6914] font-inter mb-1">
                  Find Us
                </h3>
                <div className="w-full h-52 md:h-60 rounded-2xl overflow-hidden border border-[#fbd5b5] shadow-sm">
                  <iframe
                    src={mapEmbedUrl}
                    width="100%"
                    height="100%"
                    style={undefined}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Red Chilli Hotel & Restaurant Location"
                    className="w-full h-full border-0"
                  />
                </div>
              </motion.div>
            </div>

            <motion.div
              variants={itemVariants}
              className="pt-6 border-t border-[#f2ddc8] flex flex-col sm:flex-row items-center justify-between gap-3"
            >
              <p className="text-xs text-[#b08060] font-inter text-center sm:text-left">
                © {new Date().getFullYear()} Red Chilli Hotel & Restaurant. All rights reserved.
              </p>
              <p className="text-xs text-[#c9a07a] font-inter flex items-center gap-1">
                <LeafIcon size={12} className="text-[#22c55e]" strokeWidth={2.5} />
                100% Pure Vegetarian
              </p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
