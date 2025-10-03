const express = require("express");
const router = express.Router();
const userController = require("../controllers/userController");
const auth = require("../middleware/authMiddleware");

router.get("/:id/books", auth, userController.getUserBooks);
router.get("/:id/reviews", auth, userController.getUserReviews);

module.exports = router;
