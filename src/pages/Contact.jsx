
function Contact() {
  return (
    <section className="section container inner-page">
      <div className="section-title">
        <span className="eyebrow">GET IN TOUCH</span>
        <h2>Contact Dreamora Holidays</h2>
        <p>Let's plan your next memorable holiday.</p>
      </div>

      <div className="contact-grid">
        <div className="contact-info">
          <h2>Let's Talk About Your Trip</h2>

          <p>📍 Kolhapur, Maharashtra, India</p>
<p>
            📞
            <a href="tel:+919699983437">
              +91 96999 83437
            </a>
          </p>

          <p>
            ✉️
            <a href="mailto:dreamoraholidays01@gmail.com">
              dreamoraholidays01@gmail.com
            </a>
          </p>

          <p>
            📷
            <a
              href="https://www.instagram.com/dreamora.holidays/"
              target="_blank"
              rel="noreferrer"
            >
              @dreamora.holidays
            </a>
          </p>
        </div>

        <form
          className="contact-form"
          action="mailto:dreamoraholidays01@gmail.com"
          method="post"
          encType="text/plain"
        >
          <input name="Name" type="text" placeholder="Your Name" required />
          <input name="Email" type="email" placeholder="Your Email" required />
          <input name="Subject" type="text" placeholder="Subject" />
          <textarea
            name="Message"
            rows="5"
            placeholder="Your Message"
            required
          />
          <button type="submit" className="primary-btn">
            Send Enquiry →
          </button>
        </form>
      </div>
    </section>
  );
}

export default Contact;
