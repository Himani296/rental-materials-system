import { useState } from "react";
import axios from "axios";


function RecordReturn({ challan, onClose, onSuccess }) {

  const [returnDate, setReturnDate] = useState("");
  const [items, setItems] = useState(
    challan.products.map(p => ({
      productName: p.productName,
      good: 0,
      damaged: 0,
      broken: 0,
      lost: 0,
      notes: ""
    }))
  );

  const handleChange = (index, field, value) => {
    const updated = [...items];
    updated[index][field] = Number(value);
    setItems(updated);
  };

  const handleSave = async () => {
    try {
      await axios.post("http://localhost:5000/api/returns", {
        challanId: challan._id,
        returnDate,
        items
      });

      alert("Return recorded");
      onSuccess();
      onClose();
    } catch (err) {
      alert(err.response?.data?.message || "Error");
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal">

        <h2>Record Returns</h2>

        <input
          type="date"
          value={returnDate}
          onChange={(e) => setReturnDate(e.target.value)}
        />

        {items.map((item, index) => (
          <div key={index} className="return-row">

            <h4>{item.productName}</h4>

            <input type="number" placeholder="Good"
              onChange={(e) => handleChange(index, "good", e.target.value)} />

            <input type="number" placeholder="Damaged"
              onChange={(e) => handleChange(index, "damaged", e.target.value)} />

            <input type="number" placeholder="Broken"
              onChange={(e) => handleChange(index, "broken", e.target.value)} />

            <input type="number" placeholder="Lost"
              onChange={(e) => handleChange(index, "lost", e.target.value)} />

            <textarea placeholder="Notes"
              onChange={(e) => handleChange(index, "notes", e.target.value)} />
          </div>
        ))}

        <div className="modal-actions">
          <button onClick={onClose}>Cancel</button>
          <button className="primary" onClick={handleSave}>
            Record Returns
          </button>
        </div>

      </div>
    </div>
  );
}

export default RecordReturn;