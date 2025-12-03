const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth");
const personaCtrl = require("../controllers/personaController");

router.use(auth);

router.post("/", personaCtrl.createPersona);
router.get("/", personaCtrl.getPersonas);
router.get("/:id", personaCtrl.getPersonaById);
router.put("/:id", personaCtrl.updatePersona);
router.delete("/:id", personaCtrl.deletePersona);

module.exports = router;
