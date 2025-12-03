const mongoose = require("mongoose");

const onboardingSchema = new mongoose.Schema(
  {
    userId: { type: String, required: true },
    brandData: { type: Object, default: null },
    audience: { type: Object, default: null },
    brandVoice: { type: Object, default: null },
    completed: { type: Boolean, default: false }, // marks if all steps are filled
  },
  { timestamps: true }
);

module.exports = mongoose.model("Onboarding", onboardingSchema);
