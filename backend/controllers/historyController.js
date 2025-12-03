// backend/controllers/historyController.js
const Copy = require("../models/Copy");

// ✅ Get latest version per project
exports.getHistory = async (req, res) => {
  try {
    const copies = await Copy.aggregate([
      { $sort: { createdAt: -1 } },
      {
        $group: {
          _id: "$projectId",
          doc: { $first: "$$ROOT" },
        },
      },
      { $replaceRoot: { newRoot: "$doc" } },
      { $sort: { createdAt: -1 } },
    ]);

    return res.json(copies);
  } catch (error) {
    console.error("Error fetching history:", error);
    return res.status(500).json({ message: "Server error while fetching history" });
  }
};

// ✅ Get single copy by ID
exports.getCopyById = async (req, res) => {
  try {
    const copy = await Copy.findById(req.params.id);
    if (!copy) return res.status(404).json({ message: "Copy not found" });
    return res.json(copy);
  } catch (error) {
    console.error("Error fetching copy by id:", error);
    return res.status(500).json({ message: "Server error" });
  }
};

// ✅ Delete copy
exports.deleteCopy = async (req, res) => {
  try {
    const deleted = await Copy.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: "Copy not found" });
    return res.json({ message: "Copy deleted successfully" });
  } catch (error) {
    console.error("Error deleting copy:", error);
    return res.status(500).json({ message: "Error deleting copy" });
  }
};
