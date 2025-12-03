// models/BrandProfile.js
const mongoose = require("mongoose");

const MessagingPillarSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, default: "" },
});

const PersonaRefSchema = new mongoose.Schema({
  personaId: { type: mongoose.Schema.Types.ObjectId, ref: "Persona" }, // optional reference
  name: { type: String, required: true },
  demographics: { type: String, default: "" },
  primaryGoals: { type: String, default: "" },
  painPoints: { type: String, default: "" },
  informationSources: { type: String, default: "" },
});

const BrandProfileSchema = new mongoose.Schema({
  userId: { type: String, required: true, index: true },
  brandName: { type: String, required: true },
  industry: { type: String, default: "" },
  missionStatement: { type: String, default: "" },
  problemStatement: { type: String, default: "" },

  // Voice
  toneSettings: {
    professional: { type: Number, default: 0 },
    friendly: { type: Number, default: 0 },
    authoritative: { type: Number, default: 0 },
    conversational: { type: Number, default: 0 },
  },
  doList: [{ type: String }],
  dontList: [{ type: String }],

  // Messaging pillars (embedded)
  messagingPillars: [MessagingPillarSchema],

  // Persona profiles (embedded snapshot)
  personaProfiles: [PersonaRefSchema],
}, { timestamps: true });

module.exports = mongoose.model("BrandProfile", BrandProfileSchema);
