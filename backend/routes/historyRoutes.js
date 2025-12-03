// backend/routes/historyRoutes.js
const express = require("express");
const router = express.Router();
const historyController = require("../controllers/historyController");

// Routes
router.get("/", historyController.getHistory);        // Get history list (unique latest)
router.get("/:id", historyController.getCopyById);    // Get single copy by ID
router.delete("/:id", historyController.deleteCopy);  // Delete copy by ID

module.exports = router;
