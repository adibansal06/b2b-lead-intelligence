const mongoose = require("mongoose");

const SignalSchema = new mongoose.Schema(
  {
    company: {
      type: String,
      required: true,
      trim: true
    },
    text: {
      type: String,
      required: true
    },
    source: {
      type: String,
      required: true
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model("Signal", SignalSchema);
