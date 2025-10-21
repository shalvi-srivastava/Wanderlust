const express = require("express");
const router = express.Router({ mergeParams: true });
const wrapAsync = require("../utils/wrapAsync");

const { isLoggedIn, validateReview, isCreator } = require("../middleware");
const {
  createReview,
  deleteReview,
  editReview,
} = require("../controllers/reviews");

// CREATE REVIEW
router.post("/", isLoggedIn, validateReview, wrapAsync(createReview));

// DELETE REVIEW
router.delete("/:reviewId", isLoggedIn, isCreator, wrapAsync(deleteReview));

//EDIT REVIEW
router.put("/:reviewId", isCreator, wrapAsync(editReview));

module.exports = router;
