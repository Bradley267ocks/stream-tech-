import { motion } from 'motion/react';
import { Target, Eye, ShieldCheck, Heart } from 'lucide-react';
import { BUSINESS_INFO } from '../data/siteData';

const values = [
  { title: 'Reliability', desc: 'We show up on time and deliver what we promise.', icon: ShieldCheck },
  { title: 'Quality', desc: 'Superior materials and expert workmanship in every project.', icon: Target },
  { title: 'Integrity', desc: 'Honest pricing and transparent communication with every client.', icon: Eye },
  { title: 'Customer First', desc: 'Your satisfaction is our ultimate goal.', icon: Heart },
];

export default function AboutPage() {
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
            About {BUSINESS_INFO.name}
          </h1>
          <p className="text-xl text-gray-600 leading-relaxed">
            Leading the way in cooling and refrigeration services across South Africa with over 10 years of technical expertise.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-32">
          <div className="rounded-3xl overflow-hidden shadow-2xl">
            <img 
              src="https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?auto=format&fit=crop&q=80&w=1200" 
              alt="Technician working" 
              className="w-full h-full object-cover"
            />
          </div>
          <div>
            <h2 className="text-3xl font-display font-bold text-gray-900 mb-6">Our Story</h2>
            <p className="text-gray-600 text-lg mb-6 leading-relaxed">
              Streamtech Cooling Solutions started with a simple mission: to provide reliable, high-quality HVAC and refrigeration services that residential and commercial clients can trust.
            </p>
            <p className="text-gray-600 text-lg mb-6 leading-relaxed">
              Based on years of hands-on experience in the field, we have grown into a professional team known for technical excellence and a commitment to customer satisfaction. We handle everything from minor repairs to large-scale industrial installations.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-32">
          <div className="bg-slate-50 p-12 rounded-4xl border border-gray-100">
            <h3 className="text-2xl font-display font-bold text-brand-blue mb-4 uppercase tracking-wider">Our Mission</h3>
            <p className="text-gray-700 text-lg leading-relaxed">
              To deliver innovative and efficient cooling solutions through exceptional workmanship, ensuring optimal comfort and operational success for our clients.
            </p>
          </div>
          <div className="bg-brand-blue p-12 rounded-4xl text-white shadow-xl shadow-blue-900/20">
            <h3 className="text-2xl font-display font-bold mb-4 uppercase tracking-wider text-white/80">Our Vision</h3>
            <p className="text-lg leading-relaxed">
              To be the premier choice for cooling and refrigeration services in South Africa, recognized for our unwavering commitment to quality and service excellence.
            </p>
          </div>
        </div>

        <div className="text-center mb-16">
          <h2 className="text-3xl font-display font-bold text-gray-900 mb-4">Our Core Values</h2>
          <div className="w-20 h-1 bg-brand-blue mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {values.map((v, i) => (
            <div key={i} className="text-center p-8 bg-white rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl transition-all">
              <div className="w-16 h-16 bg-brand-blue/10 rounded-2xl flex items-center justify-center text-brand-blue mx-auto mb-6">
                <v.icon size={32} />
              </div>
              <h4 className="text-xl font-display font-bold text-gray-900 mb-2">{v.title}</h4>
              <p className="text-gray-500">{v.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
