import { motion } from 'motion/react';
import Gallery from '../components/Gallery';

export default function GalleryPage() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-32 pb-24"
    >
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-display font-bold text-gray-900 mb-6 tracking-tight">
            Our Portfolio
          </h1>
          <p className="text-xl text-gray-600 leading-relaxed">
            A showcase of our high-quality installations and maintenance projects across various categories.
          </p>
        </div>
        <Gallery />
      </div>
    </motion.div>
  );
}
