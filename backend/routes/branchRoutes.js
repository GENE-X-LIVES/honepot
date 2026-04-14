const express = require("express");
const router = express.Router();
const controller = require("../controllers/branchController");

router.get("/", controller.getBranches);
router.post("/", controller.createBranch);

module.exports = router;
