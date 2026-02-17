import { motion } from 'framer-motion';
import './MenuCard.css';

const dietaryLabels = {
  V: { label: 'V', title: 'Vegetarian' },
  VG: { label: 'VG', title: 'Vegan' },
  GF: { label: 'GF', title: 'Gluten Free' },
};

const MenuCard = ({ item, index }) => {
  return (
    <motion.article
      className={`menu-card ${item.featured ? 'featured' : ''}`}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <div className="menu-card-image-container">
        <motion.img
          src={item.image}
          alt={item.name}
          className="menu-card-image"
          whileHover={{ scale: 1.1 }}
          transition={{ duration: 0.4 }}
        />
        {item.featured && <span className="featured-badge">Chef's Selection</span>}
      </div>

      <div className="menu-card-content">
        <div className="menu-card-header">
          <h3 className="menu-card-name">{item.name}</h3>
          <span className="menu-card-price">${item.price}</span>
        </div>

        <p className="menu-card-description">{item.description}</p>

        {item.dietary && item.dietary.length > 0 && (
          <div className="menu-card-dietary">
            {item.dietary.map((tag) => (
              <span
                key={tag}
                className="dietary-tag"
                title={dietaryLabels[tag]?.title}
              >
                {dietaryLabels[tag]?.label}
              </span>
            ))}
          </div>
        )}
      </div>
    </motion.article>
  );
};

export default MenuCard;
