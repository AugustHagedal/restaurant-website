import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import './Hero.css';

const Hero = ({
  title,
  subtitle,
  image,
  ctaText,
  ctaLink,
  overlay = true,
  height = 'full',
  align = 'center'
}) => {
  return (
    <section className={`hero hero-${height} hero-${align}`}>
      <div className="hero-image-container">
        <motion.div
          className="hero-image"
          style={{ backgroundImage: `url(${image})` }}
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.5, ease: 'easeOut' }}
        />
        {overlay && <div className="hero-overlay" />}
      </div>

      <div className="hero-content container">
        <motion.div
          className="hero-text"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          {subtitle && (
            <motion.span
              className="hero-subtitle"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
            >
              {subtitle}
            </motion.span>
          )}
          <motion.h1
            className="hero-title"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }}
          >
            {title}
          </motion.h1>
          {ctaText && ctaLink && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.9 }}
            >
              <Link to={ctaLink} className="btn btn-primary hero-cta">
                {ctaText}
              </Link>
            </motion.div>
          )}
        </motion.div>
      </div>

      <motion.div
        className="scroll-indicator"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.6 }}
      >
        <div className="scroll-line" />
      </motion.div>
    </section>
  );
};

export default Hero;
