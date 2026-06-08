import { motion } from 'motion/react';
import { Phone, Mail, MapPin, Send, MessageSquare } from 'lucide-react';
import { BUSINESS_INFO } from '../data/siteData';

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          {/* Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-brand-blue font-bold tracking-[0.2em] uppercase text-sm mb-4 block">Get In Touch</span>
            <h2 className="text-4xl md:text-5xl font-display font-bold text-gray-900 mb-8 leading-tight">
              Ready to start your project?
            </h2>
            <p className="text-gray-600 text-lg mb-12 max-w-lg">
              Contact us today for professional advice and a obligation-free quote. Our team is ready to help with all your cooling needs.
            </p>

            <div className="space-y-8">
              <div className="flex gap-6 items-start group">
                <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center text-brand-blue group-hover:bg-brand-blue group-hover:text-white transition-all shadow-sm">
                  <Phone size={24} />
                </div>
                <div>
                  <p className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-1">Phone Number</p>
                  <a href={`tel:${BUSINESS_INFO.phone}`} className="text-xl font-display font-bold text-gray-900">
                    {BUSINESS_INFO.phone}
                  </a>
                </div>
              </div>

              <div className="flex gap-6 items-start group">
                <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center text-brand-blue group-hover:bg-brand-blue group-hover:text-white transition-all shadow-sm">
                  <MessageSquare size={24} />
                </div>
                <div>
                  <p className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-1">WhatsApp</p>
                  <a href={`https://wa.me/${BUSINESS_INFO.whatsapp}`} className="text-xl font-display font-bold text-gray-900">
                    Direct Chat
                  </a>
                </div>
              </div>

              <div className="flex gap-6 items-start group">
                <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center text-brand-blue group-hover:bg-brand-blue group-hover:text-white transition-all shadow-sm">
                  <MapPin size={24} />
                </div>
                <div>
                  <p className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-1">Location</p>
                  <p className="text-lg font-medium text-gray-900 max-w-[200px]">
                    {BUSINESS_INFO.location}
                  </p>
                </div>
              </div>
            </div>

            {/* Google Maps Placeholder */}
            <div className="mt-12 rounded-3xl overflow-hidden grayscale opacity-50 border border-gray-100 bg-slate-200 h-64 flex items-center justify-center">
               <div className="text-center p-8">
                  <MapPin className="mx-auto mb-4 text-gray-400" size={40} />
                  <p className="text-gray-500 font-bold">Interactive Map Placeholder</p>
                  <p className="text-gray-400 text-sm">Service Area: Gauteng & Surrounding</p>
               </div>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="p-10 md:p-12 bg-white rounded-4xl shadow-2xl shadow-blue-900/5 border border-gray-100 relative overflow-hidden"
          >
            {/* Form Background Accent */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-brand-red/5 -translate-y-1/2 translate-x-1/2 rounded-full blur-2xl"></div>

            <h3 className="text-3xl font-display font-bold text-gray-900 mb-2">Request a Quote</h3>
            <p className="text-gray-500 mb-8">Fill in the form and we'll get back to you shortly.</p>

            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Full Name</label>
                  <input
                    type="text"
                    className="w-full bg-slate-50 border border-gray-100 rounded-xl px-5 py-4 focus:ring-2 focus:ring-brand-blue outline-none transition-all"
                    placeholder="John Doe"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Phone Number</label>
                  <input
                    type="tel"
                    className="w-full bg-slate-50 border border-gray-100 rounded-xl px-5 py-4 focus:ring-2 focus:ring-brand-blue outline-none transition-all"
                    placeholder="084 123 4567"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Service Required</label>
                <select className="w-full bg-slate-50 border border-gray-100 rounded-xl px-5 py-4 focus:ring-2 focus:ring-brand-blue outline-none transition-all appearance-none cursor-pointer">
                  <option>Air Conditioning Installation</option>
                  <option>Air Conditioning Repair</option>
                  <option>Commercial Refrigeration</option>
                  <option>Ventilation Systems</option>
                  <option>Maintenance & Servicing</option>
                  <option>Other Enquiry</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Message</label>
                <textarea
                  className="w-full bg-slate-50 border border-gray-100 rounded-xl px-5 py-4 focus:ring-2 focus:ring-brand-blue outline-none transition-all h-32 resize-none"
                  placeholder="How can we help you?"
                ></textarea>
              </div>

              <button className="w-full bg-brand-blue text-white py-5 rounded-2xl font-bold flex items-center justify-center gap-3 hover:bg-blue-700 transition-all shadow-xl hover:shadow-blue-500/30 text-lg active:scale-[0.98] border-b-4 border-brand-red/30">
                Send Request
                <Send size={20} />
              </button>
              
              <p className="text-center text-xs text-gray-400 mt-4">
                By clicking "Send Request", you agree to our privacy policy.
              </p>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
