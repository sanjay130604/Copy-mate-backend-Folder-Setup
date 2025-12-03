const BrandVoice = require("../models/BrandVoice.js");

// GET all messaging pillars
exports.getMessagingPillars = async (req, res) => {
  try {
    const userId = req.user.id;
    const voice = await BrandVoice.findOne({ userId });
    if (!voice) return res.status(404).json({ message: "No brand voice found" });
    res.json(voice.messagingPillars || []);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// UPDATE or UPSERT messaging pillars
exports.updateMessagingPillars = async (req, res) => {
  try {
    const userId = req.user.id;
    const { messagingPillars } = req.body;

    if (!Array.isArray(messagingPillars)) {
      return res.status(400).json({ message: "messagingPillars must be an array" });
    }

    const updated = await BrandVoice.findOneAndUpdate(
      { userId },
      { $set: { messagingPillars } },
      { new: true, upsert: true }
    );

    res.json(updated.messagingPillars);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};
