// backend/models/Feedback.js
const mongoose = require("mongoose");

const FeedbackSchema = new mongoose.Schema(
  {
    userId: { type: String, default: "anonymous", index: true },
    copyId: { type: mongoose.Schema.Types.ObjectId, ref: "Copy", default: null },
    projectId: { type: String, default: "" },
    copy_text: { type: String, default: "" },
    feedback_text: { type: String, default: "" },
    scores: { type: mongoose.Schema.Types.Mixed, default: {} },
    ai_analysis: { type: mongoose.Schema.Types.Mixed, default: {} },
    resolved: { type: Boolean, default: false },
    resolvedBy: { type: String, default: null },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Feedback", FeedbackSchema);
