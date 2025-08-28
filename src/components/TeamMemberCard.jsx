import Card from './Card';
import { User } from 'lucide-react'; // Using User icon for team members

/**
 * @typedef {Object} TeamMemberCardProps
 * @property {string} name - The name of the team member.
 * @property {string} role - The role of the team member.
 * @property {string} bio - A short biography of the team member.
 * @property {string} [image] - Optional image URL for the team member.
 * @property {number} [delay=0] - Animation delay for Framer Motion.
 */

/**
 * Team member card component.
 * @param {TeamMemberCardProps} props
 */
const TeamMemberCard = ({ name, role, bio, image, delay = 0 }) => {
  return (
    <Card delay={delay} className="flex flex-col items-center text-center p-6">
      {image ? (
        <img
          src={image}
          alt={name}
          className="w-24 h-24 rounded-full object-cover mb-4 border-4 border-celana-accent"
          loading="lazy"
        />
      ) : (
        <div className="w-24 h-24 rounded-full bg-gray-200 flex items-center justify-center mb-4 border-4 border-celana-accent">
          <User size={48} className="text-gray-500" />
        </div>
      )}
      <h3 className="text-xl font-semibold text-celana-dark mb-1">{name}</h3>
      <p className="text-celana-accent text-sm mb-3">{role}</p>
      <p className="text-gray-600 text-sm">{bio}</p>
    </Card>
  );
};

export default TeamMemberCard;