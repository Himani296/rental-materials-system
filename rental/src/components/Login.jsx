import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./Login.css";


function Login() {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");


   const handleLogin = async () => {
  try {
    const res = await axios.post(
      "http://localhost:5000/api/user/login",
      {
        username,
        password
      }
    );
    console.log(res.data);
    localStorage.setItem("userId", res.data._id);
    localStorage.setItem("token", res.data.token);
    localStorage.setItem("username", res.data.username);

    alert("Login Successful ✅");

    navigate("/dashboard");

  } catch (error) {
    console.log(error.response?.data || error.message);
    alert("Invalid credentials ❌");
  }
};
 
  return (
    <div className="login-page">
      {/* LEFT SECTION */}
      <div className="login-left">
        <h1>Run Rentals with Confidence</h1>
        <p>
          Keep challans, returns, invoicing, and audit trails in one command
          center. Track outstanding returns and keep business flow healthy.
        </p>

        <div className="illustration">
          <div className="card card-lg"></div>
          <div className="card card-sm"></div>
          <div className="card card-md"></div>
        </div>
      </div>

      {/* RIGHT SECTION */}
      <div className="login-right">
        <div className="login-card">
          <div className="brand">
            <div className="logo"></div>
            <div>
              <div className="brand-row">
                <span className="brand-name">RENTWAALE</span>
                <span className="beta">BETA</span>
              </div>
              <p className="tagline">Daily Rental Management</p>
            </div>
          </div>

          <h2>Sign in to continue</h2>

           <input
        type="text"
        placeholder="Username"
        onChange={(e) => setUsername(e.target.value)}
      />


         <div className="password-wrapper">
  <input
    type="password"
    placeholder="••••••••"
    value={password}
    onChange={(e) => setPassword(e.target.value)}
  />
  <span className="eye">👁</span>

          </div>

          <button onClick={handleLogin}>Login</button>
          <p className="create-account">
            Don't have an account? <span>Createone</span>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;
