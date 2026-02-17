import { motion } from 'framer-motion';
import Hero from '../components/Hero';
import TeamCard from '../components/TeamCard';
import { teamMembers } from '../data/menuData';
import './About.css';

const values = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
      </svg>
    ),
    title: 'Fresh & Seasonal',
    description: 'We source the finest ingredients at their peak, working closely with local farmers and trusted suppliers.',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
        <circle cx="12" cy="10" r="3" />
      </svg>
    ),
    title: 'Locally Rooted',
    description: 'From farm to table, we champion regional producers while honoring global culinary traditions.',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
      </svg>
    ),
    title: 'Creative Excellence',
    description: 'Every dish is a canvas where innovation meets tradition, creating memorable culinary experiences.',
  },
];

const timeline = [
  {
    year: '2015',
    title: 'The Vision',
    description: 'Chef Hiroshi Tanaka envisions a restaurant where Asian precision meets European elegance.',
  },
  {
    year: '2017',
    title: 'KŌRA Opens',
    description: 'Our doors open in the heart of the city, introducing a new philosophy of fusion cuisine.',
  },
  {
    year: '2019',
    title: 'First Star',
    description: 'KŌRA receives its first Michelin star, recognition of our commitment to excellence.',
  },
  {
    year: '2023',
    title: 'Continued Evolution',
    description: 'We continue to push boundaries, staying true to our roots while embracing innovation.',
  },
];

const About = () => {
  return (
    <main className="about-page">
      <Hero
        title="Our Story"
        subtitle="The KŌRA Journey"
        image="https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=1920"
        height="medium"
      />

      {/* Story Section */}
      <section className="section story-section">
        <div className="container">
          <div className="story-grid">
            <motion.div
              className="story-content"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <span className="section-subtitle">Our Philosophy</span>
              <h2>The Art of Fusion</h2>
              <p>
                KŌRA — meaning "shell" in Japanese — represents our belief that the
                most extraordinary creations emerge when diverse elements come together.
                Like a shell shaped by countless waves, our cuisine is formed by the
                convergence of Eastern and Western traditions.
              </p>
              <p>
                Founded by Chef Hiroshi Tanaka after two decades spanning Tokyo's
                finest kaiseki restaurants and Paris's legendary kitchens, KŌRA
                represents a culmination of his life's work: a place where the
                precision of Japanese technique meets the soul of French cuisine.
              </p>
              <p>
                Every dish we create tells a story of cultural harmony, where umami
                depth meets classical sauces, where the aesthetics of minimalism
                embrace the richness of European tradition.
              </p>
            </motion.div>

            <motion.div
              className="story-images"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="story-image story-image-1">
                <img
                  src="https://images.unsplash.com/photo-1551218808-94e220e084d2?w=600"
                  alt="Chef plating a dish"
                />
              </div>
              <div className="story-image story-image-2">
                <img
                  src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600"
                  alt="Elegant dish presentation"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="section timeline-section">
        <div className="container">
          <motion.div
            className="section-header"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="section-subtitle">Our Journey</span>
            <h2>Milestones</h2>
          </motion.div>

          <div className="timeline">
            {timeline.map((item, index) => (
              <motion.div
                key={item.year}
                className="timeline-item"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
              >
                <span className="timeline-year">{item.year}</span>
                <div className="timeline-content">
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section values-section">
        <div className="container">
          <motion.div
            className="section-header"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="section-subtitle">What We Believe</span>
            <h2>Our Values</h2>
          </motion.div>

          <div className="values-grid">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                className="value-card"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
              >
                <div className="value-icon">{value.icon}</div>
                <h3>{value.title}</h3>
                <p>{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="section team-section">
        <div className="container">
          <motion.div
            className="section-header"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="section-subtitle">The Faces Behind KŌRA</span>
            <h2>Our Team</h2>
          </motion.div>

          <div className="team-grid">
            {teamMembers.map((member, index) => (
              <TeamCard key={member.id} member={member} index={index} />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};

export default About;
