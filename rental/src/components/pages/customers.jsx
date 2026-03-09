import "./Customers.css";
import { useState, useEffect } from "react";
import NewCustomer from "./NewCustomer";
import CustomerCSVImport from "./CustomerCSVImport";
import { getCustomers, deleteCustomer } from "../../Services/Customerservice";

function Customers() {
  const [customers, setCustomers] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [showCSVModal, setShowCSVModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [activeMenu, setActiveMenu] = useState(null);

  const filteredCustomers = customers.filter((c) =>
    c.customerName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.phone?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const fetchCustomers = async () => {
    try {
      const res = await getCustomers();
      setCustomers(res || []);
    } catch (error) {
      console.error("Error fetching customers:", error);
      setCustomers([]);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this customer?")) {
      try {
        await deleteCustomer(id);
        fetchCustomers(); // refresh list
      } catch (error) {
        console.error("Delete failed:", error);
      }
    }
  };

  useEffect(() => {
    fetchCustomers();
  }, []);
  useEffect(() => {
  const closeMenu = () => setActiveMenu(null);
  window.addEventListener("click", closeMenu);
  return () => window.removeEventListener("click", closeMenu);
}, []);


  return (
    <div className="customers-page">
      <div className="page-header">
        <h1>Customers</h1>
        <p>Keep customer master data up to date for accurate invoicing.</p>
      </div>

      <div className="customer-card">
        <div className="customer-toolbar">
          <input
            placeholder="Search by name, contact, email or phone"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <button className="primary">Search</button>
          <button onClick={fetchCustomers}>Refresh</button>
          <div className="spacer" />

          <button onClick={() => setShowCSVModal(true)}>
            Import Customers
          </button>

          <button className="primary" onClick={() => setShowModal(true)}>
            New Customer
          </button>
        </div>

        <table>
          <thead>
            <tr>
              <th>No.</th>
              <th>Name</th>
              <th>Pending Returns</th>
              <th>Pending Challans</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {filteredCustomers.length > 0 ? (
              filteredCustomers.map((c, i) => {
                const customerId = c.id || c._id;
                return (
                  <tr key={customerId}>
                    <td>{i + 1}</td>
                    <td><strong>{c.customerName}</strong></td>
                    <td>{c.pendingReturns || 0}</td>
                    <td>{c.pendingChallans || 0}</td>
                    <td>
                      <span className="status active">
                        {c.status || "Active"}
                      </span>
                    </td>

                    <td className="actions-cell">
  <button
    className="action-btn"
    onClick={(e) => {
      e.stopPropagation();
      setActiveMenu(activeMenu === customerId ? null : customerId);
    }}
  >
    ⋮
  </button>

  {activeMenu === customerId && (
    <div className="dropdown">
      <div
        className="dropdown-item"
        onClick={() => {
          alert(`Viewing ${c.customerName}`);
          setActiveMenu(null); // close after click
        }}
      >
        View
      </div>
      <div
        className="dropdown-item delete"
        onClick={() => {
          handleDelete(customerId);
          setActiveMenu(null);
        }}
      >
        Delete
      </div>
    </div>
  )}
</td>

                  </tr>
                );
              })
            ) : (
              <tr>
                <td colSpan="6" className="no-data">
                  No customers found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {showModal && (
        <NewCustomer
          closeModal={() => setShowModal(false)}
          onCustomerAdded={fetchCustomers}
        />
      )}

      {showCSVModal && (
        <CustomerCSVImport
          closeModal={() => setShowCSVModal(false)}
          onCustomerAdded={fetchCustomers}
        />
      )}
    </div>
  );
}

export default Customers;
