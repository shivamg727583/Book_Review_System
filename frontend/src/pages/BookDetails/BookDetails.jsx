import React, { useEffect, useState, useContext } from "react";
import { useParams } from "react-router-dom";
import API from "../../api/api";
import { AuthContext } from "../../context/AuthContext";
import Loader from "../../components/Loading";
import BookEditModal from "../../components/BookEditModel";

import BookCard from "./components/BookCard";
import ReviewList from "./components/ReviewList";
import AddReviewForm from "./components/AddReviewForm";

export default function BookDetails() {
  const { id } = useParams();
  const { user } = useContext(AuthContext);

  const [book, setBook] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [newReview, setNewReview] = useState({ rating: 5, reviewText: "" });
  const [editingReviewId, setEditingReviewId] = useState(null);
  const [editForm, setEditForm] = useState({ rating: 5, reviewText: "" });
  const [showEditModal, setShowEditModal] = useState(false);
  const [loading, setLoading] = useState(false);

  const fetchBook = async () => {
    setLoading(true);
    try {
      const res = await API.get(`/books/${id}`);
      setBook(res.data.book);
      setReviews(res.data.reviews);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBook();
  }, [id]);

  const submitReview = async () => {
    try {
      await API.post(`/reviews/${id}`, newReview);
      setNewReview({ rating: 5, reviewText: "" });
      fetchBook();
    } catch (err) {
      console.error(err);
    }
  };

  const handleDeleteReview = async (reviewId) => {
    if (!window.confirm("Are you sure to delete this review?")) return;
    try {
      await API.delete(`/reviews/${reviewId}`);
      fetchBook();
    } catch (err) {
      console.error(err);
    }
  };

  const startEditReview = (review) => {
    setEditingReviewId(review._id);
    setEditForm({ rating: review.rating, reviewText: review.reviewText });
  };

  const submitEditReview = async (reviewId) => {
    try {
      await API.put(`/reviews/${reviewId}`, editForm);
      setEditingReviewId(null);
      fetchBook();
    } catch (err) {
      console.error(err);
    }
  };

  const handleDeleteBook = async () => {
    if (!window.confirm("Are you sure to delete this book?")) return;
    try {
      await API.delete(`/books/${id}`);
      alert("Book deleted!");
      window.location.href = "/";
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) return <Loader text="Loading book details..." />;

  return (
    <div className="container mx-auto p-4 sm:p-6">
      {book && (
        <>
          <BookCard
            book={book}
            user={user}
            onDelete={handleDeleteBook}
            onEdit={() => setShowEditModal(true)}
          />

          <ReviewList
            reviews={reviews}
            user={user}
            editingReviewId={editingReviewId}
            editForm={editForm}
            startEditReview={startEditReview}
            setEditingReviewId={setEditingReviewId}
            setEditForm={setEditForm}
            submitEditReview={submitEditReview}
            handleDeleteReview={handleDeleteReview}
          />

          
            {user && !reviews.some(r => r.userId._id === user.id) && (
            <AddReviewForm
              newReview={newReview}
              setNewReview={setNewReview}
              submitReview={submitReview}
            />
          )}
        
      {user && reviews.some(r => r.userId._id === user.id) && (
  <p className="text-gray-500 mt-4">
    You already reviewed this book. You can edit or delete your review below.
  </p>
   )}  
  

          {showEditModal && (
            <BookEditModal
              book={book}
              onClose={() => setShowEditModal(false)}
              onUpdated={fetchBook}
            />
          )}
        </>
      )}
    </div>
  );
}
