import { motion } from 'motion/react';
import { SERVICES } from '../data/siteData';
import { Check } from 'lucide-react';
import * as LucideIcons from 'lucide-react';

export default function ServicesPage() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-32 pb-24"
    >
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center mb-20">
          <h1 className="text-5xl md:text-6xl font-display font-bold text-gray-900 mb-6 tracking-tight">
            Our Expertise
          </h1>
          <p className="text-xl text-gray-600 leading-relaxed">
            Professional HVAC, refrigeration, and ventilation services for residential and industrial environments.
          </p>
        </div>

        <div className="space-y-32">
          {SERVICES.map((service, index) => {
            const IconComponent = (LucideIcons as any)[service.icon];
            return (
              <div 
                key={service.id} 
                className={`flex flex-col lg:items-center gap-16 ${index % 2 === 1 ? 'lg:flex-row-reverse' : 'lg:flex-row'}`}
              >
                <div className="flex-1 rounded-4xl overflow-hidden shadow-2xl relative group">
                  <img 
                    src={service.image} 
                    alt={service.title} 
                    className="w-full h-[500px] object-cover group-hover:scale-105 transition-transform duration-700" 
                  />
                  <div className="absolute inset-0 bg-brand-blue/20 mix-blend-multiply"></div>
                </div>
                
                <div className="flex-1">
                  <div className="inline-flex p-4 bg-brand-blue/10 rounded-2xl text-brand-blue mb-8">
                    {IconComponent && <IconComponent size={32} strokeWidth={2.5} />}
                  </div>
                  <h2 className="text-4xl font-display font-bold text-gray-900 mb-6">{service.title}</h2>
                  <p className="text-gray-600 text-xl mb-10 leading-relaxed">
                    {service.description}
                  </p>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {service.details.map((detail, idx) => (
                      <div key={idx} className="flex gap-4 items-center bg-slate-50 p-5 rounded-2xl border border-gray-100">
                        <div className="w-8 h-8 bg-brand-green/10 rounded-full flex items-center justify-center text-brand-green">
                          <Check size={18} />
                        </div>
                        <span className="font-bold text-gray-800">{detail}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Maintenance Plans */}
        <div className="mt-40 p-12 md:p-20 bg-slate-900 rounded-[3rem] text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-brand-blue/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
          
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-display font-bold mb-8">Preventative Maintenance</h2>
              <p className="text-gray-400 text-xl mb-10 leading-relaxed">
                Save money and extend the lifespan of your equipment with our scheduled maintenance plans. We offer customized servicing intervals to suit your business or home needs.
              </p>
              <ul className="space-y-4 mb-10">
                <li className="flex items-center gap-3">
                  <Check className="text-brand-green" /> <span>Reduced energy costs</span>
                </li>
                <li className="flex items-center gap-3">
                  <Check className="text-brand-green" /> <span>Fewer emergency repairs</span>
                </li>
                <li className="flex items-center gap-3">
                  <Check className="text-brand-green" /> <span>Optimal operation levels</span>
                </li>
              </ul>
              <button className="bg-brand-blue px-10 py-4 rounded-xl font-bold hover:bg-blue-600 transition-all text-lg shadow-xl shadow-blue-500/20">
                Discuss a Plan
              </button>
            </div>
            <div className="rounded-3xl overflow-hidden aspect-video">
              <img src="https://images.unsplash.com/photo-1581094288338-2314dddb7ec4?auto=format&fit=crop&q=80&w=1200" alt="Maintenance" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
