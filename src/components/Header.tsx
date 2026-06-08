import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Phone, Snowflake } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { BUSINESS_INFO } from '../data/siteData';

const navLinks = [
  { name: 'Home', href: '/' },
  { name: 'About', href: '/about' },
  { name: 'Services', href: '/services' },
  { name: 'Gallery', href: '/gallery' },
  { name: 'Contact', href: '/contact' },
];

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  const isHome = location.pathname === '/';

  return (
    <>
      {/* Top Bar - Desktop Only */}
      <div className={`hidden lg:block transition-all duration-500 bg-slate-900 text-white/60 py-2 text-[10px] font-bold uppercase tracking-[0.2em] relative z-50 ${scrolled ? '-translate-y-full opacity-0 h-0 p-0' : 'translate-y-0 opacity-100'}`}>
        <div className="container mx-auto px-6 flex justify-between items-center">
          <div className="flex gap-8">
            <span className="flex items-center gap-2">Serving Gauteng & Surrounding Areas</span>
            <span className="flex items-center gap-2 opacity-50">|</span>
            <span className="flex items-center gap-2 tracking-widest">24/7 Emergency Support Available</span>
          </div>
          <div className="flex gap-6 items-center">
             <a href={`tel:${BUSINESS_INFO.phone.replace(/\s+/g, '')}`} className="flex items-center gap-2 hover:text-white transition-colors">
                <Phone size={10} fill="currentColor" className="text-brand-blue" />
                {BUSINESS_INFO.phone}
             </a>
          </div>
        </div>
      </div>

      <header
        className={`fixed left-0 right-0 z-50 transition-all duration-500 ${
          scrolled 
            ? 'top-0 glass-morphism shadow-lg py-3' 
            : (isHome ? `lg:top-10 top-0 bg-transparent py-5` : `lg:top-10 top-0 bg-white shadow-sm py-3`)
        }`}
      >
        <div className="container mx-auto px-6 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3 group">
            <div className={`w-9 h-9 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center transition-all ${
              scrolled || !isHome ? 'bg-brand-blue text-white' : 'bg-white text-brand-blue'
            }`}>
              <Snowflake size={20} className="sm:w-6 sm:h-6 group-hover:rotate-180 transition-transform duration-700" />
            </div>
            <div className="flex flex-col -gap-1">
              <span className={`font-display font-bold text-base sm:text-xl leading-none tracking-tight ${
                scrolled || !isHome ? 'text-gray-900' : 'text-white'
              }`}>
                STREAMTECH
              </span>
              <span className={`text-[7px] sm:text-[10px] font-bold tracking-[0.2em] uppercase leading-none mt-1 opacity-60 ${
                scrolled || !isHome ? 'text-brand-blue' : 'text-white/80'
              }`}>
                Cooling Solutions
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-6 xl:gap-10">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.href}
                className={`text-xs font-bold uppercase tracking-widest transition-colors hover:text-brand-blue relative py-2 ${
                  scrolled || !isHome ? 'text-gray-700' : 'text-white/90'
                } ${location.pathname === link.href ? 'text-brand-blue after:content-[""] after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-brand-blue' : ''}`}
              >
                {link.name}
              </Link>
            ))}
            <a
              href={`tel:${BUSINESS_INFO.phone.replace(/\s+/g, '')}`}
              className="bg-brand-blue text-white px-5 py-3 rounded-xl font-bold flex items-center gap-2 hover:bg-blue-700 transition-all shadow-lg shadow-blue-500/20 active:scale-95 text-xs uppercase tracking-wider whitespace-nowrap"
            >
              <Phone size={14} fill="currentColor" />
              <span className="hidden xl:inline">Call: {BUSINESS_INFO.phone}</span>
              <span className="xl:hidden">Call Now</span>
            </a>
          </nav>

          {/* Mobile Right Actions */}
          <div className="flex items-center gap-2 lg:hidden">
            <a
              href={`tel:${BUSINESS_INFO.phone.replace(/\s+/g, '')}`}
              className={`p-2.5 rounded-xl transition-all active:scale-90 ${
                scrolled || !isHome ? 'bg-brand-blue text-white shadow-md' : 'bg-white text-brand-blue shadow-lg'
              }`}
              aria-label="Call Now"
            >
              <Phone size={18} fill="currentColor" />
            </a>
            <button
              className={`p-2.5 rounded-xl transition-colors ${
                scrolled || !isHome ? 'text-gray-900 bg-slate-100' : 'text-white bg-white/10'
              }`}
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile Nav */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="absolute top-full left-0 right-0 bg-white shadow-2xl lg:hidden border-t border-gray-100 overflow-hidden"
            >
              <div className="flex flex-col p-6 gap-2">
                {navLinks.map((link) => (
                  <Link
                    key={link.name}
                    to={link.href}
                    className={`text-lg font-bold p-4 rounded-xl transition-all ${
                      location.pathname === link.href 
                        ? 'bg-brand-blue/5 text-brand-blue' 
                        : 'text-gray-700 hover:bg-slate-50'
                    }`}
                  >
                    {link.name}
                  </Link>
                ))}
                <div className="pt-4 mt-2 border-t flex flex-col gap-3">
                  <a
                    href={`tel:${BUSINESS_INFO.phone.replace(/\s+/g, '')}`}
                    className="bg-brand-blue text-white w-full py-4 rounded-xl font-bold flex items-center justify-center gap-2 shadow-lg shadow-blue-500/20"
                  >
                    <Phone size={20} fill="currentColor" />
                    Call: {BUSINESS_INFO.phone}
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}

