const express = require("express");
const router = express.Router();

const {
  getCompanyProfile
} = require("../controllers/company.controller");

// GET /api/company/:name
router.get("/company/:name", getCompanyProfile);

module.exports = router;
