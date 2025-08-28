import Card from './Card';
import { Package, Check, Settings, Truck, Heart, Users, Image } from 'lucide-react';

/**
 * @typedef {Object} IconMap
 * @property {React.ElementType} Package
 * @property {React.ElementType} Check
 * @property {React.ElementType} Settings
 * @property {React.ElementType} Truck
 * @property {React.ElementType} Heart
 * @property {React.ElementType} Users
 * @property {React.ElementType} Image
 */

/**
 * Map icon names to Lucide React components.
 * @type {IconMap}
 */
const ICON_MAP = {
  Package: Package,
  Check: Check,
  Settings: Settings, // Used for 'Ruler' concept
  Truck: Truck,
  Heart: Heart,
  Users: Users,
  Image: Image,
};

/**
 * @typedef {Object} ServiceCardProps
 * @property {string} title - The title of the service.
 * @property {string} description - The description of the service.
 * @property {string} icon - The name of the Lucide icon to display.
 * @property {number} [delay=0] - Animation delay for Framer Motion.
 */

/**
 * Service card component.
 * @param {ServiceCardProps} props
 */
const ServiceCard = ({ title, description, icon, delay = 0 }) => {
  const IconComponent = ICON_MAP[icon];

  return (
    <Card delay={delay} className="flex flex-col items-center text-center p-6">
      {IconComponent && (
        <div className="mb-4 p-3 bg-celana-accent rounded-full text-white">
          <IconComponent size={36} />
        </div>
      )}
      <h3 className="text-xl font-semibold text-celana-dark mb-3">{title}</h3>
      <p className="text-gray-600">{description}</p>
    </Card>
  );
};

export default ServiceCard;