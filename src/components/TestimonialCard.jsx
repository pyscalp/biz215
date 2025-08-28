import Card from './Card';
import { Quote } from 'lucide-react'; // Using Quote icon for testimonials

/**
 * @typedef {Object} TestimonialCardProps
 * @property {string} quote - The testimonial quote.
 * @property {string} author - The author of the testimonial.
 * @property {string} position - The position or role of the author.
 * @property {number} [delay=0] - Animation delay for Framer Motion.
 */

/**
 * Testimonial card component.
 * @param {TestimonialCardProps} props
 */
const TestimonialCard = ({ quote, author, position, delay = 0 }) => {
  return (
    <Card delay={delay} className="flex flex-col items-center text-center p-6">
      <Quote size={48} className="text-celana-accent mb-4" />
      <p className="text-gray-700 italic mb-4">"{quote}"</p>
      <div className="font-semibold text-celana-dark">{author}</div>
      <div className="text-sm text-gray-500">{position}</div>
    </Card>
  );
};

export default TestimonialCard;