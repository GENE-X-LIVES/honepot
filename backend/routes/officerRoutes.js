const express = require("express");
const router = express.Router();
const controller = require("../controllers/officerController");

router.get("/", controller.getAllOfficers);
router.post("/", controller.addOfficer);

module.exports = router;
