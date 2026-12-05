
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-grid">
        <div>
          <h2>DREAMORA HOLIDAYS</h2>
          <p>Explore the world. Create beautiful memories.</p>
          <p>Trust is built, not claimed.</p>
        </div>

        <div>
          <h3>Quick Links</h3>
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/packages">Packages</Link>
          <Link to="/contact">Contact</Link>
        </div>

        <div>
          <h3>Contact</h3>
          
          <p>Kolhapur, Maharashtra, India</p>
          <a href="mailto:dreamoraholidays01@gmail.com">
            dreamoraholidays01@gmail.com
          </a>
          <a
            href="https://www.instagram.com/dreamora.holidays/"
            target="_blank"
            rel="noreferrer"
          >
            Instagram
          </a>
           <p>
   <a href="tel:+919699983437">+91 96999 83437</a>
  </p>
        </div>
      </div>

      <div className="copyright">
        © 2026 Dreamora Holidays. All Rights Reserved.
      </div>
    </footer>
  );
}

export default Footer;
