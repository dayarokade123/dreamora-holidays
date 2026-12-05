
import { Link } from "react-router-dom";

function ThailandDetails() {
  return (
    <section className="section container inner-page">
      <span className="eyebrow">DREAMORA HOLIDAYS</span>
      <h1>Thailand Holiday Package</h1>

      <img
        className="details-image"
        src="/images/packages/thailand-package.jpg"
        alt="Thailand"
      />

      <h2>4 Nights / 5 Days</h2>
      <h2>₹19,999 / Person</h2>
      <p>*Flight tickets extra</p>

      <h3>Destinations Covered</h3>
      <p>Bangkok • Pattaya • Phuket • Krabi</p>

      <h3>TRUST IS BUILT, NOT CLAIMED</h3>

      <Link to="/contact" className="primary-btn">
        Enquire Now →
      </Link>
    </section>
  );
}

export default ThailandDetails;
