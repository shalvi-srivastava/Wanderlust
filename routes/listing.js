const express = require("express");
const router = express.Router();
const wrapAsync = require("../utils/wrapAsync");
const { isLoggedIn, isOwner, validateListing } = require("../middleware");
const {
  index,
  renderNewForm,
  showListing,
  postNewListing,
  renderEditForm,
  editListing,
  deleteListing,
} = require("../controllers/listings");
const multer = require("multer");
const { storage } = require("../cloudConfig");
const upload = multer({ storage });

// INDEX ROUTE — show all listings
router
  .route("/")
  .get(wrapAsync(index))
  .post(
    isLoggedIn,
    validateListing,
    upload.single("listing[image]"),
    wrapAsync(postNewListing)
  );

// NEW GET ROUTE — render form to add new listing
router.get("/new", isLoggedIn, renderNewForm);

// SHOW ROUTE — show specific listing
router
  .route("/:id")
  .get(wrapAsync(showListing))
  .put(
    isLoggedIn,
    isOwner,
    upload.single("listing[image]"),
    validateListing,
    wrapAsync(editListing)
  )
  .delete(isLoggedIn, isOwner, wrapAsync(deleteListing));

// EDIT ROUTE — show edit form
router.get("/:id/edit", isLoggedIn, isOwner, wrapAsync(renderEditForm));

module.exports = router;

// (req.file = {
//   fieldname: "listing[image]",
//   originalname: "photo.jpg",
//   encoding: "7bit",
//   mimetype: "image/jpeg",
//   destination: "uploads/",
//   filename: "abc123.jpg",
//   path: "uploads/abc123.jpg",
//   size: 102400,
// }),
