import { useState } from "react";
import SelectChallanStep from "./SelectChallanstep";
import FinalizeInvoiceStep from "./FinalizeInvoicestep";
import "./CreateInvoicemodal.css";

export default function CreateInvoiceModal({ onClose, onSave }) {

const [step,setStep] = useState(1);
const [selectedItems,setSelectedItems] = useState([]);

const handleSave = (invoiceData) => {

console.log("Invoice Data:",invoiceData);

if(onSave){
onSave(invoiceData);
}

onClose();

};

return(

<div className="invoice-modal-overlay">

<div className="invoice-modal">

<div className="invoice-header">

<h2>Create Invoice</h2>

<button className="close-btn" onClick={onClose}>
×
</button>

</div>

<div className="step-indicator">

<div className={`step ${step===1 ? "active":""}`}>
<span>1</span>
SELECT CHALLANS
</div>

<div className={`step ${step===2 ? "active":""}`}>
<span>2</span>
FINALIZE INVOICE
</div>

</div>

<div className="invoice-body">

{step===1 && (

<SelectChallanStep
selectedItems={selectedItems}
setSelectedItems={setSelectedItems}
onNext={()=>setStep(2)}
/>

)}

{step===2 && (

<FinalizeInvoiceStep
selectedItems={selectedItems}
onBack={()=>setStep(1)}
onSave={handleSave}
/>

)}

</div>

</div>

</div>

)

}