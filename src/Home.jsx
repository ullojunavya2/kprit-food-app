
import React from 'react';
import './Home.css';

function Home() {
  return (
    <div className="home-page">

      {/* Navbar */}
      <nav className="home-navbar">
        <a href="/" className="brand">
          🥗 Fresh<span>Mart</span>
        </a>

        <div className="home-links">
          <a href="/" className="active">Home</a>
          <a href="/veg">Vegetables</a>
          <a href="/nonveg">Non-Veg</a>
          <a href="/about">About Us</a>
        </div>

        <a href="/veg" className="nav-btn">Shop Now</a>
      </nav>

      {/* Hero Section */}
      <section className="home-hero">
        <div className="hero-content">
          <span className="hero-tag">FRESHNESS DELIVERED DAILY</span>

          <h1>
            Eat Fresh.<br />
            Live <span>Healthy.</span>
          </h1>

          <p>
            Discover farm-fresh vegetables, premium quality meat
            and seafood. Freshness and quality delivered right
            to your doorstep.
          </p>

          <div className="hero-buttons">
            <a href="/veg" className="home-btn">
              Explore Products →
            </a>
            <a href="/about" className="secondary-btn">
              Know More
            </a>
          </div>

          <div className="hero-info">
            <div>
              <strong>100%</strong>
              <small>Fresh Quality</small>
            </div>
            <div>
              <strong>Daily</strong>
              <small>Fresh Products</small>
            </div>
            <div>
              <strong>Fast</strong>
              <small>Home Delivery</small>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="home-categories">
        <div className="section-heading">
          <span>OUR COLLECTION</span>
          <h1>Explore Our Categories</h1>
          <p>Everything fresh, carefully selected for you.</p>
        </div>

        <div className="category-container">

          <div className="category-card">
            <div className="category-image">
              <img
                src="https://images.unsplash.com/photo-1540420773420-3366772f4999?w=800"
                alt="Fresh vegetables"
              />
              <span className="category-label">FRESH & NATURAL</span>
            </div>

            <div className="category-details">
              <h2>🥦 Fresh Vegetables</h2>
              <p>
                Nutritious, farm-fresh vegetables selected
                to bring healthy goodness to your table.
              </p>
              <a href="/veg">Explore Vegetables →</a>
            </div>
          </div>

          <div className="category-card">
            <div className="category-image">
              <img
                src="https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=800"
                alt="Fresh non vegetarian food"
              />
              <span className="category-label">PREMIUM QUALITY</span>
            </div>

            <div className="category-details">
              <h2>🍗 Non-Veg Foods</h2>
              <p>
                Enjoy carefully selected quality meat and
                seafood for delicious everyday meals.
              </p>
              <a href="/nonveg">Explore Non-Veg →</a>
            </div>
          </div>

        </div>
      </section>

      {/* Offer Section */}
      <section className="home-offers">
        <div className="offer-content">
          <span>YOUR DAILY FRESHNESS PARTNER</span>
          <h1>Good Food. Great Mood.</h1>
          <p>
            Make every meal special with fresh ingredients
            and quality products from FreshMart.
          </p>
          <a href="/veg">Start Shopping →</a>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="home-why">
        <div className="section-heading">
          <span>THE FRESHMART ADVANTAGE</span>
          <h1>Why Choose FreshMart?</h1>
          <p>We make fresh food shopping simple and convenient.</p>
        </div>

        <div className="why-container">

          <div className="why-card">
            <div className="why-icon">🥬</div>
            <h3>Fresh Products</h3>
            <p>Carefully selected fresh products for your everyday needs.</p>
          </div>

          <div className="why-card">
            <div className="why-icon">💰</div>
            <h3>Affordable Prices</h3>
            <p>Enjoy great quality products at reasonable prices.</p>
          </div>

          <div className="why-card">
            <div className="why-icon">🚚</div>
            <h3>Fast Delivery</h3>
            <p>Get your favourite products delivered to your doorstep.</p>
          </div>

          <div className="why-card">
            <div className="why-icon">❤️</div>
            <h3>Customer First</h3>
            <p>Your satisfaction and shopping experience matter to us.</p>
          </div>

        </div>
      </section>

      {/* Footer */}
      <footer className="home-footer">
        <div className="footer-content">
          <div>
            <h2>🥗 Fresh<span>Mart</span></h2>
            <p>Eat Fresh. Live Healthy.</p>
          </div>

          <div className="footer-links">
            <a href="/">Home</a>
            <a href="/veg">Vegetables</a>
            <a href="/nonveg">Non-Veg</a>
            <a href="/about">About Us</a>
          </div>
        </div>

        <div className="footer-bottom">
          © 2026 FreshMart. All Rights Reserved.
        </div>
      </footer>

    </div>
  );
}

export default Home;
