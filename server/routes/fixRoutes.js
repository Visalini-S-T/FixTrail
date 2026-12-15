const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const {
  addFix,
  getFixes,
  markHelpful
} = require("../controllers/fixController");

// Add a solution
router.post("/:errorId", authMiddleware, addFix);

// Get solutions for an error
router.get("/:errorId", authMiddleware, getFixes);

// Mark a solution as helpful
router.post("/helpful/:fixId", authMiddleware, markHelpful);

module.exports = router;
