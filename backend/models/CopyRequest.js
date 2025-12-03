// backend/models/CopyRequest.js
const mongoose = require('mongoose');

const CopyRequestSchema = new mongoose.Schema(
  {
    userId: { type: String, required: true },
    projectId: { type: String, required: true },
    product_name: { type: String, default: '' },
    target_audience: { type: String, default: '' },
    framework: { type: String, default: '' },
    format: { type: String, default: '' },
    tone: { type: String, default: 'Neutral' },
    revision_instruction: { type: String, default: '' },
    persona_keywords: { type: [String], default: [] },
    length_range: { type: String, default: '' },
    status: { type: String, default: 'pending' },
    generatedCopyId: { type: mongoose.Schema.Types.ObjectId, ref: 'Copy' },
    lastError: { type: String, default: null },
  },
  { timestamps: true }
);

module.exports = mongoose.model('CopyRequest', CopyRequestSchema);
