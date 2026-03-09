const Return = require("../models/Return");
const Challan = require("../models/Challan");

exports.recordReturn = async (req, res) => {
  try {
    const { challanId, returnDate, items } = req.body;

    const challan = await Challan.findById(challanId);
    if (!challan) return res.status(404).json({ message: "Challan not found" });

    for (let item of items) {
      const product = challan.products.find(
        (p) => p.productName === item.productName
      );

      if (!product)
        return res.status(400).json({ message: "Product not found in challan" });

      const totalReturned =
        item.good + item.damaged + item.broken + item.lost;

      const outstanding =
        product.quantityOut - product.quantityReturned;

      if (totalReturned > outstanding)
        return res.status(400).json({
          message: `Return quantity exceeds outstanding for ${item.productName}`
        });

      if (totalReturned <= 0)
        return res.status(400).json({
          message: "At least one quantity required"
        });

      product.quantityReturned += totalReturned;
    }

    await challan.save();

    const newReturn = await Return.create({
      challanId,
      returnDate,
      items
    });

    res.status(201).json(newReturn);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};