import { motion } from 'framer-motion';

/**
 * @typedef {Object} CardProps
 * @property {React.ReactNode} children - The content of the card.
 * @property {string} [className=''] - Additional CSS classes.
 * @property {number} [delay=0] - Animation delay for Framer Motion.
 */

/**
 * Reusable Card component with optional Framer Motion animation.
 * @param {CardProps} props
 */
const Card = ({ children, className = '', delay = 0 }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, delay: delay }}
      className={`bg-white rounded-lg shadow-md p-6 ${className}`}
    >
      {children}
    </motion.div>
  );
};

export default Card;