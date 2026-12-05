
import { Link } from "react-router-dom";

function WhatsAppButton() {
  return (
    <Link to="/contact" className="whatsapp-button" aria-label="Contact Dreamora">
      WhatsApp Enquiry
    </Link>
  );
}

export default WhatsAppButton;
