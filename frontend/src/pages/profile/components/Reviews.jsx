import { Edit2, Trash2 } from "lucide-react";
import RatingStars from "../../../components/Rating/RatingStars";

export default function Review({
  review,
  editingReviewId,
  editForm,
  startEditReview,
  setEditingReviewId,
  setEditForm,
  submitEditReview,
  handleDeleteReview,
}) {
  const isEditing = editingReviewId === review._id;

  console.log({
    review,
    editingReviewId,

})

  return (
    <div className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow-sm mb-4 flex flex-col sm:flex-row sm:items-start gap-3">
      <div className="w-10 h-10 flex items-center justify-center rounded-full bg-indigo-100 text-indigo-700 font-bold">
        {review.userId?.name?.[0]?.toUpperCase() || "U"}
      </div>

      <div className="flex-1">
        <p className="font-semibold text-gray-800 dark:text-white">
          {review.userId?.name || "Unknown User"}
        </p>

        {isEditing ? (
          <div className="mt-2 space-y-2">
            <select
              className="border rounded-lg p-2 w-full"
              value={editForm.rating}
              onChange={(e) =>
                setEditForm({ ...editForm, rating: parseInt(e.target.value) })
              }
            >
              {[5, 4, 3, 2, 1].map((n) => (
                <option key={n} value={n}>
                  {n} Stars
                </option>
              ))}
            </select>
            <textarea
              className="w-full border rounded-lg p-2"
              rows="3"
              value={editForm.reviewText}
              onChange={(e) =>
                setEditForm({ ...editForm, reviewText: e.target.value })
              }
            />
            <div className="flex gap-2">
              <button
                onClick={() => submitEditReview(review._id)}
                className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600"
              >
                Save
              </button>
              <button
                onClick={() => setEditingReviewId(null)}
                className="px-4 py-2 bg-gray-400 text-white rounded-lg hover:bg-gray-500"
              >
                Cancel
              </button>
            </div>
          </div>
        ) : (
          <>
            <RatingStars rating={review.rating} />
            <p className="text-gray-700 text-sm mt-1 dark:text-gray-200">
              {review.reviewText}
            </p>

            <div className="mt-2 flex gap-2">
              <button
                onClick={() => startEditReview(review)}
                className="p-2 bg-blue-500 hover:bg-blue-600 rounded-full text-white transition"
              >
                <Edit2 size={16} />
              </button>
              <button
                onClick={() => handleDeleteReview(review._id)}
                className="p-2 bg-red-500 hover:bg-red-600 rounded-full text-white transition"
              >
                <Trash2 size={16} />
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
