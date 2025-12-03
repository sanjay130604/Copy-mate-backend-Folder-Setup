const express = require("express");
const router = express.Router();
const onboardingController = require("../controllers/onboardingController");

// Routes
router.post("/brand", onboardingController.saveBrand);
router.post("/audience", onboardingController.saveAudience);
router.post("/voice", onboardingController.saveVoice);
router.get("/", onboardingController.getAllEntries);

router.post("/step", onboardingController.saveStep);

// Get all sheets for a user
router.get("/", onboardingController.getAllSheets);

module.exports = router;
