import React, { useState, useEffect } from "react";
import "./Invoices.css";
import CreateInvoiceModal from "./CreateInvoicemodal";
import { getInvoices, deleteInvoice, createInvoice, updateInvoice } from "../../Services/invoiceService";

export default function Invoices() {
  const [invoices, setInvoices] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [openDropdown, setOpenDropdown] = useState(null);

  const loadInvoices = async () => {
    try {
      const res = await getInvoices();
      const invoiceList = Array.isArray(res.data)
        ? res.data
        : Array.isArray(res.data.invoices)
        ? res.data.invoices
        : [];
      setInvoices(invoiceList);
    } catch (err) {
      console.log("Error loading invoices", err);
      setInvoices([]);
    }
  };

  const handleCreate = async (invoiceData) => {
    await createInvoice(invoiceData);
    loadInvoices();
  };

  const handleDelete = async (id) => {
    await deleteInvoice(id);
    loadInvoices();
    setOpenDropdown(null);
  };

  const handleUpdate = async (id, invoiceData) => {
    await updateInvoice(id, invoiceData);
    loadInvoices();
  };

  useEffect(() => {
    loadInvoices();
  }, []);

  return (
    <div className="invoices-page">
      {/* Header */}
      <div className="page-header">
        <h1>Invoices</h1>
        <p>Generate invoices based on completed product movements.</p>
      </div>

      <div className="invoice-card">
        {/* Toolbar */}
        <div className="invoice-toolbar">
          <input
            placeholder="Search by invoice number, customer or challan"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <button className="primary">Search</button>
          <button onClick={loadInvoices}>Refresh</button>

          <div className="spacer" />

          <button className="primary" onClick={() => setShowModal(true)}>
            New Invoice
          </button>
        </div>

        {/* Table */}
        <table>
          <thead>
            <tr>
              <th>No.</th>
              <th>Invoice </th>
              <th>Customer</th>
              <th>Challan Ref</th>
              <th>Issue Date</th>
              <th>Status</th>
              <th>Total Amount</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {invoices?.length > 0 ? (
              invoices.map((inv, idx) => (
                <tr key={inv._id}>
                  <td>{idx + 1}</td>
                  <td>{inv.number}</td>
                  <td>{inv.customerName}</td>
                  <td>{inv.challanRef}</td>
                  <td>{inv.issueDate}</td>
                  <td>{inv.status}</td>
                  <td>₹ {inv.totalAmount}</td>
                  <td className="action-cell">
                    <div className="action-wrapper">
                      <span
                        className="dots"
                        onClick={() =>
                          setOpenDropdown(openDropdown === inv._id ? null : inv._id)
                        }
                      >
                        ⋮
                      </span>

                      {openDropdown === inv._id && (
                        <div className="dropdown">
                          <div onClick={() => alert("View")}>View</div>
                          <div onClick={() => handleDelete(inv._id)}>Delete</div>
                        </div>
                      )}
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="8" className="empty">
                  No invoices found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Modals */}
      {showModal && (
        <CreateInvoiceModal onClose={() => setShowModal(false)} onSave={handleCreate} />
      )}
    </div>
  );
}