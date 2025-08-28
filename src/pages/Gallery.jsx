import { useState } from 'react';
import SectionHeader from '../components/SectionHeader';
import GalleryImage from '../components/GalleryImage';
import Button from '../components/Button';
import { GALLERY_IMAGES } from '../utils/constants';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

/**
 * Gallery page component.
 */
const Gallery = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentImage, setCurrentImage] = useState(null);

  const categories = ['All', ...new Set(GALLERY_IMAGES.map(img => img.category))];

  const filteredImages = selectedCategory === 'All'
    ? GALLERY_IMAGES
    : GALLERY_IMAGES.filter(img => img.category === selectedCategory);

  const openLightbox = (image) => {
    setCurrentImage(image);
    setLightboxOpen(true);
    if (typeof document !== 'undefined') {
      document.body.style.overflow = 'hidden'; // Prevent scrolling
    }
  };

  const closeLightbox = () => {
    setLightboxOpen(false);
    setCurrentImage(null);
    if (typeof document !== 'undefined') {
      document.body.style.overflow = ''; // Restore scrolling
    }
  };

  return (
    <div className="pt-16 pb-12">
      {/* Hero Banner */}
      <motion.section
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="bg-gradient-to-r from-celana-dark to-celana-text text-white py-20 text-center"
      >
        <div className="container mx-auto px-4">
          <h1 className="text-5xl font-bold mb-4">Galeri Kami</h1>
          <p className="text-xl max-w-2xl mx-auto">
            Jelajahi Koleksi Celana Panjang Terbaik Kami
          </p>
        </div>
      </motion.section>

      <section className="container mx-auto px-4 py-16">
        <SectionHeader
          subtitle="Portofolio"
          title="Inspirasi Gaya"
        />

        {/* Categories Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          {categories.map((category) => (
            <Button
              key={category}
              variant={selectedCategory === category ? 'primary' : 'outline'}
              onClick={() => setSelectedCategory(category)}
              size="sm"
            >
              {category}
            </Button>
          ))}
        </motion.div>

        {/* Image Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {filteredImages.map((image, index) => (
            <GalleryImage
              key={index}
              src={image.src}
              alt={image.alt}
              delay={index * 0.1}
              onClick={() => openLightbox(image)}
            />
          ))}
        </div>
      </section>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxOpen && currentImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-[9999] p-4"
            onClick={closeLightbox}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="relative max-w-4xl max-h-[90vh] w-full bg-white rounded-lg overflow-hidden"
              onClick={(e) => e.stopPropagation()} // Prevent closing when clicking on image
            >
              <button
                onClick={closeLightbox}
                className="absolute top-4 right-4 text-white bg-gray-800 rounded-full p-2 hover:bg-gray-700 transition-colors z-10"
                aria-label="Close lightbox"
              >
                <X size={24} />
              </button>
              <img
                src={currentImage.src}
                alt={currentImage.alt}
                className="w-full h-full object-contain"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-4 text-white text-center">
                <p className="text-lg font-semibold">{currentImage.alt}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Gallery;