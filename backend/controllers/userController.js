const Book = require("../models/book.model");
const Review = require("../models/review.model");

exports.getUserBooks = async (req, res) => {
  try {
    const books = await Book.find({ addedBy: req.params.id }).populate("addedBy", "name");
    res.json(books);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getUserReviews = async (req, res) => {
  try {
    const reviews = await Review.find({ userId: req.params.id }).populate("bookId", "title").populate("userId", "name");
    res.json(reviews);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
