
import SectionTitle from "../components/SectionTitle";
import PackageCard from "../components/PackageCard";
import { Link } from "react-router-dom";

function Packages() {
  return (
    <section className="section container inner-page">
      <SectionTitle
        eyebrow="FIND YOUR PERFECT ESCAPE"
        title="Holiday Packages"
        description="Explore our featured international holiday experience."
      />

      <PackageCard />

      <div className="coming-banner">
        <h2>More Holiday Packages Coming Soon</h2>
        <p>Contact us for customised holiday enquiries.</p>
        <Link to="/contact" className="primary-btn">
          Enquire Now
        </Link>
      </div>
    </section>
  );
}

export default Packages;
