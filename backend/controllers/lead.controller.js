const Lead = require("../models/Lead");
const Company = require("../models/Company");

// POST /api/inference
const createLeadFromInference = async (req, res) => {
  try {
    const { company, products, confidence, reasons } = req.body;

    if (!company || !products || confidence === undefined) {
      return res.status(400).json({
        message: "company, products and confidence are required"
      });
    }

    // Find company and its signals
    const companyDoc = await Company.findOne({ name: company });

    if (!companyDoc) {
      return res.status(404).json({
        message: "Company not found"
      });
    }

    // Simple scoring logic (can evolve later)
    const score = Math.round(confidence * 100);
    const urgency =
      score > 70 ? "High" :
      score > 40 ? "Medium" : "Low";

    // Create lead
    const lead = await Lead.create({
      company,
      products,
      confidence,
      reasons,
      score,
      urgency,
      sourceSignals: companyDoc.signals
    });

    res.status(201).json({
      message: "Lead created from inference",
      leadId: lead._id
    });
  } catch (error) {
    console.error("Inference error:", error.message);
    res.status(500).json({
      message: "Internal server error"
    });
  }
};

// GET /api/lead/:company
const getLeadDossier = async (req, res) => {
  try {
    const companyName = req.params.company;

    const lead = await Lead.findOne({ company: companyName })
      .sort({ createdAt: -1 })
      .populate("sourceSignals")
      .exec();

    if (!lead) {
      return res.status(404).json({
        message: "Lead not found for this company"
      });
    }

    const dossier = {
      company: lead.company,
      productFit: {
        products: lead.products,
        confidence: lead.confidence,
        reasons: lead.reasons
      },
      score: lead.score,
      urgency: lead.urgency,
      signals: lead.sourceSignals.map(s => ({
        text: s.text,
        source: s.source,
        timestamp: s.createdAt
      })),
      generatedAt: lead.createdAt
    };

    res.json(dossier);
  } catch (error) {
    console.error("Error generating dossier:", error.message);
    res.status(500).json({
      message: "Internal server error"
    });
  }
};

module.exports = {
  createLeadFromInference
};

module.exports = {
  createLeadFromInference,
  getLeadDossier
};

