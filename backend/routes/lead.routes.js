const express = require("express");
const router = express.Router();

const {
  createLeadFromInference,
  getLeadDossier
} = require("../controllers/lead.controller");

// POST /api/inference
router.post("/inference", createLeadFromInference);

// GET /api/lead/:company
router.get("/lead/:company", getLeadDossier);

module.exports = router;
