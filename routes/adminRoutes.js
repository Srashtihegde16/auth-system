const express = require("express");

const User = require("../models/User");

const authMiddleware = require("../middleware/authMiddleware");

const roleMiddleware = require("../middleware/roleMiddleware");

const router = express.Router();


// GET ALL USERS
router.get(
  "/users",
  authMiddleware,
  roleMiddleware("admin"),

  async (req, res) => {

    const users = await User.find();

    res.json(users);
  }
);

router.delete(
  "/users/:id",
  authMiddleware,
  roleMiddleware("admin"),

  async (req, res) => {

    await User.findByIdAndDelete(req.params.id);

    res.json({
      message: "User Deleted Successfully"
    });
  }
);

module.exports = router;