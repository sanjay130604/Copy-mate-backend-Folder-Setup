const Onboarding = require("../models/Onboarding");

// Save brand data
exports.saveBrand = async (req, res) => {
  try {
    const { brandData } = req.body;
    const updated = await Onboarding.findOneAndUpdate(
      { userId: req.user?.id || "testUser" },
      { $set: { brandData } },
      { upsert: true, new: true } // create if not exists
    );
    res.status(200).json(updated);
  } catch (err) {
    console.error("Error saving brand:", err);
    res.status(500).json({ error: err.message });
  }
};

// Save audience data
exports.saveAudience = async (req, res) => {
  try {
    const { audienceData } = req.body;
    const updated = await Onboarding.findOneAndUpdate(
      { userId: req.user?.id || "testUser" },
      { $set: { audience: audienceData } },
      { upsert: true, new: true }
    );
    res.status(200).json(updated);
  } catch (err) {
    console.error("Error saving audience:", err);
    res.status(500).json({ error: err.message });
  }
};

// Save voice data
exports.saveVoice = async (req, res) => {
  try {
    const { voiceData } = req.body;
    const updated = await Onboarding.findOneAndUpdate(
      { userId: req.user?.id || "testUser" },
      { $set: { brandVoice: voiceData } },
      { upsert: true, new: true }
    );
    res.status(200).json(updated);
  } catch (err) {
    console.error("Error saving voice:", err);
    res.status(500).json({ error: err.message });
  }
};

// Get the full onboarding data for a user
exports.getAllEntries = async (req, res) => {
  try {
    const data = await Onboarding.findOne({ userId: req.user?.id || "testUser" });
    res.status(200).json(data || {}); // return empty object if no data
  } catch (err) {
    console.error("Error fetching onboarding:", err);
    res.status(500).json({ error: err.message });
  }
};

exports.saveStep = async (req, res) => {
  try {
    const { step, data } = req.body; // step = "brand", "audience", "voice"

    // Try to find an incomplete sheet (newest sheet that does not have all 3 steps)
    let sheet = await Onboarding.findOne({ 
      userId: req.user?.id || "testUser",
      completed: false
    }).sort({ createdAt: -1 });

    if (!sheet) {
      // Create a new sheet if none incomplete
      sheet = new Onboarding({ userId: req.user?.id || "testUser" });
    }

    // Update the step
    if (step === "brand") sheet.brandData = data;
    if (step === "audience") sheet.audience = data;
    if (step === "voice") sheet.brandVoice = data;

    // Mark sheet as completed if all steps filled
    if (sheet.brandData && sheet.audience && sheet.brandVoice) {
      sheet.completed = true;
    }

    await sheet.save();
    res.status(200).json(sheet);
  } catch (err) {
    console.error("Error saving step:", err);
    res.status(500).json({ error: err.message });
  }
};

// Get all sheets for a user
exports.getAllSheets = async (req, res) => {
  try {
    const sheets = await Onboarding.find({ userId: req.user?.id || "testUser" })
                                   .sort({ createdAt: -1 });
    res.status(200).json(sheets);
  } catch (err) {
    console.error("Error fetching sheets:", err);
    res.status(500).json({ error: err.message });
  }
};