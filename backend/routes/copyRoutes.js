const express = require("express");
const router = express.Router();
const copyController = require("../controllers/copyController");
// const auth = require("../middleware/auth"); // remove for now

// ❌ OLD
// router.post("/", auth, copyController.saveCopy);

// ✅ NEW — allow saving without auth
router.post("/", copyController.saveCopy);

module.exports = router;
