const mongoose = require("mongoose");

const fixSchema = new mongoose.Schema(
  {
    errorId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Error",
      required: true
    },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },
    solution: {
      type: String,
      required: true,
      trim: true
    },
    steps: {
      type: [String],
      default: []
    },
    helpfulCount: {
      type: Number,
      default: 0
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Fix", fixSchema);
