// backend/routes/brandRoutes.js
const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth");
const BrandVoice = require("../models/BrandVoice.js");

router.use(auth);

// Create (optional)
router.post("/", async (req, res) => {
  try {
    const userId = req.user && req.user.id;
    if (!userId) return res.status(401).json({ message: "Unauthorized" });

    const payload = { ...req.body, userId };
    const brandVoice = await BrandVoice.create(payload);
    res.status(201).json(brandVoice);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Get all for user (backwards compat)
router.get("/", async (req, res) => {
  try {
    const voices = await BrandVoice.find({ userId: req.user.id });
    res.json(voices);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET current user's primary brand voice (convenience)
router.get("/me", async (req, res) => {
  try {
    const voice = await BrandVoice.findOne({ userId: req.user.id }).sort({ updatedAt: -1 });
    if (!voice) return res.status(200).json(null);
    res.json(voice);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// UPsert / update current user's brand voice by userId (no id needed)
router.put("/", async (req, res) => {
  try {
    const userId = req.user && req.user.id;
    if (!userId) return res.status(401).json({ message: "Unauthorized" });

    const update = { ...req.body, userId };

    const updated = await BrandVoice.findOneAndUpdate(
      { userId },
      { $set: update },
      { new: true, upsert: true }
    );
    res.json(updated);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

module.exports = router;
