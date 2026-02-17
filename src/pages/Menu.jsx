import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Hero from '../components/Hero';
import MenuCard from '../components/MenuCard';
import { menuCategories, menuItems } from '../data/menuData';
import './Menu.css';

const Menu = () => {
  const [activeCategory, setActiveCategory] = useState('starters');
  const categoryRefs = useRef({});

  useEffect(() => {
    // Smooth scroll to category on tab click
    if (categoryRefs.current[activeCategory]) {
      const element = categoryRefs.current[activeCategory];
      const offset = 150; // Account for fixed header and tabs
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  }, [activeCategory]);

  const chefSelections = Object.values(menuItems)
    .flat()
    .filter((item) => item.featured);

  return (
    <main className="menu-page">
      <Hero
        title="Our Menu"
        subtitle="Culinary Artistry"
        image="https://images.unsplash.com/photo-1559339352-11d035aa65de?w=1920"
        height="medium"
      />

      {/* Category Tabs */}
      <nav className="menu-nav">
        <div className="container">
          <div className="menu-tabs">
            {menuCategories.map((category) => (
              <button
                key={category.id}
                className={`menu-tab ${activeCategory === category.id ? 'active' : ''}`}
                onClick={() => setActiveCategory(category.id)}
              >
                {category.name}
                {activeCategory === category.id && (
                  <motion.div
                    className="tab-indicator"
                    layoutId="tabIndicator"
                    transition={{ duration: 0.3 }}
                  />
                )}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* Chef's Selection */}
      <section className="section chef-selection">
        <div className="container">
          <motion.div
            className="section-header"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="section-subtitle">Recommended</span>
            <h2>Chef's Selection</h2>
            <p className="section-description">
              Our most celebrated creations, personally curated by Chef Tanaka
            </p>
          </motion.div>

          <div className="chef-selection-grid">
            {chefSelections.map((item, index) => (
              <MenuCard key={item.id} item={item} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Menu Categories */}
      <section className="section menu-items-section">
        <div className="container">
          {menuCategories.map((category) => (
            <div
              key={category.id}
              ref={(el) => (categoryRefs.current[category.id] = el)}
              className="menu-category"
            >
              <motion.h2
                className="category-title"
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
              >
                {category.name}
              </motion.h2>

              <div className="menu-grid">
                <AnimatePresence mode="wait">
                  {menuItems[category.id].map((item, index) => (
                    <MenuCard key={item.id} item={item} index={index} />
                  ))}
                </AnimatePresence>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Dietary Note */}
      <section className="dietary-note">
        <div className="container">
          <motion.div
            className="dietary-content"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h3>Dietary Information</h3>
            <div className="dietary-legend">
              <span><strong>V</strong> Vegetarian</span>
              <span><strong>VG</strong> Vegan</span>
              <span><strong>GF</strong> Gluten Free</span>
            </div>
            <p>
              Please inform your server of any allergies or dietary requirements.
              Our kitchen is happy to accommodate modifications where possible.
            </p>
          </motion.div>
        </div>
      </section>
    </main>
  );
};

export default Menu;
