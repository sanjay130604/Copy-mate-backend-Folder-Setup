const mongoose = require("mongoose");

const MessagingPillarSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
});

const BrandVoiceSchema = new mongoose.Schema(
  {
    userId: { type: String, index: true, required: true },
    name: String,
    industry: String,
    description: String,
    formal: { type: Number, default: 50 },
    serious: { type: Number, default: 50 },
    conservative: { type: Number, default: 50 },
    matterOfFact: { type: Number, default: 50 },

    messagingPillars: { type: [MessagingPillarSchema], default: [] },
    wordsToUse: { type: [String], default: [] },
    wordsToAvoid: { type: [String], default: [] },
  },
  { timestamps: true }
);

// ✅ FIX: Prevent OverwriteModelError
module.exports =
  mongoose.models.BrandVoice ||
  mongoose.model("BrandVoice", BrandVoiceSchema);
