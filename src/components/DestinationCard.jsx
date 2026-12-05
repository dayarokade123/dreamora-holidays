
import { Link } from "react-router-dom";

function DestinationCard({ name, image, description, link }) {
  return (
    <article className="destination-card">
      <img src={image} alt={name} />
      <div className="destination-info">
        <h3>{name}</h3>
        <p>{description}</p>
        <Link to={link}>Explore Destination ↗</Link>
      </div>
    </article>
  );
}

export default DestinationCard;
