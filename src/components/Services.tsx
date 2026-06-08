import { motion } from 'motion/react';
import { Wind, Snowflake, Fan, Settings, Check } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SERVICES } from '../data/siteData';

const iconMap: Record<string, any> = {
  Wind: Wind,
  Snowflake: Snowflake,
  Fan: Fan,
  Settings: Settings,
};

export default function Services() {
  return (
    <section id="services" className="py-24 bg-slate-50">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div className="max-w-2xl">
            <span className="text-brand-blue font-bold tracking-[0.2em] uppercase text-xs mb-3 block">Specialized Solutions</span>
            <h2 className="text-3xl md:text-5xl font-display font-bold text-gray-900 leading-tight">
              Our Core Cooling <br/>Expertise
            </h2>
          </div>
          <Link to="/services" className="text-brand-blue font-bold flex items-center gap-2 hover:gap-4 transition-all text-sm uppercase tracking-widest bg-white px-8 py-4 rounded-xl shadow-lg shadow-blue-900/5 border border-gray-100">
             Explore All Services <span>→</span>
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 min-[1400px]:grid-cols-4">
          {SERVICES.map((service, index) => {
            const Icon = iconMap[service.icon];
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                className="group bg-white rounded-[2rem] overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-700 border border-gray-100 relative h-full flex flex-col"
              >
                <div className="aspect-[4/5] sm:aspect-[4/3] lg:aspect-[3/4] relative overflow-hidden shrink-0">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
                    loading="lazy"
                  />
                  {/* Title Overlay Gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/30 to-transparent"></div>
                  
                  {/* Category Chip */}
                  <div className="absolute top-4 left-4 sm:top-6 sm:left-6 p-2 bg-white/95 backdrop-blur-xl rounded-xl text-brand-blue shadow-xl">
                    <Icon size={18} sm:size={20} strokeWidth={2.5} />
                  </div>

                  <div className="absolute bottom-6 left-6 right-6 sm:bottom-8 sm:left-8 sm:right-8">
                    <h3 className="text-xl sm:text-2xl font-display font-bold text-white mb-2 leading-tight">{service.title}</h3>
                    <p className="text-white/70 text-xs sm:text-sm mb-4 sm:mb-6 line-clamp-2 leading-relaxed font-medium">
                      {service.description}
                    </p>
                    
                    <div className="flex flex-wrap gap-2 mb-4 sm:mb-6">
                      {service.details.slice(0, 2).map((detail, idx) => (
                        <div key={idx} className="flex items-center gap-1.5 text-[8px] sm:text-[9px] font-bold uppercase tracking-widest text-white/80 px-2.5 py-1 bg-white/10 rounded-full backdrop-blur-md border border-white/5">
                          <Check size={8} sm:size={10} className="text-brand-green" />
                          {detail}
                        </div>
                      ))}
                    </div>

                    <Link to="/services" className="text-white font-bold flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] group-hover:gap-4 transition-all pt-4 sm:pt-6 border-t border-white/10">
                      Learn More <span className="text-lg">→</span>
                    </Link>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

