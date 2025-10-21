if (process.env.NODE_ENV !== "production") {
  require("dotenv").config();
}

// Core dependencies
const express = require("express");
const mongoose = require("mongoose");
const path = require("path");
const methodOverride = require("method-override");
const ejsMate = require("@simonsmith/ejs-mate");
const session = require("express-session");
const flash = require("connect-flash");
const passport = require("passport");
const LocalStrategy = require("passport-local");
const MongoStore = require("connect-mongo");

// Custom modules
const ExpressError = require("./utils/ExpressError");
const User = require("./models/user");

// Routers
const listingRouter = require("./routes/listing");
const reviewRouter = require("./routes/reviews");
const userRouter = require("./routes/user");

// Environment variables
const DB_URL = process.env.ATLAS_DB_URL;
const SECRET = process.env.SECRET || "thisshouldbeabettersecret";
const PORT = 3000;

// Initialize Express app
const app = express();

// Database connection
async function main() {
  await mongoose.connect(DB_URL);
}
main()
  .then(() => {
    console.log("✅ MongoDB connection successful!");
    app.listen(PORT, () => {
      console.log(`🚀 Server running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error("❌ Database connection error:", err);
  });

// Mongo session store
const store = MongoStore.create({
  mongoUrl: DB_URL,
  crypto: { secret: SECRET },
  touchAfter: 24 * 3600, // update only once per day
});

store.on("error", (error) => {
  console.error("Session store error:", error);
});

// Session configuration
const sessionOptions = {
  store,
  name: "session",
  secret: SECRET,
  resave: false,
  saveUninitialized: false,
  cookie: {
    httpOnly: true,
    expires: Date.now() + 7 * 24 * 60 * 60 * 1000, // 1 week
    maxAge: 7 * 24 * 60 * 60 * 1000,
  },
};

// Middleware setup
app.engine("ejs", ejsMate);
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(methodOverride("_method"));
app.use(express.static(path.join(__dirname, "public")));

app.use(session(sessionOptions));
app.use(flash());
app.use(passport.initialize());
app.use(passport.session());

// Passport config
passport.use(new LocalStrategy(User.authenticate()));
passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());

// Flash & user info middleware
app.use((req, res, next) => {
  res.locals.success = req.flash("success");
  res.locals.error = req.flash("error");
  res.locals.currUser = req.user;
  next();
});

// Routes
app.use("/listings", listingRouter);
app.use("/listings/:id/reviews", reviewRouter);
app.use("/", userRouter);

app.get("/", (req, res) => {
  res.redirect("/listings");
});

// Catch-all for undefined routes
app.all("/*splat", (req, res, next) => {
  next(new ExpressError(404, "PAGE NOT FOUND !"));
});

// Global error handler
app.use((err, req, res, next) => {
  const { statusCode = 500, message = "Something went wrong!" } = err;
  console.error(err);
  res.status(statusCode).send(`${statusCode} - ${message}`);
});
