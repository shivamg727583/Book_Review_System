import ReviewItem from "./ReviewItem";

export default function ReviewList({
  reviews,
  user,
  editingReviewId,
  editForm,
  startEditReview,
  setEditingReviewId,
  setEditForm,
  submitEditReview,
  handleDeleteReview,
}) {
  return (
    <div className="mt-8">
      <h3 className="text-2xl font-bold mb-4">Reviews</h3>

      {reviews.length === 0 ? (
        user ? (
          <p className="text-gray-500 mt-4">No reviews yet.</p>
        ) : (
          <p className="text-gray-500 mt-4">Please login to add a review.</p>
        )
      ) : (
        reviews.map((r) => (
          <ReviewItem
            key={r._id}
            review={r}
            user={user}
            editingReviewId={editingReviewId}
            editForm={editForm}
            startEditReview={startEditReview}
            setEditingReviewId={setEditingReviewId}
            setEditForm={setEditForm}
            submitEditReview={submitEditReview}
            handleDeleteReview={handleDeleteReview}
          />
        ))
      )}
    </div>
  );
}
