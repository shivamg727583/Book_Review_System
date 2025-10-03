import { Link } from "react-router-dom";

export default function BookCard({ book }) {
  return (
    <Link
      to={`/books/${book._id}`}
      className="bg-white dark:text-white dark:bg-gray-800 rounded-xl shadow hover:shadow-lg transition p-4 flex flex-col justify-between"
    >
      <div>
        <h3 className="text-lg font-semibold text-gray-800 dark:text-white">{book.title}</h3>
        <p className="text-gray-600 dark:text-white">{book.author}</p>
      </div>
      <p className="text-sm text-gray-500 dark:text-gray-200 mt-2">
        ⭐ {book.averageRating || "N/A"} ({book.reviewCount} reviews)
      </p>
    </Link>
  );
}
