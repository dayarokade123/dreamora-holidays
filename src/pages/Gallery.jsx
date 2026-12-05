
import SectionTitle from "../components/SectionTitle";

function Gallery() {
  const images = [
    "/images/gallery/thailand1.jpg",
    "/images/gallery/thailand2.jpg",
    "/images/gallery/thailand3.jpg",
    "/images/gallery/thailand4.jpg"
  ];

  return (
    <section className="section container inner-page">
      <SectionTitle
        eyebrow="TRAVEL MOMENTS"
        title="Our Gallery"
        description="Explore beautiful travel moments and experiences."
      />

      <div className="gallery-grid">
        {images.map((image, index) => (
          <img key={image} src={image} alt={`Travel gallery ${index + 1}`} />
        ))}
      </div>
    </section>
  );
}

export default Gallery;
