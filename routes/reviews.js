const express = require("express");
const router = express.Router();
const Review = require("../models/Review");

// Add a new review
router.post("/add", async (req, res) => {
  try {
    const { productName, userId, comment } = req.body;

    if (!productName || !userId || !comment) {
      return res.status(400).json({ message: "All fields are required." });
    }

    const newReview = new Review({ productName, userId, comment });
    await newReview.save();

    res.status(201).json({ message: "Review added successfully.", review: newReview });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error." });
  }
});

// Get all reviews for a product
router.get("/:productName", async (req, res) => {
  try {
    const { productName } = req.params;

    const reviews = await Review.find({ productName }).populate("userId", "username email");

    res.json(reviews);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error." });
  }
});

module.exports = router;
