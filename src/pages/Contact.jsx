import { motion } from 'framer-motion';
import Hero from '../components/Hero';
import ContactForm from '../components/ContactForm';
import './Contact.css';

const Contact = () => {
  return (
    <main className="contact-page">
      <Hero
        title="Contact Us"
        subtitle="Reservations & Inquiries"
        image="https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?w=1920"
        height="medium"
      />

      <section className="section contact-section">
        <div className="container">
          <div className="contact-grid">
            {/* Contact Form */}
            <motion.div
              className="contact-form-container"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <span className="section-subtitle">Make a Reservation</span>
              <h2>Book Your Table</h2>
              <p className="contact-intro">
                For reservations, please complete the form below or call us directly.
                We recommend booking at least one week in advance for weekend dining.
              </p>
              <ContactForm />
            </motion.div>

            {/* Contact Info */}
            <motion.div
              className="contact-info"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              {/* Location */}
              <div className="info-card">
                <div className="info-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                </div>
                <div className="info-content">
                  <h3>Location</h3>
                  <p>142 Fusion Avenue</p>
                  <p>New York, NY 10012</p>
                  <a
                    href="https://maps.google.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="info-link"
                  >
                    Get Directions
                  </a>
                </div>
              </div>

              {/* Contact */}
              <div className="info-card">
                <div className="info-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z" />
                  </svg>
                </div>
                <div className="info-content">
                  <h3>Contact</h3>
                  <p>
                    <a href="tel:+12125550134">+1 (212) 555-0134</a>
                  </p>
                  <p>
                    <a href="mailto:hello@korarestaurant.com">hello@korarestaurant.com</a>
                  </p>
                </div>
              </div>

              {/* Hours */}
              <div className="info-card">
                <div className="info-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <circle cx="12" cy="12" r="10" />
                    <polyline points="12 6 12 12 16 14" />
                  </svg>
                </div>
                <div className="info-content">
                  <h3>Hours</h3>
                  <div className="hours-grid">
                    <span>Tuesday - Thursday</span>
                    <span>5:30 PM - 10:00 PM</span>
                    <span>Friday - Saturday</span>
                    <span>5:30 PM - 11:00 PM</span>
                    <span>Sunday</span>
                    <span>5:00 PM - 9:00 PM</span>
                    <span>Monday</span>
                    <span className="closed">Closed</span>
                  </div>
                </div>
              </div>

              {/* Private Dining */}
              <div className="info-card highlight">
                <div className="info-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                  </svg>
                </div>
                <div className="info-content">
                  <h3>Private Dining</h3>
                  <p>
                    Our private dining room accommodates up to 16 guests for intimate
                    celebrations and corporate events.
                  </p>
                  <a href="mailto:events@korarestaurant.com" className="info-link">
                    Inquire About Events
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="map-section">
        <motion.div
          className="map-container"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="map-placeholder">
            <div className="map-overlay">
              <span className="map-pin">
                <svg viewBox="0 0 24 24" fill="currentColor" width="32" height="32">
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
                </svg>
              </span>
              <h3>KŌRA Restaurant</h3>
              <p>142 Fusion Avenue, New York, NY 10012</p>
            </div>
          </div>
        </motion.div>
      </section>
    </main>
  );
};

export default Contact;
