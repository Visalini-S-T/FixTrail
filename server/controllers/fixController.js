const Fix = require("../models/Fix");
const ErrorModel = require("../models/Error");

// Add a solution to an error
const addFix = async (req, res) => {
  try {
    const { errorId } = req.params;
    const { solution, steps } = req.body;

    if (!solution || typeof solution !== "string" || !solution.trim()) {
      return res.status(400).json({
        message: "A solution is required"
      });
    }

    const existingError = await ErrorModel.findOne({
      _id: errorId,
      userId: req.user.id
    });

    if (!existingError) {
      return res.status(404).json({
        message: "Error not found"
      });
    }

    const newFix = await Fix.create({
      errorId,
      userId: req.user.id,
      solution: solution.trim(),
      steps: Array.isArray(steps) ? steps : []
    });

    return res.status(201).json({
      message: "Solution saved successfully",
      fix: newFix
    });
  } catch (error) {
    console.error("Add fix error:", error.message);

    return res.status(500).json({
      message: "Unable to save solution"
    });
  }
};

// Get all solutions for an error
const getFixes = async (req, res) => {
  try {
    const { errorId } = req.params;

    const existingError = await ErrorModel.findOne({
      _id: errorId,
      userId: req.user.id
    });

    if (!existingError) {
      return res.status(404).json({
        message: "Error not found"
      });
    }

    const fixes = await Fix.find({
      errorId,
      userId: req.user.id
    }).sort({ createdAt: -1 });

    return res.status(200).json({
      count: fixes.length,
      fixes
    });
  } catch (error) {
    console.error("Get fixes error:", error.message);

    return res.status(500).json({
      message: "Unable to retrieve solutions"
    });
  }
};

// Mark a solution as helpful
const markHelpful = async (req, res) => {
  try {
    const { fixId } = req.params;

    const updatedFix = await Fix.findOneAndUpdate(
      {
        _id: fixId,
        userId: req.user.id
      },
      { $inc: { helpfulCount: 1 } },
      { new: true, runValidators: true }
    );

    if (!updatedFix) {
      return res.status(404).json({
        message: "Solution not found"
      });
    }

    return res.status(200).json({
      message: "Feedback submitted successfully",
      helpfulCount: updatedFix.helpfulCount
    });
  } catch (error) {
    console.error("Mark helpful error:", error.message);

    return res.status(500).json({
      message: "Unable to submit feedback"
    });
  }
};

module.exports = { addFix, getFixes, markHelpful };
