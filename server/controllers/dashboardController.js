const ErrorModel = require("../models/Error");
const Fix = require("../models/Fix");

const getDashboardStats = async (req, res) => {
  try {
    const userId = req.user.id;

    const [
      totalErrors,
      openErrors,
      resolvedErrors,
      totalFixes
    ] = await Promise.all([
      ErrorModel.countDocuments({ userId }),
      ErrorModel.countDocuments({ userId, status: "open" }),
      ErrorModel.countDocuments({ userId, status: "resolved" }),
      Fix.countDocuments({ userId })
    ]);

    return res.status(200).json({
      totalErrors,
      openErrors,
      resolvedErrors,
      totalFixes
    });
  } catch (error) {
    console.error("Dashboard stats error:", error.message);

    return res.status(500).json({
      message: "Unable to retrieve dashboard statistics"
    });
  }
};

module.exports = { getDashboardStats };
