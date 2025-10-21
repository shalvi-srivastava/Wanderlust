const Listing = require("../models/listing");
const Review = require("../models/review");

module.exports.createReview = async (req, res) => {
  const { id } = req.params;
  const listing = await Listing.findById(id);

  if (!listing) {
    req.flash("failure", "Listing not found. Cannot add review!");
    return res.redirect("/listings");
  }
  console.log(req.body.review);
  const newReview = new Review(req.body.review);
  newReview.createdBy = req.user._id;
  listing.reviews.push(newReview);

  await newReview.save();
  await listing.save();

  req.flash("success", "Review added successfully!");
  res.redirect(`/listings/${id}`);
};

module.exports.deleteReview = async (req, res) => {
  const { id, reviewId } = req.params;

  const listing = await Listing.findByIdAndUpdate(id, {
    $pull: { reviews: reviewId },
  });

  if (!listing) {
    req.flash("failure", "Listing not found. Cannot delete review!");
    return res.redirect("/listings");
  }

  await Review.findByIdAndDelete(reviewId);
  req.flash("success", "Review deleted successfully!");
  res.redirect(`/listings/${id}`);
};
module.exports.editReview = async (req, res) => {
  const { id, reviewId } = req.params;
  const { rating, comment } = req.body;
  await Review.findByIdAndUpdate(reviewId, { rating, comment });
  req.flash("success", "Review updated successfully!");
  res.redirect(`/listings/${id}`); // sends the user back to the same listing page
};
