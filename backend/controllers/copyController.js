// backend/controllers/copyController.js
const mongoose = require("mongoose");
const Copy = require("../models/Copy");
const CopyRequest = require("../models/CopyRequest");

// ✅ Save Copy (manual save only)
exports.saveCopy = async (req, res) => {
  try {
    const userId = req.user?.id || req.body.userId || "anonymous";
    const {
      projectId: incomingProjectId,
      content,
      rationale,
      ai_meta,
      product_name,
      target_audience,
      framework,
      format,
      tone,
    } = req.body;

    if (!content || !product_name) {
      return res
        .status(400)
        .json({ message: "Content and product name are required" });
    }

    const projectId =
      incomingProjectId || new mongoose.Types.ObjectId().toString();

    // ✅ Create new version each time Save is clicked
    const lastCopy = await Copy.findOne({ projectId }).sort({ version: -1 });
    const nextVersion = lastCopy ? lastCopy.version + 1 : 1;

    const newCopy = new Copy({
      projectId,
      content,
      rationale: rationale || "",
      ai_meta: ai_meta || {},
      version: nextVersion,
      userId,
      product_name,
      target_audience: target_audience || "",
      framework: framework || "",
      format: format || "",
      tone: tone || "Neutral",
    });

    await newCopy.save();

    // ✅ Update CopyRequest if exists
    await CopyRequest.findOneAndUpdate(
      { projectId },
      { generatedCopyId: newCopy._id, status: "saved" },
      { new: true }
    );

    return res.status(201).json({
      message: "✅ Copy saved successfully!",
      copy: newCopy,
    });
  } catch (err) {
    console.error("❌ Error saving copy:", err);
    return res.status(500).json({ message: "Server error", error: err.message });
  }
};
