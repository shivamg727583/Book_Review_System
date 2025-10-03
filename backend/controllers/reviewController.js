const Review = require('../models/review.model');
const Book = require('../models/book.model');

async function recalcBookStats(bookId) {
  const agg = await Review.aggregate([
    { $match: { bookId: bookId } },
    { $group: { _id: '$bookId', avg: { $avg: '$rating' }, count: { $sum: 1 } } }
  ]);
  if (agg.length > 0) {
    const { avg, count } = agg[0];
    await Book.findByIdAndUpdate(bookId, { averageRating: Math.round(avg * 10) / 10, reviewCount: count });
  } else {
    await Book.findByIdAndUpdate(bookId, { averageRating: 0, reviewCount: 0 });
  }
}

exports.addReview = async (req, res) => {
  try {
    const { bookId } = req.params;
    const { rating, reviewText } = req.body;
    const userId = req.user._id;

    let existing = await Review.findOne({ bookId, userId });

    if (existing) {
      return res.status(400).json({ 
        message: "You have already reviewed this book. Please edit your review instead." 
      });
    }

    const review = await Review.create({ bookId, userId, rating, reviewText });
    await recalcBookStats(bookId);

    res.status(201).json({ message: "Review added", review });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};


exports.updateReview = async (req, res) => {
  try {
    const { id } = req.params; 
    const review = await Review.findById(id);

    if (!review) return res.status(404).json({ message: "Review not found" });
    if (review.userId.toString() !== req.user._id.toString())
      return res.status(403).json({ message: "Not authorized" });

    review.rating = req.body.rating || review.rating;
    review.reviewText = req.body.reviewText || review.reviewText;

    await review.save();
    await recalcBookStats(review.bookId);

    res.json({ message: "Review updated", review });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};
exports.deleteReview = async (req, res) => {
  try {
    const { id } = req.params;
    const review = await Review.findById(id);

    if (!review) return res.status(404).json({ message: "Review not found" });
    if (review.userId.toString() !== req.user._id.toString())
      return res.status(403).json({ message: "Not authorized" });

    const bookId = review.bookId;

    await Review.deleteOne({ _id: id });

    await recalcBookStats(bookId);

    res.json({ message: "Review deleted" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};
