const express = require("express");
const { requestOTP, verifyOTP } = require("../controllers/auth.controller");
const router = express.Router();

router.post("/request-otp", requestOTP);
router.post("/verify-otp", verifyOTP);

module.exports = router;
