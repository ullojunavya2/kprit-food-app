
import React from 'react';
import './Aboutus.css';

function Aboutus() {
  const features = [
    {
      icon: '🥬',
      title: 'Fresh Quality',
      description: 'Carefully selected vegetables and food products to bring freshness to your table.'
    },
    {
      icon: '💰',
      title: 'Affordable Prices',
      description: 'Enjoy quality groceries and fresh food at prices that fit your budget.'
    },
    {
      icon: '🚚',
      title: 'Quick Delivery',
      description: 'Get your favourite products delivered conveniently to your doorstep.'
    },
    {
      icon: '❤️',
      title: 'Customer First',
      description: 'Your satisfaction, trust and shopping experience always come first.'
    }
  ];

  return (
    <div className="about-page">

      {/* Navbar */}
      <nav className="about-navbar">
        <a href="/" className="about-logo">🥗 FreshMart</a>

        <div className="about-nav-links">
          <a href="/">Home</a>
          <a href="/veg">Vegetables</a>
          <a href="/nonveg">Non-Veg</a>
          <a href="/about" className="active">About Us</a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="about-hero">
        <div className="about-hero-overlay">
          <span className="about-tagline">FRESHNESS YOU CAN TRUST</span>
          <h1>About FreshMart</h1>
          <p>Bringing freshness, quality and happiness to every home.</p>
          <a href="/veg" className="about-hero-btn">Explore Our Products</a>
        </div>
      </section>

      {/* Who We Are */}
      <section className="about-content">
        <div className="about-image">
          <img
            src="https://images.unsplash.com/photo-1542838132-92c53300491e?w=1000"
            alt="Fresh vegetables at FreshMart"
          />
          <div className="about-image-label">
            <span>🌱</span>
            <div>
              <strong>Fresh Every Day</strong>
              <small>Quality you can count on</small>
            </div>
          </div>
        </div>

        <div className="about-text">
          <span className="about-small-heading">GET TO KNOW US</span>
          <h2>Making Fresh Food Accessible to Everyone</h2>

          <p>
            Welcome to FreshMart, your trusted destination for fresh
            vegetables, quality meat and seafood. We are passionate
            about making everyday grocery shopping simple, convenient
            and enjoyable.
          </p>

          <p>
            We believe that good food is the foundation of a healthy
            lifestyle. That is why we focus on product quality,
            freshness, affordability and customer satisfaction.
          </p>

          <p>
            From everyday essentials to fresh food choices, FreshMart
            aims to make quality products accessible for every family.
          </p>

          <a href="/veg" className="about-text-btn">Discover FreshMart →</a>
        </div>
      </section>

      {/* Mission and Vision */}
      <section className="about-mission-section">
        <div className="about-section-heading">
          <span>WHAT DRIVES US</span>
          <h2>Our Purpose & Direction</h2>
          <p>Everything we do is guided by our commitment to freshness and trust.</p>
        </div>

        <div className="about-mission">
          <div className="mission-card">
            <div className="mission-icon">🎯</div>
            <h2>Our Mission</h2>
            <p>
              To provide fresh, healthy and quality food products at
              affordable prices while making grocery shopping easier
              and more convenient for everyone.
            </p>
          </div>

          <div className="mission-card vision-card">
            <div className="mission-icon">🌟</div>
            <h2>Our Vision</h2>
            <p>
              To become a trusted destination for fresh food by
              delivering excellent products, reliable service and
              a better shopping experience.
            </p>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="about-why">
        <div className="about-section-heading">
          <span>THE FRESHMART ADVANTAGE</span>
          <h2>Why Choose FreshMart?</h2>
          <p>We bring together quality, convenience and value in one place.</p>
        </div>

        <div className="about-features">
          {features.map((feature, index) => (
            <div className="about-feature-card" key={index}>
              <div className="feature-icon">{feature.icon}</div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section className="about-contact">
        <div className="contact-content">
          <span>WE ARE HERE TO HELP</span>
          <h2>Let's Stay Connected!</h2>
          <p>
            Have a question or need assistance? Our team would love
            to hear from you. Get in touch with us.
          </p>

          <div className="contact-details">
            <div>
              <span>✉️</span>
              <p>support@freshmart.com</p>
            </div>

            <div>
              <span>📞</span>
              <p>+91 9876543210</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="about-footer">
        <h2>🥗 FreshMart</h2>
        <p>Fresh Choices. Healthy Living. Happy Shopping.</p>

        <div className="about-footer-links">
          <a href="/">Home</a>
          <a href="/veg">Vegetables</a>
          <a href="/nonveg">Non-Veg</a>
          <a href="/about">About Us</a>
        </div>

        <div className="about-footer-bottom">
          © 2026 FreshMart. All Rights Reserved.
        </div>
      </footer>

    </div>
  );
}

export default Aboutus;
