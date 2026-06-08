import { MessageCircle } from 'lucide-react';
import { BUSINESS_INFO } from '../data/siteData';

export default function WhatsAppButton() {
  return (
    <a
      href={`https://wa.me/${BUSINESS_INFO.whatsapp}`}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-40 bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:scale-110 active:scale-95 transition-all duration-300 group flex items-center gap-2"
      aria-label="Chat on WhatsApp"
    >
      <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-500 ease-in-out whitespace-nowrap font-semibold">
        WhatsApp Us
      </span>
      <MessageCircle size={24} fill="currentColor" />
    </a>
  );
}
