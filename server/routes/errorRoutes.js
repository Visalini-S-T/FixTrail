const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const {
  analyzeError,
  getErrors
} = require("../controllers/errorController");

router.post("/analyze", authMiddleware, analyzeError);
router.get("/", authMiddleware, getErrors);

module.exports = router;
