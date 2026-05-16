import { useState } from 'react';
import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';

const MapPinIcon = Icons['MapPin'] || Icons['HelpCircle'];
const PhoneIcon = Icons['Phone'] || Icons['HelpCircle'];
const MessageCircleIcon = Icons['MessageCircle'] || Icons['HelpCircle'];
const MailIcon = Icons['Mail'] || Icons['HelpCircle'];
const ClockIcon = Icons['Clock'] || Icons['HelpCircle'];
const CopyIcon = Icons['Copy'] || Icons['HelpCircle'];
const CheckIcon = Icons['Check'] || Icons['HelpCircle'];
const FacebookIcon = Icons['Facebook'] || Icons['HelpCircle'];
const InstagramIcon = Icons['Instagram'] || Icons['HelpCircle'];
const ExternalLinkIcon = Icons['ExternalLink'] || Icons['HelpCircle'];

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.55, ease: 'easeOut' },
  }),
};

function CopyButton({ text }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard?.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <motion.button
      onClick={handleCopy}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      aria-label="Copy to clipboard"
      className="ml-2 p-1.5 rounded-full bg-orange-100 hover:bg-orange-200 text-orange-600 transition-colors duration-200"
    >
      {copied ? <CheckIcon size={14} /> : <CopyIcon size={14} />}
    </motion.button>
  );
}

function SocialButton({ href, icon: Icon, label, bg, color }) {
  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      whileHover={{ scale: 1.15, y: -3 }}
      whileTap={{ scale: 0.95 }}
      className={`w-11 h-11 rounded-full flex items-center justify-center shadow-sm transition-all duration-200 ${bg} ${color}`}
    >
      <Icon size={18} />
    </motion.a>
  );
}

