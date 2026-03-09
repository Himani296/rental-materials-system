import { useState } from "react";
import Papa from "papaparse";
import { addCustomersBulk } from "../../Services/Customerservice";
import "./CustomerCSVImport.css";

export default function CustomerCSVImport({ closeModal, onCustomerAdded }) {
  const [preview, setPreview] = useState([]);
  const [fullData, setFullData] = useState([]);
  const [fileName, setFileName] = useState("");

  const handleCSVUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setFileName(file.name);

    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: (results) => {
        const data = results.data.slice(0, 500);
        setPreview(data.slice(0, 5));
        setFullData(data);
      },
    });
  };

  const handleImport = async () => {
    if (!fullData.length) return alert("No data to import");
    await addCustomersBulk(fullData);
    onCustomerAdded();
    closeModal();
  };

  return (
    <div className="modal-overlay">
      <div className="csv-modal">

        {/* Header */}
        <div className="modal-header">
          <h2>Import Customers</h2>
          <button className="close-btn" onClick={closeModal}>×</button>
        </div>

        {/* Info Box */}
        <div className="info-box">
          <div>
            Download the sample CSV to see the required format.
            Import always creates new parties and never updates existing records.
          </div>
          <button className="download-btn">
            Download sample CSV
          </button>
        </div>

        {/* File Upload */}
        <div className="form-group">
          <label>CSV File</label>

          <div className="file-input-wrapper">
            <input
              type="file"
              accept=".csv"
              id="csvUpload"
              onChange={handleCSVUpload}
              hidden
            />
            <label htmlFor="csvUpload" className="file-btn">
              Choose file
            </label>
            <span className="file-name">
              {fileName || "No file chosen"}
            </span>
          </div>

          <small>Maximum 500 rows per import.</small>
        </div>

        {/* Preview Table */}
        {preview.length > 0 && (
          <div className="preview-table">
            <table>
              <thead>
                <tr>
                  {Object.keys(preview[0]).map((col, i) => (
                    <th key={i}>{col}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {preview.map((row, i) => (
                  <tr key={i}>
                    {Object.values(row).map((val, j) => (
                      <td key={j}>{val}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Buttons */}
        <div className="button-row">
          <button className="cancel-btn" onClick={closeModal}>
            Close
          </button>
          <button className="import-btn" onClick={handleImport}>
            Import Customers
          </button>
        </div>

      </div>
    </div>
  );
}
