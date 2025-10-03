import { Edit2, Trash2, Star } from "lucide-react";

export default function BookCard({ book, user, onDelete, onEdit }) {
  return (
    <div className="relative bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-2xl p-5 sm:p-6 shadow-lg">
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-3 max-w-full">
        <h2 className="text-xl sm:text-2xl md:text-3xl font-bold break-words max-w-full">
          {book.title}
        </h2>

        {book.addedBy._id === user?.id && (
          <div className="flex gap-2 flex-wrap sm:flex-nowrap justify-end sm:justify-start">
            <button
              onClick={onEdit}
              className="p-1.5 sm:p-2 bg-white/20 hover:bg-white/30 backdrop-blur-md rounded-full transition"
            >
              <Edit2 size={16} />
            </button>
            <button
              onClick={onDelete}
              className="p-1.5 sm:p-2 bg-red-500 hover:bg-red-600 rounded-full text-white transition"
            >
              <Trash2 size={16} />
            </button>
          </div>
        )}
      </div>

      <p className="text-base sm:text-lg opacity-90 mt-1">
        {book.author} · {book.year}
      </p>

      <p className="mt-3 text-sm sm:text-base md:text-lg leading-relaxed line-clamp-2 max-w-2xl">
        {book.description}
      </p>

      <p className="mt-4 font-semibold flex items-center gap-2">
        <Star className="text-yellow-400 fill-yellow-400" size={18} />
        {book.averageRating} ({book.reviewCount} reviews)
      </p>
    </div>
  );
}
