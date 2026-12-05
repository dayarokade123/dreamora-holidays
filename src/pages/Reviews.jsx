
import SectionTitle from "../components/SectionTitle";
import ReviewCard from "../components/ReviewCard";
import reviews from "../data/reviews";

function Reviews() {
  return (
    <section className="section container inner-page">
      <SectionTitle
        eyebrow="TRAVELLER STORIES"
        title="What Our Travellers Say"
        description="Experiences shared by our travellers."
      />

      <div className="review-grid">
        {reviews.map((review) => (
          <ReviewCard key={review.name} {...review} />
        ))}
      </div>
    </section>
  );
}

export default Reviews;
