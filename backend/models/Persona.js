// backend/models/Persona.js
const mongoose = require('mongoose');

const PersonaSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  name: { type: String, required: true },
  demographics: { type: String, required: true },
  primaryGoals: { type: String, required: true },
  painPoints: { type: String, required: true },
  // informationSources removed per request
}, { timestamps: true });

module.exports = mongoose.model('Persona', PersonaSchema);
