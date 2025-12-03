// backend/routes/feedbackRoutes.js
const express = require("express");
const router = express.Router();
const feedbackController = require("../controllers/feedbackController");

// Create feedback + AI analyze
router.post("/", feedbackController.createFeedback);

// List & single
router.get("/", feedbackController.listFeedback);
router.get("/:id", feedbackController.getFeedback);

// Update
router.patch("/:id", feedbackController.updateFeedback);

module.exports = router;
