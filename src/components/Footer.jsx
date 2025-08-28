import { NAV_LINKS, SOCIAL_LINKS } from '../utils/constants';
import { Link } from 'react-router-dom';
import { Facebook, Camera, MessageCircle, Building, Globe } from 'lucide-react'; // Using available Lucide icons

/**
 * @typedef {Object} IconMap
 * @property {React.ElementType} Facebook
 * @property {React.ElementType} Camera
 * @property {React.ElementType} MessageCircle
 * @property {React.ElementType} Building
 * @property {React.ElementType} Globe
 */

/**
 * Map icon names to Lucide React components.
 * @type {IconMap}
 */
const ICON_MAP = {
  Facebook: Facebook,
  Camera: Camera, // Used for Instagram placeholder
  MessageCircle: MessageCircle, // Used for Twitter placeholder
  Building: Building, // Used for LinkedIn placeholder
  Globe: Globe, // Generic website/social icon
};

/**
 * Footer component for the website.
 */
const Footer = () => {
  return (
    <footer className="bg-celana-dark text-celana-light py-10">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Brand Info */}
        <div>
          <h3 className="text-xl font-bold text-white mb-4">Celana Panjang</h3>
          <p className="text-sm text-gray-300">
            Kualitas dan Gaya dalam Setiap Jahitan. Kami berkomitmen untuk menyediakan celana panjang terbaik untuk Anda.
          </p>
        </div>

        {/* Navigation Links */}
        <div>
          <h4 className="text-lg font-semibold text-white mb-4">Quick Links</h4>
          <ul className="space-y-2">
            {NAV_LINKS.map((link) => (
              <li key={link.name}>
                <Link
                  to={link.path}
                  className="text-gray-300 hover:text-celana-accent transition-colors duration-200 text-sm"
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Social Media & Contact */}
        <div>
          <h4 className="text-lg font-semibold text-white mb-4">Connect With Us</h4>
          <div className="flex space-x-4 mb-4">
            {SOCIAL_LINKS.map((social) => {
              const IconComponent = ICON_MAP[social.icon];
              return IconComponent ? (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-300 hover:text-celana-accent transition-colors duration-200"
                  aria-label={social.name}
                >
                  <IconComponent size={24} />
                </a>
              ) : null;
            })}
          </div>
          <p className="text-sm text-gray-300">
            Email: info@celanapanjang.com<br />
            Phone: +62 812 3456 7890<br />
            Address: Jl. Fashion No. 123, Jakarta
          </p>
        </div>
      </div>
      <div className="mt-8 pt-8 border-t border-gray-700 text-center text-sm text-gray-400">
        &copy; {new Date().getFullYear()} Celana Panjang. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;