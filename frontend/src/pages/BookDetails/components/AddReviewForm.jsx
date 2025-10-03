export default function AddReviewForm({ newReview, setNewReview, submitReview }) {
  return (
    <div className="mt-8 bg-white dark:bg-gray-800 p-6 shadow rounded-2xl">
      <h4 className="font-bold mb-3 text-lg">Add a Review</h4>
      <div className="flex flex-col sm:flex-row gap-3">
        <select
          className="border w-fit h-fit rounded-lg p-2 flex-1 dark:text-white"
          value={newReview.rating}
          onChange={(e) =>
            setNewReview({ ...newReview, rating: parseInt(e.target.value) })
          }
        >
          {[5, 4, 3, 2, 1].map((n) => (
            <option key={n} value={n} className="bg-white dark:bg-gray-800 rounded ">
              {n} Stars
            </option>
          ))}
        </select>
        <textarea
          className="w-full border rounded-lg p-3"
          rows="2"
          placeholder="Write your review..."
          value={newReview.reviewText}
          onChange={(e) =>
            setNewReview({ ...newReview, reviewText: e.target.value })
          }
        />
      </div>
      <button
        onClick={submitReview}
        className="mt-3 px-5 py-2 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-lg hover:opacity-90 transition"
      >
        Submit Review
      </button>
    </div>
  );
}
