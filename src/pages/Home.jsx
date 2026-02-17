import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import Hero from '../components/Hero';
import MenuCard from '../components/MenuCard';
import { signatureDishes, testimonials } from '../data/menuData';
import './Home.css';

const Home = () => {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <main className="home">
      <Hero
        title="Where East Meets West"
        subtitle="Modern Fusion Cuisine"
        image="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1920"
        ctaText="Reserve a Table"
        ctaLink="/contact"
      />

      {/* Featured Dishes */}
      <section className="section featured-section">
        <div className="container">
          <motion.div
            className="section-header"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="section-subtitle">Culinary Excellence</span>
            <h2>Signature Creations</h2>
            <p className="section-description">
              Experience the artistry of our kitchen through dishes that tell a story
            </p>
          </motion.div>

          <div className="featured-grid">
            {signatureDishes.map((dish, index) => (
              <MenuCard key={dish.id} item={dish} index={index} />
            ))}
          </div>

          <motion.div
            className="section-cta"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
          >
            <Link to="/menu" className="btn btn-outline">
              Explore Full Menu
            </Link>
          </motion.div>
        </div>
      </section>

      {/* About Teaser */}
      <section className="section about-teaser">
        <div className="container">
          <div className="about-teaser-grid">
            <motion.div
              className="about-teaser-image"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <img
                src="https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf?w=800"
                alt="Chef preparing dish"
              />
            </motion.div>

            <motion.div
              className="about-teaser-content"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <span className="section-subtitle">Our Philosophy</span>
              <h2>A Journey of Flavors</h2>
              <p>
                At KŌRA, we believe that the finest cuisine transcends borders. Our
                kitchen is where centuries-old Asian traditions meet refined European
                techniques, creating dishes that honor both heritages while forging
                something entirely new.
              </p>
              <p>
                Every ingredient is thoughtfully sourced, every technique meticulously
                executed, and every plate designed to take you on an unforgettable
                culinary journey.
              </p>
              <Link to="/about" className="btn btn-outline">
                Our Story
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section testimonials-section">
        <div className="container">
          <motion.div
            className="section-header"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="section-subtitle">Guest Experiences</span>
            <h2>Words of Praise</h2>
          </motion.div>

          <div className="testimonials-carousel">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.id}
                className={`testimonial-card ${index === currentTestimonial ? 'active' : ''}`}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{
                  opacity: index === currentTestimonial ? 1 : 0,
                  scale: index === currentTestimonial ? 1 : 0.95,
                  display: index === currentTestimonial ? 'block' : 'none',
                }}
                transition={{ duration: 0.5 }}
              >
                <blockquote>
                  <p>"{testimonial.text}"</p>
                  <footer>
                    <img src={testimonial.image} alt={testimonial.author} />
                    <div>
                      <cite>{testimonial.author}</cite>
                      <span>{testimonial.title}</span>
                    </div>
                  </footer>
                </blockquote>
              </motion.div>
            ))}

            <div className="testimonial-dots">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  className={`dot ${index === currentTestimonial ? 'active' : ''}`}
                  onClick={() => setCurrentTestimonial(index)}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section cta-section">
        <motion.div
          className="cta-background"
          style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1920)',
          }}
          initial={{ scale: 1.1 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5 }}
        />
        <div className="cta-overlay" />
        <div className="container">
          <motion.div
            className="cta-content"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2>Begin Your Culinary Journey</h2>
            <p>
              Reserve your table and discover why KŌRA has become one of the city's
              most celebrated dining destinations.
            </p>
            <Link to="/contact" className="btn btn-primary">
              Make a Reservation
            </Link>
          </motion.div>
        </div>
      </section>
    </main>
  );
};

export default Home;
