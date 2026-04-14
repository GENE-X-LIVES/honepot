const express = require("express");
const router = express.Router();
const controller = require("../controllers/receiptController");

router.get("/", controller.getReceipts);
router.post("/", controller.addReceipt);

module.exports = router;
