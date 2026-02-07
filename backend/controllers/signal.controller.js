const Signal = require("../models/Signal");
const Company = require("../models/Company");

// GET /api/signals
const getAllSignals = async (req, res) => {
  try {
    const signals = await Signal.find().sort({ createdAt: -1 });
    res.json(signals);
  } catch (error) {
    res.status(500).json({
      message: "Internal server error"
    });
  }
};

// POST /api/signal
const createSignal = async (req, res) => {
  try {
    const { company, text, source } = req.body;

    if (!company || !text || !source) {
      return res.status(400).json({
        message: "company, text and source are required"
      });
    }

    // 1️⃣ Create signal
    const signal = await Signal.create({
      company,
      text,
      source
    });

    // 2️⃣ Find or create company
    let companyDoc = await Company.findOne({ name: company });

    if (!companyDoc) {
      companyDoc = await Company.create({
        name: company,
        signals: []
      });
    }

    // 3️⃣ Link signal to company
    companyDoc.signals.push(signal._id);
    await companyDoc.save();

    res.status(201).json({
      message: "Signal stored and linked to company",
      signalId: signal._id,
      company: companyDoc.name
    });
  } catch (error) {
    console.error("Error creating signal:", error.message);
    res.status(500).json({
      message: "Internal server error"
    });
  }
};

module.exports = {
  createSignal,
  getAllSignals
};
