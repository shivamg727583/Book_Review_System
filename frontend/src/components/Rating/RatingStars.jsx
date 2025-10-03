export default function RatingStars({ rating = 0 }) {
  const stars = Array.from({ length: 5 }, (_, i) => i < rating);
  return (
    <div className="flex gap-1">
      {stars.map((filled, i) => (
        <span key={i} className={filled ? "text-yellow-500" : "text-gray-300"}>
          ★
        </span>
      ))}
    </div>
  );
}
