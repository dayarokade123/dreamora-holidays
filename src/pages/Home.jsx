
import { Link } from "react-router-dom";
import SectionTitle from "../components/SectionTitle";

function Home() {
  return (
    <>
      <section className="hero">
        <img
          className="hero-image"
          src="/images/hero/thailand-hero.jpg"
          alt="Thailand beach"
        />

        <div className="hero-content">
          <span className="eyebrow">WELCOME TO DREAMORA HOLIDAYS</span>
          <h1>Explore The World, Create Beautiful Memories</h1>
          <p>
            Discover beautiful destinations and unforgettable
            international holiday experiences.
          </p>
          <Link to="/packages" className="primary-btn">
            Explore Packages →
          </Link>
        </div>
      </section>

      <section className="section container">
        <SectionTitle
          eyebrow="WHY DREAMORA"
          title="Travel With Confidence"
          description="Your journey matters to us. We help make every holiday memorable."
        />

        <div className="feature-grid">
          <div className="feature-card">
            <span>✈️</span>
            <h3>Beautiful Destinations</h3>
            <p>Explore exciting international holiday destinations.</p>
          </div>

          <div className="feature-card">
            <span>🛡️</span>
            <h3>Trusted Planning</h3>
            <p>Carefully planned travel experiences for your holiday.</p>
          </div>

          <div className="feature-card">
            <span>🤝</span>
            <h3>Travel Assistance</h3>
            <p>Support to help you plan your next journey.</p>
          </div>
        </div>
      </section>

      <section className="section container home-highlight">
        <div>
          <span className="eyebrow">FEATURED EXPERIENCE</span>
          <h2>Discover Thailand</h2>
          <p>4 Nights / 5 Days</p>
          <h2>₹19,999 / Person</h2>
          <p>*Flight tickets extra</p>
          <Link to="/packages/thailand" className="primary-btn">
            View Thailand Package →
          </Link>
        </div>

        <img
          src="/images/packages/thailand-package.jpg"
          alt="Thailand package"
        />
      </section>

      <section className="home-cta">
        <h2>Your Next Adventure Starts Here</h2>
        <p>Let's plan your dream holiday together.</p>
        <Link to="/contact" className="primary-btn">
          Contact Us →
        </Link>
      </section>
    </>
  );
}

export default Home;
