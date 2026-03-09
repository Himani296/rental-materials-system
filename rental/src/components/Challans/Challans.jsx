import { useState, useEffect } from "react";
import axios from "axios";
import NewChallan from "./NewChallan";
import RecordReturn from "./RecordReturn";
import "./Challans.css";

import { getProducts } from "../../Services/productservice";
import { getChallans, deleteChallan } from "../../Services/challanService";

function Challans() {

  const [showModal, setShowModal] = useState(false);
  const [openMenu, setOpenMenu] = useState(null);
  const [challans, setChallans] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [products, setProducts] = useState([]);
  const [selectedChallan, setSelectedChallan] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [filteredChallans, setFilteredChallans] = useState([]);

  // ================= LOAD FUNCTIONS =================

  const loadCustomers = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/customers");
      setCustomers(res.data || []);
    } catch (error) {
      console.log(error);
    }
  };

  const loadProducts = async () => {
  try {
    const data = await getProducts();
    setProducts(data);
    console.log("Products Loaded:", data);  // 👈 check this in console
  } catch (err) {
    console.error("Product load error:", err);
  }
};

  const loadChallan = async () => {
    try {
      const data = await getChallans();
      setChallans(data || []);
    } catch (error) {
      console.log(error);
    }
  };

  // ================= PAGE LOAD =================

  useEffect(() => {
    loadCustomers();
    loadProducts();
    loadChallan();
  }, []);

  // filtered list sync
  useEffect(() => {
    setFilteredChallans(challans);
  }, [challans]);
  useEffect(() => {
  console.log("Products State:", products);
}, [products]);

  // ================= SAVE =================

  const handleSave = (newChallan) => {
    setChallans((prev) => [...prev, newChallan]);
    setShowModal(false);
  };

  // ================= DELETE =================

  const handleDelete = async (id) => {
    try {
      await deleteChallan(id);
      loadChallan();
    } catch (error) {
      console.log(error);
    }
  };

  // ================= SEARCH =================

  const handleSearch = () => {
    const filtered = challans.filter((c) =>
      c.customerName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.referenceNo?.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredChallans(filtered);
  };

  return (
    <div className="challan-page">

      <div className="page-header">
        <h1>Challan</h1>
        <p>
          Track every product movement with customers and capture returns for
          accurate invoicing.
        </p>
      </div>

      <div className="challan-card">

        <div className="challan-toolbar">

          <input
            type="text"
            placeholder="Search by challan reference or customer"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />

          <button className="primary" onClick={handleSearch}>
            Search
          </button>

          <button onClick={loadChallan}>
            Refresh
          </button>

          <div className="spacer"></div>

          <button
            className="primary"
            onClick={() => setShowModal(true)}
          >
            New Challan
          </button>

        </div>

        <table className="challan-table">
          <thead>
            <tr>
              <th>No.</th>
              <th>CHALLAN/CUSTOMER</th>
              <th>PRODUCTS</th>
              <th>QUANTITY OUT</th>
              <th>QUANTITY RETURNED</th>
              <th>STATUS</th>
              <th>ACTIONS</th>
            </tr>
          </thead>

          <tbody>
            {filteredChallans.map((c, index) => (
              <tr key={c._id}>
                <td>{index + 1}</td>
                <td>{c.referenceNo}</td>
                <td>{c.customerName}</td>
                <td>{c.quantityOut}</td>
                <td>{c.quantityReturned || 0}</td>
                <td>{c.status}</td>
                <td>
                  <div className="action-wrapper">
                    <button
                      className="dots-btn"
                      onClick={() =>
                        setOpenMenu(openMenu === c._id ? null : c._id)
                      }
                    >
                      ⋮
                    </button>

                    {openMenu === c._id && (
                      <div className="dropdown-menu">
                        <button>View</button>
                        <button onClick={() => setSelectedChallan(c)}>
                          Return
                        </button>
                        <button>Edit</button>
                        <button
                          className="delete"
                          onClick={() => handleDelete(c._id)}
                        >
                          Delete
                        </button>
                      </div>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showModal && (
        <NewChallan
          customers={customers}
          products={products}
          onSave={handleSave}
          onClose={() => setShowModal(false)}
        />
      )}

      {selectedChallan && (
        <RecordReturn
          challan={selectedChallan}
          onClose={() => setSelectedChallan(null)}
          onSuccess={loadChallan}
        />
      )}

    </div>
  );
}

export default Challans;