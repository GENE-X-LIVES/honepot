const express = require("express");
const router = express.Router();
const controller = require("../controllers/accountController");
const auth = require("../middleware/authMiddleware");

router.get("/", auth, controller.getAccounts);
router.get("/:id", auth, controller.getAccountById);
router.post("/", auth, controller.createAccount);

module.exports = router;
