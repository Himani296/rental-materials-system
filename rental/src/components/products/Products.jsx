import "./Products.css";
import { useEffect, useState } from "react";
import { getProducts, deleteProduct } from "../../Services/productservice";
import NewProductModal from "./NewProductModal";
import ImportProductsModal from "./ProductCSVimport";

export default function Products() {
  const [products, setProducts] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [showImport, setShowImport] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  const loadProducts = async () => {
    try {
      const data = await getProducts();
      setProducts(data || []);
    } catch (error) {
      console.log(error);
      setProducts([]);
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteProduct(id);
      loadProducts();
      setOpenDropdown(null);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    loadProducts();
  }, []);

  return (
    <div className="products-page">
      {/* Header */}
      <div className="page-header">
        <h1>Products</h1>
        <p>
          Configure inventory SKUs with default pricing before recording moments.
        </p>
      </div>

      <div className="product-card">
        {/* Toolbar */}
        <div className="product-toolbar">
          <input
            placeholder="Search by name, SKU or description"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <button className="primary">Search</button>
          <button onClick={loadProducts}>Refresh</button>

          <div className="spacer" />

          <button onClick={() => setShowImport(true)}>Import Products</button>
          <button className="primary" onClick={() => setShowModal(true)}>
            New Product
          </button>
        </div>

        {/* Table */}
        <table>
          <thead>
            <tr>
              <th>No.</th>
              <th>Name</th>
              <th>Available</th>
              <th>Pending Return</th>
              <th>Charge / Day</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {products?.length > 0 ? (
              products.map((p, i) => (
                <tr key={p.id || i}>
                  <td>{i + 1}</td>
                  <td>
                    <strong>{p.productName}</strong>
                    <div className="muted">{p.sku}</div>
                  </td>
                  <td>{p.available || 0}</td>
                  <td>{p.pendingReturn || 0}</td>
                  <td>₹ {p.chargePerDay || 0}</td>
                  <td>
                    <span className="status active">{p.status || "Active"}</span>
                  </td>
                  <td className="action-cell">
                    <div className="action-wrapper">
                      <span
                        className="dots"
                        onClick={() =>
                          setOpenDropdown(openDropdown === p._id ? null : p._id)
                        }
                      >
                        ⋮
                      </span>

                      {openDropdown === p._id && (
                        <div className="dropdown">
                          <div onClick={() => handleDelete(p._id)}>Delete</div>
                        </div>
                      )}
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="7" className="empty">
                  No products found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {showModal && (
        <NewProductModal
          closeModal={() => setShowModal(false)}
          onProductAdded={loadProducts}
        />
      )}

      {showImport && (
        <ImportProductsModal
          closeModal={() => setShowImport(false)}
          onImportSuccess={loadProducts}
        />
      )}
    </div>
  );
}