
import { Link } from "react-router-dom";

function PackageCard() {
  return (
    <article className="package-card">
      <img
        src="/images/packages/thailand-package.jpg"
        alt="Thailand holiday"
      />

      <div className="package-info">
        <span className="eyebrow">BEST SELLER</span>
        <h2>Thailand Holiday</h2>
        <p>4 Nights / 5 Days</p>
        <p>Bangkok • Pattaya • Phuket • Krabi</p>
        <h2>₹19,999 <small>/ person</small></h2>
        <p>*Flight tickets extra</p>

        <Link to="/packages/thailand" className="primary-btn">
          View Package →
        </Link>
      </div>
    </article>
  );
}

export default PackageCard;
