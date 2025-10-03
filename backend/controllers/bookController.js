const Book = require('../models/book.model');
const Review = require('../models/review.model');

exports.createBook = async (req, res) => {
  try {
    const { title, author, description, genre, year } = req.body;
    const book = await Book.create({ title, author, description, genre, year, addedBy: req.user._id });
    res.status(201).json(book);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

exports.getBooks = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = 5;       
    const skip = (page - 1) * limit;

    const totalBooks = await Book.countDocuments();
    const pages = Math.ceil(totalBooks / limit);

    const books = await Book.find()
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .populate('addedBy', 'name email')
      .lean();

    const booksWithStats = await Promise.all(
      books.map(async (book) => {
        const reviews = await Review.find({ bookId: book._id }).lean();
        const reviewCount = reviews.length;
        const averageRating = reviewCount
          ? (reviews.reduce((sum, r) => sum + r.rating, 0) / reviewCount).toFixed(1)
          : 0;
        return { ...book, reviewCount, averageRating };
      })
    );

    res.json({ data: booksWithStats, page, pages, totalBooks });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

exports.getBookById = async (req, res) => {
  try {
    const book = await Book.findById(req.params.id).populate('addedBy', 'name email').lean();
    if (!book) return res.status(404).json({ message: 'Book not found' });

    const reviews = await Review.find({ bookId: book._id })
      .populate('userId', 'name')
      .sort({ createdAt: -1 })
      .lean();

    const reviewCount = reviews.length;
    const averageRating = reviewCount
      ? (reviews.reduce((sum, r) => sum + r.rating, 0) / reviewCount).toFixed(1)
      : 0;

    res.json({
      book: { ...book, averageRating, reviewCount },
      reviews
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

exports.updateBook = async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);
    if (!book) return res.status(404).json({ message: 'Book not found' });
    if (String(book.addedBy) !== String(req.user._id)) return res.status(403).json({ message: 'Not authorized' });

    const { title, author, description, genre, year } = req.body;
    Object.assign(book, { title, author, description, genre, year });
    await book.save();

    res.json(book);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

exports.deleteBook = async (req, res) => {
  try {
     const { id } = req.params;
    const book = await Book.findById(id);
    if (!book) return res.status(404).json({ message: 'Book not found' });
    if (String(book.addedBy) !== String(req.user._id)) return res.status(403).json({ message: 'Not authorized' });

    await Review.deleteMany({ bookId: book._id });
    await book.deleteOne({ _id: id });

    res.json({ message: 'Book deleted' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};
