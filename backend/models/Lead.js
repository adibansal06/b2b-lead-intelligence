const mongoose = require("mongoose");

const LeadSchema = new mongoose.Schema(
  {
    company: {
      type: String,
      required: true
    },

    products: [
      {
        type: String
      }
    ],

    confidence: {
      type: Number,
      min: 0,
      max: 1
    },

    reasons: [
      {
        type: String
      }
    ],

    score: {
      type: Number
    },

    urgency: {
      type: String,
      enum: ["Low", "Medium", "High"]
    },

    sourceSignals: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Signal"
      }
    ]
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model("Lead", LeadSchema);
