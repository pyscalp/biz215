import { motion } from 'framer-motion';

/**
 * @typedef {Object} ButtonProps
 * @property {string} [variant='primary'] - The button style variant.
 * @property {string} [size='md'] - The button size.
 * @property {string} [className=''] - Additional CSS classes.
 * @property {React.ReactNode} children - The content of the button.
 * @property {() => void} [onClick] - Click handler.
 * @property {string} [type='button'] - Button type (button, submit, reset).
 * @property {boolean} [disabled=false] - Whether the button is disabled.
 */

/**
 * Reusable Button component with Framer Motion animations.
 * @param {ButtonProps} props
 */
const Button = ({ variant = 'primary', size = 'md', className = '', children, onClick, type = 'button', disabled = false }) => {
  const baseStyles = 'font-semibold rounded-md transition-all duration-300 ease-in-out focus:outline-none focus:ring-2 focus:ring-offset-2';

  const variantStyles = {
    primary: 'bg-celana-accent text-white hover:bg-green-700 focus:ring-celana-accent',
    secondary: 'bg-celana-dark text-white hover:bg-gray-700 focus:ring-celana-dark',
    outline: 'bg-transparent border-2 border-celana-accent text-celana-accent hover:bg-celana-accent hover:text-white focus:ring-celana-accent',
    text: 'bg-transparent text-celana-accent hover:underline',
  };

  const sizeStyles = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-5 py-2.5 text-base',
    lg: 'px-7 py-3.5 text-lg',
  };

  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className={`${baseStyles} ${variantStyles[variant]} ${sizeStyles[size]} ${className} ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
      onClick={onClick}
      type={type}
      disabled={disabled}
    >
      {children}
    </motion.button>
  );
};

export default Button;