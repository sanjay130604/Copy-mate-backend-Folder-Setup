const mongoose = require("mongoose");

const CopySchema = new mongoose.Schema(
  {
    projectId: { type: String, index: true },
    userId: { type: String, index: true },
    product_name: { type: String, default: "" },
    target_audience: { type: String, default: "" },
    framework: { type: String, default: "" },
    format: { type: String, default: "" },
    tone: { type: String, default: "Neutral" },
    content: { type: String, default: "" },
    rationale: { type: String, default: "" },
    version: { type: Number, default: 1 },
    ai_meta: { type: mongoose.Schema.Types.Mixed, default: {} },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Copy", CopySchema);
