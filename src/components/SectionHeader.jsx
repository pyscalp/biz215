import { motion } from 'framer-motion';

/**
 * @typedef {Object} SectionHeaderProps
 * @property {string} title - The main title of the section.
 * @property {string} [subtitle] - An optional subtitle.
 * @property {string} [className=''] - Additional CSS classes for the container.
 */

/**
 * Reusable component for section headers.
 * @param {SectionHeaderProps} props
 */
const SectionHeader = ({ title, subtitle, className = '' }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.6 }}
      className={`text-center mb-12 ${className}`}
    >
      {subtitle && (
        <p className="text-celana-accent text-lg font-semibold mb-2">
          {subtitle}
        </p>
      )}
      <h2 className="text-4xl md:text-5xl font-bold text-celana-dark leading-tight">
        {title}
      </h2>
    </motion.div>
  );
};

export default SectionHeader;