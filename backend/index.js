const leadRoutes = require("./routes/lead.routes");
const companyRoutes = require("./routes/company.routes");
const signalRoutes = require("./routes/signal.routes");

require("dotenv").config();
const connectDB = require("./db");

connectDB();

const express = require("express");
const app = express();

app.use(express.json());
app.use("/api", signalRoutes);
app.use("/api", companyRoutes);
app.use("/api", leadRoutes);




// TEMP in-memory storage (acts like DB for now)
const signals = [];
const companies = {};
const leads = [];
const feedbacks = [];


// Health check
app.get("/", (req, res) => {
  res.send("Backend is running");
});

// Ingest signal (news / tender / rss)
app.post("/api/signal", (req, res) => {
  const { company, text, source } = req.body;

  const signal = {
    id: signals.length + 1,
    text,
    source,
    timestamp: new Date()
  };

  signals.push({ company, ...signal });

  // Group by company
  if (!companies[company]) {
    companies[company] = {
      company,
      signals: []
    };
  }

  companies[company].signals.push(signal);

  res.json({
    message: "Signal stored and linked to company",
    companyProfile: companies[company]
  });
});
app.get("/api/company/:name", (req, res) => {
  const companyName = req.params.name;

  if (!companies[companyName]) {
    return res.status(404).json({ message: "Company not found" });
  }

  res.json(companies[companyName]);
});
app.get("/api/lead/:company", (req, res) => {
  const companyName = req.params.company;

  if (!companies[companyName]) {
    return res.status(404).json({ message: "Company not found" });
  }

  const company = companies[companyName];

  // Placeholder inference (AI team will replace this later)
  const inferredProducts = ["HSD", "LDO"];
  const reasons = ["Captive power related signal detected"];

  const lead = {
    leadId: leads.length + 1,
    company: company.company,
    signals: company.signals,
    productFit: {
      products: inferredProducts,
      reasons
    },
    score: 75,
    urgency: "High",
    createdAt: new Date()
  };

  leads.push(lead);

  res.json(lead);
});
app.post("/api/feedback", (req, res) => {
  const { leadId, status, notes } = req.body;

  const feedback = {
    leadId,
    status, // Accepted | Rejected | Converted
    notes,
    timestamp: new Date()
  };

  feedbacks.push(feedback);

  res.json({
    message: "Feedback recorded",
    feedback
  });
});
app.post("/api/notify", (req, res) => {
  const { leadId, channel } = req.body;

  const notification = {
    leadId,
    channel, // WhatsApp / Email / Teams
    status: "Triggered (Mock)",
    timestamp: new Date()
  };

  res.json({
    message: "Notification triggered",
    notification
  });
});



// View all signals
app.get("/api/signals", (req, res) => {
  res.json(signals);
});

app.listen(5000, () => {
  console.log("Backend running on port 5000");
});
