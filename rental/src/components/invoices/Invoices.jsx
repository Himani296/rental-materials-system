import React, { useState, useEffect } from "react";
import "./Invoices.css";
import CreateInvoiceModal from "./CreateInvoicemodal";
import { getInvoices, deleteInvoice, createInvoice, updateInvoice } from "../../Services/invoiceService";

export default function Invoices() {

const [invoices, setInvoices] = useState([]);
const [showModal, setShowModal] = useState(false);

const loadInvoices = async () => {

try{

const res = await getInvoices();

setInvoices(res.data || []);

}catch(err){

console.log("Error loading invoices",err);

}

};

// Create invoice
const handleCreate = async (invoiceData) => {

await createInvoice(invoiceData);

loadInvoices();

};

// Delete invoice
const handleDelete = async (id) => {

await deleteInvoice(id);

loadInvoices();

};

// Update invoice
const handleUpdate = async (id, invoiceData) => {

await updateInvoice(id, invoiceData);

loadInvoices();

};

useEffect(() => {

loadInvoices();

}, []);

return (

<div className="page-wrapper">

<div className="card-container">

<h1>Invoices</h1>
<p>Generate invoices based on completed product movements.</p>

<button
className="primary-btn"
onClick={() => setShowModal(true)}
>
New Invoice
</button>

<table className="invoice-table">

<thead>
<tr>
<th>No.</th>
<th>Invoice #</th>
<th>Customer</th>
<th>Challan Ref</th>
<th>Issue Date</th>
<th>Status</th>
<th>Total Amount</th>
<th>Actions</th>
</tr>
</thead>

<tbody>

{invoices?.map((inv, idx) => (

<tr key={inv._id}>

<td>{idx + 1}</td>
<td>{inv.number}</td>
<td>{inv.customerName}</td>
<td>{inv.challanRef}</td>
<td>{inv.issueDate}</td>
<td>{inv.status}</td>
<td>₹ {inv.totalAmount}</td>

<td>

<button onClick={() => alert("View")}>
View
</button>

<button onClick={() => handleDelete(inv._id)}>
Delete
</button>

</td>

</tr>

))}

</tbody>

</table>

</div>

{showModal && (

<CreateInvoiceModal
onClose={() => setShowModal(false)}
onSave={handleCreate}
/>

)}

</div>

);

}