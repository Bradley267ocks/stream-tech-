import { Phone, MapPin, Facebook, Instagram, Linkedin, Snowflake } from 'lucide-react';
import { Link } from 'react-router-dom';
import { BUSINESS_INFO } from '../data/siteData';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 text-white pt-20 pb-10">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 mb-16 text-center sm:text-left">
          {/* Brand */}
          <div className="space-y-6 flex flex-col items-center sm:items-start text-center sm:text-left">
            <Link to="/" className="flex items-center gap-3 group">
              <div className="w-10 h-10 rounded-xl bg-brand-blue flex items-center justify-center text-white">
                <Snowflake size={24} />
              </div>
              <div className="flex flex-col -gap-1">
                <span className="font-display font-bold text-xl leading-none tracking-tight">
                  STREAMTECH
                </span>
                <span className="text-[10px] font-bold tracking-[0.2em] uppercase leading-none text-brand-blue">
                  Cooling Solutions
                </span>
              </div>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
              Leading provider of HVAC and refrigeration services in South Africa. Dedicated to quality, reliability, and customer satisfaction.
            </p>
            <div className="flex gap-4">
              <a href="#" className="p-2.5 bg-white/5 rounded-lg hover:bg-brand-blue transition-colors text-gray-400 hover:text-white border border-white/5">
                <Facebook size={18} />
              </a>
              <a href="#" className="p-2.5 bg-white/5 rounded-lg hover:bg-brand-blue transition-colors text-gray-400 hover:text-white border border-white/5">
                <Instagram size={18} />
              </a>
              <a href="#" className="p-2.5 bg-white/5 rounded-lg hover:bg-brand-blue transition-colors text-gray-400 hover:text-white border border-white/5">
                <Linkedin size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col items-center sm:items-start">
            <h4 className="font-display font-bold text-base mb-6 sm:mb-8 uppercase tracking-[0.2em] text-brand-blue">Quick Links</h4>
            <ul className="space-y-4 font-bold text-xs sm:text-sm uppercase tracking-widest">
              <li><Link to="/" className="text-gray-400 hover:text-white transition-colors">Home</Link></li>
              <li><Link to="/about" className="text-gray-400 hover:text-white transition-colors">About Us</Link></li>
              <li><Link to="/services" className="text-gray-400 hover:text-white transition-colors">Services</Link></li>
              <li><Link to="/gallery" className="text-gray-400 hover:text-white transition-colors">Gallery</Link></li>
              <li><Link to="/contact" className="text-gray-400 hover:text-white transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div className="flex flex-col items-center sm:items-start">
            <h4 className="font-display font-bold text-base mb-6 sm:mb-8 uppercase tracking-[0.2em] text-brand-blue">Our Services</h4>
            <ul className="space-y-4 font-bold text-xs sm:text-sm uppercase tracking-widest">
              <li><Link to="/services" className="text-gray-400 hover:text-white transition-colors">Air Conditioning</Link></li>
              <li><Link to="/services" className="text-gray-400 hover:text-white transition-colors">Refrigeration</Link></li>
              <li><Link to="/services" className="text-gray-400 hover:text-white transition-colors">Cold Rooms</Link></li>
              <li><Link to="/services" className="text-gray-400 hover:text-white transition-colors">Ventilation</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="flex flex-col items-center sm:items-start">
            <h4 className="font-display font-bold text-base mb-6 sm:mb-8 uppercase tracking-[0.2em] text-brand-blue text-sm">Contact Info</h4>
            <ul className="space-y-6 flex flex-col items-center sm:items-start">
              <li className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center text-brand-blue shrink-0 border border-white/5">
                  <Phone size={18} />
                </div>
                <div className="text-left">
                  <p className="text-[10px] font-bold text-gray-500 uppercase mb-1 tracking-widest">Call Us</p>
                  <a href={`tel:${BUSINESS_INFO.phone}`} className="text-gray-200 hover:text-white transition-colors font-bold text-sm sm:text-base">
                    {BUSINESS_INFO.phone}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center text-brand-blue shrink-0 border border-white/5">
                  <MapPin size={18} />
                </div>
                <div className="text-left">
                  <p className="text-[10px] font-bold text-gray-500 uppercase mb-1 tracking-widest">Our Location</p>
                  <span className="text-gray-400 text-xs sm:text-sm font-medium leading-relaxed max-w-[180px] block">{BUSINESS_INFO.location}</span>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-xs font-bold uppercase tracking-widest">
            © {currentYear} {BUSINESS_INFO.name}.
          </p>
          <div className="flex gap-8 text-[10px] font-bold uppercase tracking-[0.2em] text-gray-500">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

