import { motion } from 'motion/react';
import { Phone, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { BUSINESS_INFO } from '../data/siteData';

export default function Hero() {
  return (
    <section className="relative min-h-[90vh] lg:min-h-screen flex flex-col justify-center pt-24 pb-12 lg:pt-32 lg:pb-24 overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://i.ibb.co/C3kKctCv/1780942711586-HERO-IMAGES.png"
          alt="Professional HVAC Solutions"
          className="w-full h-full object-cover"
          loading="eager"
        />
        <div className="absolute inset-0 bg-slate-900/75"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10 flex flex-col h-full">
        <div className="max-w-4xl mb-12 sm:mb-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <span className="inline-block px-3 py-1 text-[10px] sm:text-xs font-bold tracking-[0.2em] sm:tracking-[0.3em] text-white uppercase bg-brand-blue rounded-lg shadow-lg mb-4 sm:mb-6">
              Authorized Cooling Partners
            </span>
            <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-display font-bold text-white leading-[1.1] mb-4 sm:mb-6 tracking-tight text-balance">
              Professional Air Conditioning <br className="hidden sm:block" /> & Refrigeration Solutions
            </h1>
            <p className="text-base sm:text-lg lg:text-xl text-gray-200 mb-8 sm:mb-10 leading-relaxed max-w-2xl font-medium opacity-90">
              We provide expert installation, rapid repairs, and preventative maintenance for residential and commercial systems throughout South Africa.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
              <a
                href={`tel:${BUSINESS_INFO.phone.replace(/\s+/g, '')}`}
                className="bg-brand-blue text-white px-6 sm:px-8 py-3 sm:py-3.5 rounded-xl font-bold flex items-center justify-center gap-2 sm:gap-3 hover:bg-blue-600 transition-all shadow-xl hover:shadow-blue-500/40 text-sm sm:text-base active:scale-95 group whitespace-nowrap"
              >
                <Phone size={16} sm:size={18} fill="currentColor" />
                Call Now: {BUSINESS_INFO.phone}
              </a>
              <Link
                to="/contact"
                className="bg-white/10 backdrop-blur-xl text-white border border-white/20 px-6 sm:px-8 py-3 sm:py-3.5 rounded-xl font-bold flex items-center justify-center gap-2 sm:gap-3 hover:bg-white hover:text-brand-blue transition-all text-sm sm:text-base active:scale-95 group relative overflow-hidden whitespace-nowrap"
              >
                <div className="absolute inset-0 bg-brand-red opacity-0 group-hover:opacity-5 transition-opacity"></div>
                Request Quote
                <ArrowRight size={16} sm:size={18} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Stats Section - In flow for better responsiveness */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
          className="mt-auto pt-8 border-t border-white/10"
        >
          <div className="grid grid-cols-2 md:grid-cols-3 gap-8 lg:gap-16">
            {[
              { label: 'Services Delivered', value: '2500+' },
              { label: 'Expert Technicians', value: '15+' },
              { label: 'Client Satisfaction', value: '99%' },
            ].map((stat, i) => (
              <div key={i} className={`flex flex-col ${i === 2 ? 'col-span-2 md:col-span-1' : ''}`}>
                <span className="text-2xl sm:text-3xl font-display font-bold text-white mb-1">{stat.value}</span>
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-blue">{stat.label}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
