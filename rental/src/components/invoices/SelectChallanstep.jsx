import { useEffect, useState } from "react";
import axios from "axios";

export default function SelectChallanStep({ selectedItems, setSelectedItems, onNext }) {

const [rows,setRows] = useState([]);

useEffect(()=>{
  loadReturns();
},[]);

const loadReturns = async () => {

try{

const res = await axios.get(
"http://localhost:5000/api/invoices/eligible-challans"
);

const challans = res.data.challans || [];

const tableRows = [];

challans.forEach(challan => {

challan.items.forEach(item => {

tableRows.push({

challanId: challan._id,
challanRef: challan.referenceNo,
customer: challan.customerName,
itemId: item._id,
productName: item.productName,
quantityOut: item.quantityOut

});

});

});

setRows(tableRows);

}catch(err){

console.log("Error loading challans",err);

}

};

const handleSelect = (row,checked)=>{

if(checked){

setSelectedItems(prev => [...prev,row]);

}else{

setSelectedItems(
prev => prev.filter(i=>i.itemId!==row.itemId)
);

}

};

return(

<div>

<h3>Select Challan Items</h3>

<table border="1" cellPadding="6">

<thead>
<tr>
<th>Select</th>
<th>Challan</th>
<th>Customer</th>
<th>Product</th>
<th>Qty Out</th>
</tr>
</thead>

<tbody>

{rows.map(row=>(

<tr key={row.itemId}>

<td>

<input
type="checkbox"
onChange={(e)=>handleSelect(row,e.target.checked)}
/>

</td>

<td>{row.challanRef}</td>

<td>{row.customer}</td>

<td>{row.productName}</td>

<td>{row.quantityOut}</td>

</tr>

))}

</tbody>

</table>

<br/>

<button
onClick={onNext}
disabled={selectedItems.length===0}
>
Continue to Review
</button>

</div>

)

}