const prisma = require("../config/db");

exports.logActivity = (type, message) => async (req, res, next) => {
  try {
    if (req.user) {
      await prisma.activityLog.create({
        data: {
          type,
          message,
          userId: req.user.id,
        },
      });
    }
  } catch (err) {
    console.error("Logging Error:", err);
  }
  next();
};