export default function ContactSection({
  address = '123, NH-48, Near Toll Plaza, Vadodara–Ahmedabad Highway, Gujarat 390001',
  phone = '+91 98765 43210',
  whatsapp = '+919876543210',
  email = 'hello@redchillihotel.com',
  hours = [
    { days: 'Mon – Fri', time: '7:00 AM – 10:30 PM' },
    { days: 'Sat – Sun', time: '6:30 AM – 11:00 PM' },
    { days: 'Public Holidays', time: '7:00 AM – 11:00 PM' },
  ],
  socialLinks = {
    facebook: 'https://facebook.com',
    instagram: 'https://instagram.com',
    whatsapp: 'https://wa.me/919876543210',
  },
  mapEmbedUrl = 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3691.0!2d73.18!3d22.30!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjLCsDE4JzAwLjAiTiA3M8KwMTAnNDguMCJF!5e0!3m2!1sen!2sin!4v1680000000000!5m2!1sen!2sin',
}) {
  const whatsappLink = `https://wa.me/${whatsapp?.replace(/\D/g, '')}`;
  const callLink = `tel:${phone?.replace(/\s/g, '')}`;

  return (
    <section
      id="contact"
      className="relative w-full py-20 md:py-28 px-4 md:px-8 overflow-hidden"
      style={{}}
    >
      <div
        className="absolute inset-0 -z-10"
        aria-hidden="true"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-[#FFF7EB] via-[#FEE8D6] to-[#FFF0E0]" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[400px] rounded-full bg-orange-100 opacity-40 blur-3xl" />
        <div className="absolute bottom-0 right-0 w-[400px] h-[400px] rounded-full bg-[#FF6914] opacity-5 blur-3xl" />
      </div>

      <div className="max-w-screen-xl mx-auto">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          custom={0}
          variants={fadeUp}
          className="text-center mb-14"
        >
          <span className="inline-block text-xs font-semibold tracking-widest uppercase text-orange-500 bg-orange-50 border border-orange-200 px-4 py-1.5 rounded-full mb-4">
            Find Us
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-stone-800 tracking-tight leading-tight">
            Visit &amp; Contact Us
          </h2>
          <p className="mt-3 text-stone-500 text-base md:text-lg max-w-xl mx-auto">
            We are easy to find, always open for families, and ready to serve warm, fresh vegetarian meals.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 xl:gap-8 items-start">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            custom={1}
            variants={fadeUp}
            className="rounded-3xl overflow-hidden shadow-lg border border-orange-100"
            style={{ backdropFilter: 'blur(12px)', background: 'rgba(255,255,255,0.72)' }}
          >
            <div className="w-full h-64 md:h-80 lg:h-full min-h-[300px]">
              <iframe
                src={mapEmbedUrl}
                title="Red Chilli Hotel Location"
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: '300px', display: 'block' }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full min-h-[300px]"
              />
            </div>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            custom={2}
            variants={fadeUp}
            className="rounded-3xl p-8 md:p-10 shadow-lg border border-orange-100 flex flex-col gap-7"
            style={{ backdropFilter: 'blur(16px)', background: 'rgba(255,255,255,0.80)' }}
          >
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-10 h-10 rounded-2xl bg-orange-50 border border-orange-200 flex items-center justify-center">
                <MapPinIcon size={18} className="text-orange-500" />
              </div>
              <div>
                <p className="text-xs font-semibold tracking-widest uppercase text-orange-400 mb-1">Address</p>
                <p className="text-stone-700 font-medium text-sm leading-relaxed">{address}</p>
                <a
                  href={`https://maps.google.com?q=${encodeURIComponent(address ?? '')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 mt-2 text-xs text-orange-500 font-semibold hover:text-orange-600 transition-colors"
                >
                  Open in Maps <ExternalLinkIcon size={12} />
                </a>
              </div>
            </div>

            <div className="h-px bg-gradient-to-r from-transparent via-orange-200 to-transparent" />

            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-10 h-10 rounded-2xl bg-orange-50 border border-orange-200 flex items-center justify-center">
                <ClockIcon size={18} className="text-orange-500" />
              </div>
              <div className="w-full">
                <p className="text-xs font-semibold tracking-widest uppercase text-orange-400 mb-2">Opening Hours</p>
                <div className="flex flex-col gap-1.5">
                  {hours?.map((h, i) => (
                    <div key={i} className="flex items-center justify-between text-sm">
                      <span className="text-stone-500 font-medium">{h?.days}</span>
                      <span className="text-stone-700 font-semibold">{h?.time}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="h-px bg-gradient-to-r from-transparent via-orange-200 to-transparent" />

            <div className="flex items-center gap-4">
              <div className="flex-shrink-0 w-10 h-10 rounded-2xl bg-orange-50 border border-orange-200 flex items-center justify-center">
                <PhoneIcon size={18} className="text-orange-500" />
              </div>
              <div className="flex-1">
                <p className="text-xs font-semibold tracking-widest uppercase text-orange-400 mb-1">Phone</p>
                <div className="flex items-center">
                  <a
                    href={callLink}
                    className="text-stone-700 font-semibold text-sm hover:text-orange-500 transition-colors"
                  >
                    {phone}
                  </a>
                  <CopyButton text={phone ?? ''} />
                </div>
              </div>
              <motion.a
                href={callLink}
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.95 }}
                className="flex-shrink-0 px-4 py-2 rounded-full bg-gradient-to-r from-orange-500 to-red-500 text-white text-xs font-bold shadow-md hover:shadow-orange-300 transition-all"
              >
                Call Now
              </motion.a>
            </div>

            <div className="flex items-center gap-4">
              <div className="flex-shrink-0 w-10 h-10 rounded-2xl bg-green-50 border border-green-200 flex items-center justify-center">
                <MessageCircleIcon size={18} className="text-green-600" />
              </div>
              <div className="flex-1">
                <p className="text-xs font-semibold tracking-widest uppercase text-green-500 mb-1">WhatsApp</p>
                <div className="flex items-center">
                  <a
                    href={whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-stone-700 font-semibold text-sm hover:text-green-600 transition-colors"
                  >
                    {whatsapp}
                  </a>
                  <CopyButton text={whatsapp ?? ''} />
                </div>
              </div>
              <motion.a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.95 }}
                className="flex-shrink-0 px-4 py-2 rounded-full bg-gradient-to-r from-green-500 to-green-600 text-white text-xs font-bold shadow-md hover:shadow-green-300 transition-all"
              >
                Chat
              </motion.a>
            </div>

            {email && (
              <div className="flex items-center gap-4">
                <div className="flex-shrink-0 w-10 h-10 rounded-2xl bg-orange-50 border border-orange-200 flex items-center justify-center">
                  <MailIcon size={18} className="text-orange-500" />
                </div>
                <div className="flex-1">
                  <p className="text-xs font-semibold tracking-widest uppercase text-orange-400 mb-1">Email</p>
                  <div className="flex items-center">
                    <a
                      href={`mailto:${email}`}
                      className="text-stone-700 font-semibold text-sm hover:text-orange-500 transition-colors"
                    >
                      {email}
                    </a>
                    <CopyButton text={email ?? ''} />
                  </div>
                </div>
              </div>
            )}

            <div className="h-px bg-gradient-to-r from-transparent via-orange-200 to-transparent" />

            <div>
              <p className="text-xs font-semibold tracking-widest uppercase text-orange-400 mb-4">Follow Us</p>
              <div className="flex items-center gap-3">
                {socialLinks?.facebook && (
                  <SocialButton
                    href={socialLinks.facebook}
                    icon={FacebookIcon}
                    label="Facebook"
                    bg="bg-blue-50 hover:bg-blue-100"
                    color="text-blue-600"
                  />
                )}
                {socialLinks?.instagram && (
                  <SocialButton
                    href={socialLinks.instagram}
                    icon={InstagramIcon}
                    label="Instagram"
                    bg="bg-pink-50 hover:bg-pink-100"
                    color="text-pink-600"
                  />
                )}
                {socialLinks?.whatsapp && (
                  <SocialButton
                    href={socialLinks.whatsapp}
                    icon={MessageCircleIcon}
                    label="WhatsApp"
                    bg="bg-green-50 hover:bg-green-100"
                    color="text-green-600"
                  />
                )}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
