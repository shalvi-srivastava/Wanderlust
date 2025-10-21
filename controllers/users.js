const User = require("../models/user");

module.exports.signUpForm = (req, res) => {
  res.render("./users/signup.ejs", { formError: "", username: "", email: "" });
};

module.exports.signUp = async (req, res, next) => {
  try {
    const { username, email, password } = req.body;
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      throw new Error("A user with this email already exists.");
    }
    const newUser = new User({ username, email });
    const registeredUser = await User.register(newUser, password);
    req.login(registeredUser, (err) => {
      if (err) return next(err);
      req.flash("success", "User Registered Successfully");
      res.redirect("/listings");
    });
  } catch (err) {
    res.render("./users/signup.ejs", {
      formError: err.message,
      username: req.body.username,
      email: req.body.email,
    });
  }
};

module.exports.loginForm = (req, res) => {
  res.render("./users/login.ejs", { username: "" });
};
module.exports.login = async (req, res) => {
  req.flash("success", "Welcome to Wanderlust");
  let redirectUrl = res.locals.redirectUrl || "/listings";
  res.redirect(redirectUrl);
};
module.exports.logout = (req, res, next) => {
  req.logOut((err) => {
    if (err) {
      return next(err);
    }
    req.flash("success", "logged out!");
    res.redirect("/listings");
  });
};
