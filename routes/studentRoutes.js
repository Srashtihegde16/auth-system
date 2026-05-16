const express = require("express");

const User = require("../models/User");

const authMiddleware = require("../middleware/authMiddleware");

const roleMiddleware = require("../middleware/roleMiddleware");

const router = express.Router();


// VIEW OWN PROFILE
router.get(
  "/profile",
  authMiddleware,
  roleMiddleware("student", "admin"),

  async (req, res) => {

    const user = await User.findById(req.user.id).select("-password");

    res.json(user);
  }
);

module.exports = router;