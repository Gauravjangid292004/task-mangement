const rateLimit = require("express-rate-limit");

exports.authLimiter = rateLimit({
  windowMs: 10 * 60 * 1000, // 10 minutes
  max: 5, // max 5 requests per window per IP
  message: "Too many OTP requests, please try again later."
});

exports.apiLimiter = rateLimit({
  windowMs: 1 * 60 * 1000, // 1 minute
  max: 60, // max 60 requests per minute
  message: "Too many requests, slow down."
});
