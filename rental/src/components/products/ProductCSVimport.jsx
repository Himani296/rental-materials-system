import { useState } from "react";
import Papa from "papaparse";
import "./Products.css";

export default function ImportProductsModal({ closeModal, onImportSuccess }) {
  const [previewData, setPreviewData] = useState([]);
  const [fileData, setFileData] = useState([]);

  const handleFileUpload = (e) => {
    const file = e.target.files[0];

    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: function (results) {
        if (results.data.length > 500) {
          alert("Maximum 500 rows allowed.");
          return;
        }

        setFileData(results.data);
        setPreviewData(results.data.slice(0, 5));
      }
    });
  };

  const handleImport = async () => {
    try {
      // API call here
      // await bulkImportProducts(fileData)

      alert("Products imported successfully!");
      onImportSuccess();
      closeModal();
    } catch (err) {
      alert("Import failed");
    }
  };

  const downloadSampleCSV = () => {
    const sample = [
      {
        "Product Name": "Chair",
        Description: "Plastic chair",
        "HSN Code": "9401",
        Quantity: 10,
        "Cost Price": 500,
        "Charge Per Day": 50,
        "Min Days Charge For Order": 1,
        "Include Out Date For Calculations": "Yes",
        "Include In Date For Calculations": "No",
        "Loading Charges": 20,
        "Unloading Charges": 20,
        "Deposit Charge Per Unit": 100,
        "Display Order": 1
      }
    ];

    const csv = Papa.unparse(sample);
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "sample_products.csv";
    link.click();
  };

  return (
    <div className="modal-overlay">
      <div className="modal-container">

        <button className="close-btn" onClick={closeModal}>✕</button>
        <h2>Import Products (CSV)</h2>

        <p className="import-info">
          • Max 500 rows allowed<br/>
          • Only new products will be created<br/>
          • First 5 rows preview will be shown
        </p>

        <button onClick={downloadSampleCSV} className="secondary">
          Download Sample CSV
        </button>

        <input type="file" accept=".csv" onChange={handleFileUpload} />

        {previewData.length > 0 && (
          <>
            <h4>Preview (First 5 Rows)</h4>
            <div className="preview-table">
              <table>
                <thead>
                  <tr>
                    {Object.keys(previewData[0]).map((key) => (
                      <th key={key}>{key}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {previewData.map((row, i) => (
                    <tr key={i}>
                      {Object.values(row).map((val, idx) => (
                        <td key={idx}>{val}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}

        <div className="modal-buttons">
          <button onClick={handleImport} className="primary">
            Import
          </button>
          <button onClick={closeModal}>Cancel</button>
        </div>

      </div>
    </div>
  );
}