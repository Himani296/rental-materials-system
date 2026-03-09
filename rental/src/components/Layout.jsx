import React from "react";
import { Link, Outlet } from "react-router-dom";
import "./Dashboard.css"; // same CSS use kar sakte ho
import { useNavigate } from "react-router-dom";
import { FiSettings, FiStar } from "react-icons/fi";
function Layout() {

  const navigate = useNavigate();

  return (
    <div className="dashboard-layout">
      
      {/* Sidebar */}
      <aside className="sidebar">
        <h2 className="brand">RENTWAALE</h2>

           <nav className="menu">
          <Link to="/dashboard">Dashboard</Link>
          <Link to="/dashboard/customers">Customers</Link>
          <Link to="/dashboard/products">Products</Link>
          <Link to="/dashboard/challans">Challans</Link>
          <Link to="/dashboard/invoices">Invoices</Link>
          
           </nav>
        <div className="sidebar-footer">
          <div className="org-card">
    <div className="org-info">
      <p className="org-name">nandsoft</p>
      <span className="org-role">ADMIN</span>
    </div>

    <button
      className="account-btn"
      onClick={() => navigate("/dashboard/account")}
    >
      <FiSettings className="icon" />
      Account Settings
    </button>

  </div>
        </div>
       
      </aside>

      {/* Main Content Change Hoga */}
      <main className="dashboard">
        <Outlet />
      </main>
      
    </div>
  );
}

export default Layout;
