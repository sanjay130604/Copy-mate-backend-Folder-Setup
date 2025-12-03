// backend/controllers/personaController.js
const Persona = require('../models/Persona');

// Create a new persona
exports.createPersona = async (req, res) => {
  try {
    const userId = req.user.id;
    const { name, demographics, primaryGoals, painPoints } = req.body;

    // Validate required fields (informationSources removed)
    if (!name || !demographics || !primaryGoals || !painPoints) {
      return res.status(400).json({ message: "Required fields missing" });
    }

    const persona = new Persona({
      userId,
      name,
      demographics,
      primaryGoals,
      painPoints,
    });

    await persona.save();
    res.status(201).json(persona);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// Get all personas for the logged-in user
exports.getPersonas = async (req, res) => {
  try {
    const userId = req.user.id;
    const personas = await Persona.find({ userId }).sort({ createdAt: -1 });
    res.json(personas);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// Get single persona by ID
exports.getPersonaById = async (req, res) => {
  try {
    const userId = req.user.id;
    const persona = await Persona.findOne({ _id: req.params.id, userId });
    if (!persona) return res.status(404).json({ message: "Persona not found" });
    res.json(persona);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// Update persona
exports.updatePersona = async (req, res) => {
  try {
    const userId = req.user.id;
    const updated = await Persona.findOneAndUpdate(
      { _id: req.params.id, userId },
      { $set: req.body },
      { new: true }
    );

    if (!updated) return res.status(404).json({ message: "Persona not found" });
    res.json(updated);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// Delete persona
exports.deletePersona = async (req, res) => {
  try {
    const userId = req.user.id;
    const deleted = await Persona.findOneAndDelete({ _id: req.params.id, userId });
    if (!deleted) return res.status(404).json({ message: "Persona not found" });
    res.json({ message: "Persona deleted successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};
