import { motion } from 'motion/react';
import { Clock, Award, DollarSign, Zap, CheckCircle, Heart } from 'lucide-react';
import { WHY_CHOOSE_US } from '../data/siteData';

const iconMap: Record<string, any> = {
  Clock: Clock,
  Award: Award,
  DollarSign: DollarSign,
  Zap: Zap,
  CheckCircle: CheckCircle,
  Heart: Heart,
};

export default function WhyChooseUs() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="order-2 lg:order-1"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {WHY_CHOOSE_US.map((item, idx) => {
                const Icon = iconMap[item.icon];
                return (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.05 }}
                    className="p-6 rounded-2xl bg-slate-50 border border-gray-100 hover:border-brand-blue/30 hover:bg-white hover:shadow-lg transition-all duration-300 group"
                  >
                    <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-brand-blue shadow-sm mb-4 group-hover:bg-brand-blue group-hover:text-white transition-all duration-300">
                      <Icon size={18} />
                    </div>
                    <h3 className="text-lg font-display font-bold text-gray-900 mb-1 leading-tight">{item.title}</h3>
                    <p className="text-gray-500 text-[13px] leading-tight opacity-70">
                      Ensuring consistent excellence in our project delivery.
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="order-1 lg:order-2"
          >
            <span className="text-brand-blue font-bold tracking-[0.2em] uppercase text-[10px] mb-3 block">Our Promise</span>
            <h2 className="text-3xl lg:text-4xl font-display font-bold text-gray-900 mb-6 leading-tight">
              Why Streamtech is <br/>the Right Choice
            </h2>
            <p className="text-gray-600 text-base mb-8 leading-relaxed">
              We understand that your comfort and business operations depend on reliable cooling. That's why we've built our reputation on fast responses and technical excellence.
            </p>
            
            <div className="bg-brand-blue/5 p-8 rounded-3xl border border-brand-blue/10">
              <p className="text-gray-600 italic text-sm leading-relaxed">
                "Our mission is to provide cooling solutions that not only meet but exceed expectations, ensuring a comfortable environment for every client we serve."
              </p>
              <div className="mt-4 flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-brand-blue/10 flex items-center justify-center text-brand-blue text-[10px] font-bold">STC</div>
                <span className="text-xs font-bold text-gray-900 uppercase tracking-widest opacity-50">Streamtech Commitment</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

