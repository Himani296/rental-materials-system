const Product = require("../models/Product");
const Customer = require("../models/Customer");
const Invoice = require("../models/Invoice");
const Challan = require("../models/Challan");

exports.getDashboardStats = async (req, res) => {
  console.log("Dashboard API Hit ✅");

  try {
    const products = await Product.countDocuments();
    const customers = await Customer.countDocuments();
    const invoices = await Invoice.countDocuments();
    const Challans = await Challan.countDocuments();

    res.json({
      products,
      customers,
      invoices,
      challans
    });

  } catch (error) {
    console.log("Error in dashboard controller:", error);
    res.status(500).json({ message: error.message });
  }
};