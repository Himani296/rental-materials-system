import {useState} from "react";
import {createInvoice} from "../../Services/invoiceService";

export default function FinalizeInvoiceStep({selectedItems,onBack,onSave}){

const [issueDate,setIssueDate]=useState("");

const save=async()=>{

const invoiceData = {
issueDate,
items:selectedItems
};

await createInvoice(invoiceData);

if(onSave){
onSave(invoiceData);
}

}

return(

<div>

<h3>Finalize Invoice</h3>

<label>Issue Date</label>

<input
type="date"
value={issueDate}
onChange={e=>setIssueDate(e.target.value)}
/>

<br/><br/>

<button onClick={onBack}>Back</button>

<button onClick={save}>Create Invoice</button>

</div>

)

}