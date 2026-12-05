
function ReviewCard({ name, location, message }) {
  return (
    <article className="review-card">
      <div className="stars">★★★★★</div>
      <p>"{message}"</p>
      <h3>{name}</h3>
      <small>{location}</small>
    </article>
  );
}

export default ReviewCard;
