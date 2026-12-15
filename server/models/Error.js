const mongoose = require("mongoose");

const errorSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true
    },
    originalLog: {
      type: String,
      required: true
    },
    normalizedLog: {
      type: String,
      required: true
    },
    fingerprint: {
      type: String,
      required: true,
      index: true
    },
    category: {
      type: String,
      default: "Other"
    },
    severity: {
      type: String,
      enum: ["low", "medium", "high", "critical"],
      default: "medium"
    },
    tags: {
      type: [String],
      default: []
    },
    status: {
      type: String,
      enum: ["open", "resolved"],
      default: "open"
    },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model("Error", errorSchema);
