const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth");
const {
  getMessagingPillars,
  updateMessagingPillars,
} = require("../controllers/messagingPillarController");

router.use(auth);

router.get("/", getMessagingPillars);
router.put("/", updateMessagingPillars);

module.exports = router;
