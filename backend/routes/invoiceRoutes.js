const express = require("express");
const router = express.Router();

const invoiceController = require("../controllers/invoiceController");
router.get("/", (req,res)=>{
res.json({message:"Invoices API working"});
});

router.post("/", (req,res)=>{
res.json({message:"Invoice created"});
});

router.get("/eligible-challans", invoiceController.getEligibleChallans);

router.post("/create", invoiceController.createInvoice);

module.exports = router;