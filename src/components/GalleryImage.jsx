import { motion } from 'framer-motion';

/**
 * @typedef {Object} GalleryImageProps
 * @property {string} src - Image source URL.
 * @property {string} alt - Alt text for the image.
 * @property {number} [delay=0] - Animation delay for Framer Motion.
 * @property {() => void} [onClick] - Click handler for the image.
 */

/**
 * Gallery image component with lazy loading and animations.
 * @param {GalleryImageProps} props
 */
const GalleryImage = ({ src, alt, delay = 0, onClick }) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, delay: delay }}
      className="relative group overflow-hidden rounded-lg shadow-lg cursor-pointer"
      onClick={onClick}
    >
      <img
        src={src}
        alt={alt}
        className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-110"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-celana-dark bg-opacity-50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <p className="text-white text-lg font-semibold text-center px-4">{alt}</p>
      </div>
    </motion.div>
  );
};

export default GalleryImage;