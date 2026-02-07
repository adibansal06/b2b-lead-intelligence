const mongoose = require("mongoose");

const CompanySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      unique: true,
      trim: true
    },
    signals: [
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

module.exports = mongoose.model("Company", CompanySchema);
