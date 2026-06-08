import { motion } from 'motion/react';
import { CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { BUSINESS_INFO } from '../data/siteData';

const highlights = [
  "Professional Workmanship",
  "Reliable 24/7 Support",
  "Quality Installations",
  "Customer Satisfaction",
  "Honest & Transparent Pricing"
];

export default function About() {
  return (
    <section id="about" className="py-24 bg-white overflow-hidden relative">
      {/* Background Graphic Element */}
      <div className="absolute top-0 right-0 w-1/2 h-full opacity-[0.03] pointer-events-none z-0 hidden lg:block">
        <img 
          src="https://i.ibb.co/KpS1g70b/hvac-units-3d-rendered-illustration-VENTALATION.jpg" 
          alt="HVAC background" 
          className="w-full h-full object-cover"
        />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative lg:max-w-md w-full max-w-sm mx-auto lg:mx-0"
          >
            <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl border-[8px] sm:border-[12px] border-slate-50">
              <img
                src="https://i.ibb.co/60bzS4LJ/STA-hvac-8-7-23-Maintenance.jpg"
                alt="Expert HVAC Maintenance"
                className="w-full aspect-[4/5] object-cover"
              />
              <div className="absolute inset-0 bg-brand-blue/10 mix-blend-multiply"></div>
            </div>
            
            <div className="absolute -bottom-6 -right-6 lg:-bottom-10 lg:-right-10 bg-brand-blue p-5 sm:p-8 rounded-[1.5rem] sm:rounded-[2rem] shadow-2xl z-20 text-white border-4 sm:border-8 border-white hidden sm:block">
               <span className="text-3xl sm:text-4xl font-bold block leading-none mb-1 tracking-tight">10+</span>
               <span className="text-[8px] sm:text-[10px] font-bold uppercase tracking-[0.2em] opacity-80 block">Years Industry<br/>Excellence</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center lg:text-left"
          >
            <span className="text-brand-blue font-bold tracking-[0.3em] uppercase text-[10px] sm:text-xs mb-4 block">Built on Trust & Quality</span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-gray-900 mb-6 sm:mb-8 leading-tight tracking-tight text-balance">
              Leading South Africa in <br/><span className="text-brand-blue">Cooling Innovation</span>
            </h2>
            <p className="text-gray-600 text-base sm:text-lg mb-8 leading-relaxed max-w-xl mx-auto lg:mx-0">
              At {BUSINESS_INFO.name}, we don't just fix equipment—we engineer comfort. With a decade of technical expertise, our team provides reliable, high-performance solutions for residential and industrial environments.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-8 mb-10 max-w-lg mx-auto lg:mx-0 text-left">
              {highlights.map((item, idx) => (
                <div key={idx} className="flex items-center gap-3">
                  <div className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-brand-green/10 flex items-center justify-center text-brand-green shrink-0">
                    <CheckCircle2 size={12} sm:size={14} />
                  </div>
                  <span className="text-gray-900 text-xs sm:text-sm font-bold tracking-tight">{item}</span>
                </div>
              ))}
            </div>

            <Link
              to="/about"
              className="inline-flex items-center gap-3 text-brand-blue font-bold hover:gap-5 transition-all text-[10px] sm:text-xs uppercase tracking-[0.2em] bg-slate-50 border border-gray-100 px-6 sm:px-8 py-3 sm:py-4 rounded-xl hover:bg-brand-blue hover:text-white hover:border-brand-blue"
            >
              Our Company Story
              <span className="text-lg sm:text-xl">→</span>
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

