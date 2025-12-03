
// routes/brandProfileRoutes.js
const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth");
const brandCtrl = require("../controllers/brandController");

router.use(auth);

// Create a new brand profile
router.post("/", brandCtrl.createBrandProfile);

// Get all brand profiles for this user
router.get("/", brandCtrl.getAllBrandProfiles);

// Get one brand profile by ID
router.get("/:id", brandCtrl.getBrandProfileById);

// Update one brand profile by ID
router.put("/:id", brandCtrl.updateBrandProfile);

// Delete one brand profile by ID
router.delete("/:id", brandCtrl.deleteBrandProfile);

module.exports = router;
