const express = require("express");
const router = express.Router();
const controller = require("../controllers/tellerController");

router.get("/", controller.getTellers);

module.exports = router;
