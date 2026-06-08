import { useState } from 'react';
import { motion } from 'motion/react';
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';
import { TESTIMONIALS } from '../data/siteData';

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  const next = () => setActiveIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  const prev = () => setActiveIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);

  return (
    <section className="py-24 bg-brand-blue overflow-hidden relative">
      {/* Decorative Circles */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-brand-green/10 rounded-full translate-y-1/2 -translate-x-1/2 blur-3xl"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <span className="text-white/60 font-bold tracking-[0.2em] uppercase text-sm mb-4 block">Testimonials</span>
          <h2 className="text-4xl md:text-5xl font-display font-bold text-white leading-tight">
            What Our Clients Say
          </h2>
        </div>

        <div className="max-w-4xl mx-auto relative">
          <div className="absolute -top-10 -left-6 text-white/10">
            <Quote size={80} fill="currentColor" />
          </div>

          <div className="relative overflow-hidden min-h-[300px]">
            {TESTIMONIALS.map((testimonial, idx) => (
              <motion.div
                key={testimonial.id}
                initial={{ opacity: 0, x: 50 }}
                animate={{ 
                  opacity: activeIndex === idx ? 1 : 0,
                  x: activeIndex === idx ? 0 : 50,
                  pointerEvents: activeIndex === idx ? 'auto' : 'none'
                }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="absolute inset-0 flex flex-col items-center justify-center text-center"
              >
                <div className="flex gap-1 mb-8">
                  {[...Array(5)].map((_, i) => (
                    <Star 
                      key={i} 
                      size={24} 
                      className={i < testimonial.rating ? "text-yellow-400 fill-yellow-400" : "text-white/20"} 
                    />
                  ))}
                </div>
                
                <p className="text-lg sm:text-2xl md:text-3xl text-white font-light italic leading-relaxed mb-6 sm:mb-10 max-w-2xl mx-auto">
                  "{testimonial.content}"
                </p>
                
                <div>
                  <h4 className="text-lg sm:text-xl font-display font-bold text-white mb-1">{testimonial.name}</h4>
                  <p className="text-white/60 text-sm sm:text-base font-medium">{testimonial.role}</p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Navigation */}
          <div className="flex justify-center gap-4 mt-12">
            <button
              onClick={prev}
              className="w-14 h-14 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-white hover:text-brand-blue transition-all"
            >
              <ChevronLeft size={24} />
            </button>
            <button
              onClick={next}
              className="w-14 h-14 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-white hover:text-brand-blue transition-all"
            >
              <ChevronRight size={24} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
