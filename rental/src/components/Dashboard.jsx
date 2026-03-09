import {useState,useEffect}from "react";
import { Link ,useNavigate} from "react-router-dom";
import "./Dashboard.css";
import { getDashboardStats } from "../Services/dashboardService";

 function Dashboard() {

  const navigate = useNavigate();

  const [stats, setStats] = useState({
    products: 0,
    customers: 0,
    challans: 0,
    invoices: 0
  });

  // 🔐 Login token check
  useEffect(() => {

    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/login");
    }

  }, [navigate]);

  // 📊 Dashboard stats fetch
  useEffect(() => {

    const fetchStats = async () => {
      try {
        const data = await getDashboardStats();
        setStats(data);
      } catch (error) {
        console.error("Dashboard error:", error);
      }
    };

    fetchStats();

  }, []);


 
  return (
    <>

      {/* Main */}
      <main className="dashboard">
        <h1 className="page-title">Dashboard</h1>
       

        {/* Stats */}
        <div className="stats">
         <div className="stat-card">
        <p>Products</p>
        <h2>{stats.products}</h2>
        <span>Active inventory SKUs</span>
      </div>

      <div className="stat-card">
        <p>Customers</p>
        <h2>{stats.customers}</h2>
        <span>Business partners onboarded</span>
      </div>

      <div className="stat-card">
        <p>Challans</p>
        <h2>{stats.challans}</h2>
        <span>Active challans</span>
      </div>

      <div className="stat-card">
        <p>Invoices</p>
        <h2>{stats.invoices}</h2>
        <span>Invoices generated</span>
      </div>

    </div>

        {/* Table 1 */}
        <section className="card">
          <div className="card-header">
            <h3>Pending returns (per-day revenue)</h3>
            <strong>₹15.00</strong>
          </div>

          <table>
            <thead>
              <tr>
                <th>Challan</th>
                <th>Customer</th>
                <th>Created</th>
                <th>Expected Return</th>
                <th>Qty</th>
                <th>Revenue</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>CH-0001</td>
                <td>Test1</td>
                <td>24/1/2026</td>
                <td className="danger">OVERDUE</td>
                <td>10</td>
                <td className="money">₹15.00</td>
              </tr>
            </tbody>
          </table>
        </section>

        {/* Table 2 */}
        <section className="card">
          <div className="card-header">
            <h3>Invoices awaiting collection</h3>
            <strong className="pending">₹2,337.50</strong>
          </div>

          <table>
            <thead>
              <tr>
                <th>Invoice</th>
                <th>Customer</th>
                <th>Issued</th>
                <th>Status</th>
                <th>Total</th>
                <th>Pending</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>INV-2026-0001</td>
                <td>Test1</td>
                <td>24/1/2026</td>
                <td>SENT</td>
                <td>₹2,337.50</td>
                <td className="money">₹2,337.50</td>
              </tr>
            </tbody>
          </table>
        </section>
      </main>
  </>

  );
}
export default Dashboard; 
