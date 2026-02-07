const Company = require("../models/Company");

// GET /api/company/:name
const getCompanyProfile = async (req, res) => {
  try {
    const companyName = req.params.name;

    const company = await Company.findOne({ name: companyName })
      .populate("signals")
      .exec();

    if (!company) {
      return res.status(404).json({
        message: "Company not found"
      });
    }

    res.json(company);
  } catch (error) {
    console.error("Error fetching company:", error.message);
    res.status(500).json({
      message: "Internal server error"
    });
  }
};

module.exports = {
  getCompanyProfile
};
