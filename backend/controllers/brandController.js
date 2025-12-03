// controllers/brandController.js
const BrandProfile = require("../models/BrandProfile");

// ✅ Create a new brand profile (does NOT overwrite old ones)
exports.createBrandProfile = async (req, res) => {
  try {
    const userId = req.user.id;
    const payload = req.body;

    const newProfile = new BrandProfile({ userId, ...payload });
    await newProfile.save();

    res.status(201).json({
      message: "✅ New brand profile created successfully",
      profile: newProfile,
    });
  } catch (err) {
    console.error("❌ Error creating brand profile:", err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// ✅ Get ALL brand profiles for logged-in user
exports.getAllBrandProfiles = async (req, res) => {
  try {
    const userId = req.user.id;
    const profiles = await BrandProfile.find({ userId }).sort({ createdAt: -1 });

    if (!profiles || profiles.length === 0) {
      return res.status(404).json({ message: "No brand profiles found" });
    }

    res.json(profiles);
  } catch (err) {
    console.error("❌ Error fetching brand profiles:", err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// ✅ Get ONE specific brand profile by ID
exports.getBrandProfileById = async (req, res) => {
  try {
    const userId = req.user.id;
    const { id } = req.params;

    const profile = await BrandProfile.findOne({ _id: id, userId });
    if (!profile)
      return res.status(404).json({ message: "Brand profile not found" });

    res.json(profile);
  } catch (err) {
    console.error("❌ Error fetching brand profile by ID:", err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// ✅ Update ONE specific brand profile
exports.updateBrandProfile = async (req, res) => {
  try {
    const userId = req.user.id;
    const { id } = req.params;
    const payload = req.body;

    const updated = await BrandProfile.findOneAndUpdate(
      { _id: id, userId },
      { $set: payload },
      { new: true }
    );

    if (!updated)
      return res.status(404).json({ message: "Brand profile not found" });

    res.json({
      message: "✅ Brand profile updated successfully",
      profile: updated,
    });
  } catch (err) {
    console.error("❌ Error updating brand profile:", err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// ✅ Delete ONE brand profile
exports.deleteBrandProfile = async (req, res) => {
  try {
    const userId = req.user.id;
    const { id } = req.params;

    const deleted = await BrandProfile.findOneAndDelete({ _id: id, userId });
    if (!deleted)
      return res.status(404).json({ message: "Brand profile not found" });

    res.json({ message: "🗑️ Brand profile deleted successfully" });
  } catch (err) {
    console.error("❌ Error deleting brand profile:", err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};
