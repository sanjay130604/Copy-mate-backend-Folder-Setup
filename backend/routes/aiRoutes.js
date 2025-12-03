// module.exports = router;

// backend/routes/aiRoutes.js
const express = require("express");
const router = express.Router();
const aiController = require("../controllers/aiController");

// POST /api/ai/generate -> generate and save (from body or existing CopyRequest id)
router.post("/generate", aiController.generateAndSaveCopy);

// POST /api/ai/generate/from-request -> generate from request body (no CopyRequest doc)
router.post("/generate/from-request", aiController.generateFromRequest);

router.post("/feedback/analyze-copy", aiController.analyzeFeedbackForCopy);

// optional: frameworks proxy endpoints if you still need them
router.get("/frameworks", aiController.getFrameworksProxy);
router.post("/framework/suggest", aiController.suggestFrameworkProxy);

module.exports = router;
