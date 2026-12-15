const ErrorModel = require("../models/Error");
const normalizeError = require("../utils/normalizeError");
const generateFingerprint = require("../utils/fingerprint");

// Analyze and save an error
const analyzeError = async (req, res) => {
  try {
    const { title, originalLog, category, severity, tags } = req.body;

    if (!title || !originalLog || typeof originalLog !== "string" || !originalLog.trim()) {
      return res.status(400).json({
        message: "Title and a valid error log are required"
      });
    }

    const normalizedLog = normalizeError(originalLog);
    const fingerprint = generateFingerprint(originalLog);

    const existingError = await ErrorModel.findOne({
      fingerprint,
      userId: req.user.id
    });

    if (existingError) {
      return res.status(200).json({
        message: "A matching error already exists",
        isDuplicate: true,
        error: existingError
      });
    }

    const newError = await ErrorModel.create({
      title,
      originalLog,
      normalizedLog,
      fingerprint,
      category: category || "Other",
      severity: severity || "medium",
      tags: Array.isArray(tags) ? tags : [],
      userId: req.user.id
    });

    return res.status(201).json({
      message: "Error analyzed and saved successfully",
      isDuplicate: false,
      error: newError
    });
  } catch (error) {
    console.error("Analyze error:", error.message);
    return res.status(500).json({
      message: "Unable to analyze error"
    });
  }
};

// Get all errors belonging to the logged-in user
const getErrors = async (req, res) => {
  try {
    const errors = await ErrorModel.find({
      userId: req.user.id
    }).sort({ createdAt: -1 });

    return res.status(200).json({
      count: errors.length,
      errors
    });
  } catch (error) {
    console.error("Get errors:", error.message);

    return res.status(500).json({
      message: "Unable to retrieve errors"
    });
  }
};

module.exports = { analyzeError, getErrors };
