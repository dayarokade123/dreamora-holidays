
import { Link } from "react-router-dom";

function About() {
  return (
    <section className="section container inner-page">
      <div className="about-grid">
        <div>
          <span className="eyebrow">ABOUT DREAMORA HOLIDAYS</span>
          <h1>Making Every Journey Memorable</h1>

          <p>
            Dreamora Holidays is focused on making international
            travel easy, affordable and memorable for every traveller.
          </p>

          <p>
            We guide our customers from planning to return,
            helping them enjoy a smooth holiday experience.
          </p>

          <div className="founder-stats">
            <div>
              <strong>500+</strong>
              <span>Happy Travellers</span>
            </div>
            <div>
              <strong>Thailand</strong>
              <span>Travel Specialty</span>
            </div>
          </div>
        </div>

        <img
          className="about-image"
          src="/images/founder/founder.jpg"
          alt="Dreamora Holidays founder"
        />
      </div>

      <div className="founder-message">
        <span className="eyebrow">FOUNDER MESSAGE</span>
        <h2>Mr. Muaaj Pathan</h2>
        <p>
          Dreamora Holidays was started with a vision of making
          international travel easy and memorable.
        </p>

        <Link to="/contact" className="primary-btn">
          Plan Your Trip →
        </Link>
      </div>
    </section>
  );
}

export default About;
