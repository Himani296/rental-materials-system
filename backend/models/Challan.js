const mongoose = require("mongoose");

const challanSchema = new mongoose.Schema(
{
referenceNo:{
type:String,
required:true,
unique:true
},

customerName:{
type:String,
required:true
},

items:[
{
productName:{
type:String,
required:true
},

quantityOut:{
type:Number,
required:true
}
}
],

quantityReturned:{
type:Number,
default:0
},

status:{
type:String,
default:"Active"
}
},
{timestamps:true}
);

module.exports = mongoose.model("Challan",challanSchema);