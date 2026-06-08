import { motion } from 'motion/react';
import Hero from '../components/Hero';
import Services from '../components/Services';
import WhyChooseUs from '../components/WhyChooseUs';
import Testimonials from '../components/Testimonials';
import Gallery from '../components/Gallery';
import Contact from '../components/Contact';
import { Link } from 'react-router-dom';

export default function HomePage() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <Hero />
      <Services />
      <WhyChooseUs />
      <Gallery />
      <Testimonials />
      <section className="py-16 sm:py-24 bg-brand-blue text-white overflow-hidden relative">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white via-transparent to-transparent"></div>
        </div>
        <div className="container mx-auto px-6 text-center relative z-10">
          <h2 className="text-2xl sm:text-4xl md:text-5xl font-display font-bold mb-6 sm:mb-10 text-balance">Need a professional cooling solution?</h2>
          <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center">
             <a href="tel:0847064883" className="bg-white text-brand-blue px-8 sm:px-12 py-4 sm:py-5 rounded-xl font-bold text-base sm:text-lg hover:bg-gray-100 transition-all shadow-xl active:scale-95">
                Call Now
             </a>
             <Link to="/contact" className="bg-transparent border-2 border-white px-8 sm:px-12 py-4 sm:py-5 rounded-xl font-bold text-base sm:text-lg hover:bg-white hover:text-brand-blue transition-all active:scale-95">
                Request Quote
             </Link>
          </div>
        </div>
      </section>
    </motion.div>
  );
}
