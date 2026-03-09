const Challan = require("../models/Challan");
const Return = require("../models/Return");
const Invoice = require("../models/Invoice");

/* Get challans with returns */
exports.getEligibleChallans = async (req, res) => {

  console.log("Eligible challans API hit");

  try {

    let filter = {};

    if (req.query.customerName) {
      filter.customerName = req.query.customerName;
    }

    const challans = await Challan.find(filter);

    const returns = await Return.find();

    res.json({
      challans,
      returns
    });

  } catch (err) {

    console.log(err);

    res.status(500).json({
      message: err.message
    });

  }

};


/* Create Invoice */

exports.createInvoice = async (req, res) => {

  try {

    const invoice = new Invoice(req.body);

    await invoice.save();

    res.status(201).json({
      message: "Invoice created successfully",
      invoice
    });

  } catch (err) {

    console.log(err);

    res.status(500).json({
      message: err.message
    });

  }

};