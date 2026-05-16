const express = require("express");

const router = express.Router();

const {
  registerUser,
  loginUser
} = require("../controllers/authController");

const authMiddleware = require("../middleware/authMiddleware");

const roleMiddleware = require("../middleware/roleMiddleware");


// REGISTER
router.post("/register", registerUser);


// LOGIN
router.post("/login", loginUser);


// STUDENT ROUTE
router.get(
  "/student",
  authMiddleware,
  roleMiddleware("student"),
  (req, res) => {

    res.json({
      message: "Welcome Student"
    });

  }
);


// ADMIN ROUTE
router.get(
  "/admin",
  authMiddleware,
  roleMiddleware("admin"),
  (req, res) => {

    res.json({
      message: "Welcome Admin"
    });

  }
);

module.exports = router;