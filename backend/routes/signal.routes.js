const express = require("express");
const router = express.Router();

const {
  createSignal,
  getAllSignals
} = require("../controllers/signal.controller");

// POST /api/signal
router.post("/signal", createSignal);

// GET /api/signals
router.get("/signals", getAllSignals);

module.exports = router;
