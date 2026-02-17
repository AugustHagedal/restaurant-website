import { motion } from 'framer-motion';
import './TeamCard.css';

const TeamCard = ({ member, index }) => {
  return (
    <motion.article
      className="team-card"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay: index * 0.15 }}
    >
      <div className="team-card-image-container">
        <motion.img
          src={member.image}
          alt={member.name}
          className="team-card-image"
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.4 }}
        />
      </div>

      <div className="team-card-content">
        <h3 className="team-card-name">{member.name}</h3>
        <span className="team-card-role">{member.role}</span>
        <p className="team-card-bio">{member.bio}</p>
      </div>
    </motion.article>
  );
};

export default TeamCard;
