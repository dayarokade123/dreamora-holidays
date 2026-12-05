
import SectionTitle from "../components/SectionTitle";
import DestinationCard from "../components/DestinationCard";
import destinations from "../data/destinations";

function Destinations() {
  return (
    <section className="section container inner-page">
      <SectionTitle
        eyebrow="EXPLORE THE WORLD"
        title="Our Destinations"
        description="Find a beautiful destination for your next holiday."
      />

      <div className="destination-grid">
        {destinations.map((place) => (
          <DestinationCard key={place.name} {...place} />
        ))}
      </div>
    </section>
  );
}

export default Destinations;
