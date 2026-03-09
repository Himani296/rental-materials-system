import { useState } from "react";
import "./Products.css";
import { useEffect } from "react";
import { addProduct } from "../../Services/productservice";

function NewProductModal({ closeModal, onProductAdded }) {
  const [formData, setFormData] = useState({
    productName: "",
    description: "",
    quantity: "",
    AvailableQty: "",
    hsnCode: "",
    chargePerDay: "",
    costPrice: "",
    minDays: "",
    displayOrder: "",
    loadingCharges: "",
    unloadingCharges: "",
    depositCharges: "",
    includeOutDate: false,
    includeInDate: false,
    status: "Active"
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value
    });
  };

  const handleSubmit = async () => {
  try {
    await addProduct(formData);
    console.log("SAVE CLICKED");
    onProductAdded();   // refresh list
    closeModal();
  } catch (error) {
    console.error("Error adding product:", error);
  }
};
  useEffect(() => {
  document.body.style.overflow = "hidden";
  return () => {
    document.body.style.overflow = "auto";
  };
}, []);

  return (
    <div className="modal-overlay">
    <div className="modal-container">
         <button className="close-btn" onClick={closeModal}>
        ✕
      </button>
  <h2>Add New Product</h2>

 <div className="form-grid">

  <div className="form-group">
    <label>Product Name <span>*</span></label>
    <input name="productName" onChange={handleChange} />
  </div>

  <div className="form-group">
    <label>SKU</label>
    <input disabled placeholder="Will be generated automatically after saving." />
  </div>

  <div className="form-group full-width">
    <label>Description</label>
    <textarea name="description" onChange={handleChange} />
  </div>

  <div className="form-group">
    <label>Quantity <span>*</span></label>
    <input type="number" name="quantity" onChange={handleChange} />
  </div>
   <div className="form-group">
    <label>AvailableQuantity <span>*</span></label>
    <input type="number" name="quantity" onChange={handleChange} />
  </div>

  <div className="form-group">
    <label>HSN Code</label>
    <input name="hsnCode" onChange={handleChange} />
  </div>

  <div className="form-group">
    <label>Charge per Day (INR) <span>*</span></label>
    <input type="number" name="chargePerDay" onChange={handleChange} />
  </div>

  <div className="form-group">
    <label>Cost Price (INR) <span>*</span></label>
    <input type="number" name="costPrice" onChange={handleChange} />
  </div>

  <div className="form-group">
    <label>Min. Days Charge for Challan <span>*</span></label>
    <input type="number" name="minDays" onChange={handleChange} />
  </div>

  <div className="form-group">
    <label>Display Order</label>
    <input type="number" name="displayOrder" onChange={handleChange} />
  </div>

  <div className="form-group">
    <label>Loading Charges (INR)</label>
    <input type="number" name="loadingCharges" onChange={handleChange} />
  </div>

  <div className="form-group">
    <label>Unloading Charges (INR)</label>
    <input type="number" name="unloadingCharges" onChange={handleChange} />
  </div>

  <div className="form-group">
    <label>Deposit Charges per Unit</label>
    <input type="number" name="depositCharges" onChange={handleChange} />
  </div>

  <div className="form-group">
    <label>Include Out Challan Date</label>
    <select name="includeOutDate" onChange={handleChange}>
      <option value={true}>Yes</option>
      <option value={false}>No</option>
    </select>
  </div>

  <div className="form-group">
    <label>Include In Challan Date</label>
    <select name="includeInDate" onChange={handleChange}>
      <option value={true}>Yes</option>
      <option value={false}>No</option>
    </select>
  </div>

  <div className="form-group">
    <label>Status</label>
    <select name="status" onChange={handleChange}>
      <option value="Active">Active</option>
      <option value="Inactive">Inactive</option>
    </select>
  </div>

</div>

  <div className="modal-buttons">
    <button type="button" onClick={handleSubmit}>
  Save
</button>
    <button onClick={closeModal}>Cancel</button>
  </div>
</div>
</div>

  );
}

export default NewProductModal;
