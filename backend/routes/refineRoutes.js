const express = require("express");
const router = express.Router();
const Copy = require("../models/Copy");
const mongoose = require("mongoose");

// POST /api/refined/save
router.post("/save", async (req, res) => {
  try {
    const { projectId, refined_copy, framework, format, tone } = req.body;

    if (!refined_copy) {
      return res.status(400).json({ message: "Refined copy required" });
    }

    // Get last version
    const lastCopy = await Copy.findOne({ projectId }).sort({ version: -1 });

    const nextVersion = lastCopy ? lastCopy.version + 1 : 1;

    const newCopy = new Copy({
      projectId,
      userId: lastCopy?.userId || "anonymous",
      product_name: lastCopy?.product_name || "",
      target_audience: lastCopy?.target_audience || "",
      framework: framework || lastCopy?.framework,
      format: format || lastCopy?.format,
      tone: tone || lastCopy?.tone,
      content: refined_copy,
      rationale: "Refined version from feedback",
      version: nextVersion,
      ai_meta: {},
      createdAt: new Date(),
      updatedAt: new Date(),
    });

    await newCopy.save();

    return res.status(201).json({
      message: "Refined copy saved",
      copy: newCopy
    });

  } catch (err) {
    console.error("Save refined error:", err);
    return res.status(500).json({ message: err.message });
  }
});

module.exports = router;
