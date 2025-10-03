import  { useEffect, useState, useContext } from "react";
import API from "../../api/api";
import { AuthContext } from "../../context/AuthContext";
import Loader from "../../components/Loading";
import BookCard from "../../components/BookCard";
import Review from "./components/Reviews";

export default function Profile() {
  const { user } = useContext(AuthContext);
  const [books, setBooks] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  const [editingReview, setEditingReview] = useState(null);
  const [editForm, setEditForm] = useState({ rating: 5, reviewText: "" });

  const fetchProfileData = async () => {
    try {
      const resBooks = await API.get(`/users/${user.id}/books`);
      const resReviews = await API.get(`/users/${user.id}/reviews`);
      console.log({ resBooks, resReviews });
      setBooks(resBooks.data);
      setReviews(resReviews.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user) fetchProfileData();
  }, [user]);

  const handleDeleteReview = async (reviewId) => {
    if (!window.confirm("Delete this review?")) return;
    try {
      await API.delete(`/reviews/${reviewId}`);
      setReviews((prev) => prev.filter((r) => r._id !== reviewId));
    } catch (err) {
      console.error(err);
    }
  };

  const submitEditReview = async (reviewId) => {
    try {
      await API.put(`/reviews/${reviewId}`, editForm);
      setEditingReview(null);
      fetchProfileData();
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) return <Loader text="Loading profile..." />;

  return (
    <div className="container mx-auto p-6 space-y-8">
      <div className="bg-white dark:bg-gray-900 shadow rounded-xl p-6">
        <h2 className="text-2xl font-bold text-indigo-600 dark:text-indigo-400">
          {user.name}
        </h2>
        <p className="text-gray-600 dark:text-gray-300">{user.email}</p>
      </div>

      <div>
        <h3 className="text-2xl font-semibold mb-4 dark:text-white">📚 My Books</h3>
        {books.length > 0 ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {books.map((b) => (
              <BookCard key={b._id} book={b} />
            ))}
          </div>
        ) : (
          <p className="text-gray-500 dark:text-gray-400">No books added yet.</p>
        )}
      </div>

     <div>
  <h3 className="text-xl font-semibold mb-4 dark:text-white">✍️ My Reviews</h3>
  {reviews.length > 0 ? (
    reviews.map((r) => (
      <Review
        key={r._id}
        review={r} 
        editingReviewId={editingReview}
        editForm={editForm}
        startEditReview={(r) => {
          setEditingReview(r._id);
          setEditForm({ rating: r.rating, reviewText: r.reviewText });
        }}
        setEditingReviewId={setEditingReview}
        setEditForm={setEditForm}
        submitEditReview={submitEditReview}
        handleDeleteReview={handleDeleteReview}
      />
    ))
  ) : (
    <p className="text-gray-500 dark:text-gray-400">No reviews submitted yet.</p>
  )}
</div>

    </div>
  );
}
