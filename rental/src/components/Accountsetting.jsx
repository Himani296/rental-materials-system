import { useState, useEffect} from "react";
import "./AccountSetting.css";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function AccountSetting() {
   const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("profile");
    const [user, setUser] = useState(null);
   
    const handleLogout = () => {
  localStorage.removeItem("userId"); // remove login session
  navigate("/login"); // main page pe bhejo
};
const handleSave = async () => {
  try {
    console.log("Save clicked ✅");

    // Example API call
    // await axios.post("API_URL", data);

    alert("Saved Successfully ✅");

  } catch (error) {
    console.log(error);
    alert("Save failed ❌");
  }
};

useEffect(() => {
    const fetchUser = async () => {
      try {
        const userId = localStorage.getItem("userId");

        if (!userId) {
          console.log("No userId found");
          return;
        }

        const response = await axios.get(
          `http://localhost:5000/api/user/${userId}`
        );

        setUser(response.data);

      } catch (error) {
        console.error("Error fetching user:", error);
      }
    };

    fetchUser();
  }, []);

  if (!user) return <p>Loading...</p>;
  return (
    <div className="account-container">

      {/* Header */}
      <div className="account-header">
        <h2>RentWaale</h2>
        <div className="header-actions">
          <span className="company-name">Nandsoft Rentals</span>
          <button className="logout-btn" onClick={handleLogout}>
  Logout
</button>
        </div>
      </div>

      {/* Tabs */}
      <div className="tabs">
        <button onClick={() => setActiveTab("profile")}>Profile</button>
        <button onClick={() => setActiveTab("preferences")}>Preferences</button>
        <button onClick={() => setActiveTab("company")}>Company</button>
        <button onClick={() => setActiveTab("password")}>Password</button>
      </div>

      {/* Content */}
      <div className="tab-content">

        {activeTab === "profile" && (
          <div>
            <label>Username (read-only)</label>
            <input type="text" value={user.username} disabled />

           <label>Display Name *</label>
<input type="text" value={user.displayName || ""} />

<label>Email</label>
<input type="email" value={user.email || ""} />
          </div>
        )}

        {activeTab === "preferences" && (
          <div>
            <label>Select Language</label>
            <select>
              <option>English</option>
              <option>Hindi</option>
              <option>Gujarati</option>
            </select>
          </div>
        )}

        {activeTab === "company" && (
          <div>
            <label>Company Name (read-only)</label>
            <input type="text" value="Nandsoft Rentals" disabled />

            <label>Legal Name</label>
            <input type="text" />

            <label>Email</label>
            <input type="email" />

            <label>Phone</label>
            <input type="text" />

            <label>Website</label>
            <input type="text" />

            <label>GST</label>
            <input type="text" />

            <label>Logo Upload</label>
            <input type="file" accept=".png,.jpg,.jpeg,.svg" />

            <label>Address Line 1</label>
            <input type="text" />

            <label>City</label>
            <input type="text" />

            <label>State</label>
            <input type="text" />

            <label>Postal Code</label>
            <input type="text" />

            <label>Country</label>
            <input type="text" />
          </div>
        )}

        {activeTab === "password" && (
          <div>
            <label>Current Password</label>
            <input type="password" />

            <label>New Password</label>
            <input type="password" />

            <label>Confirm Password</label>
            <input type="password" />
          </div>
        )}

        <button className="save-btn"onClick={handleSave}>Save Changes</button>

      </div>
    </div>
  );
}

export default AccountSetting;