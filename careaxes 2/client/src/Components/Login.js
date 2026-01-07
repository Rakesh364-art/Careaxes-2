 import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    const res = await axios.post("http://localhost:5000/login", {
      username,
      password,
    });

    if (res.data.success) {
      navigate("/dashboard");
    } else {
      alert(res.data.message);
    }
  };

  return (
    <div className="login-page">
      {/* LEFT IMAGE */}
      <div className="left-panel">
        <div className="overlay">
          <h2>
            Welcome to Careaxes — The Heartbeat of Smart Hospitals.
          </h2>
          <p>
            Because every second counts in healthcare — CareAxes makes it simple.
          </p>
        </div>
      </div>

      {/* RIGHT FORM */}
      <div className="right-panel">
        <h1 className="logo">careaxes</h1>
        <p className="welcome">Welcome to Careaxes.</p>

        <form onSubmit={handleSubmit}>
          <label>Username</label>
          <input
            placeholder="Enter Username"
            onChange={(e) => setUsername(e.target.value)}
            required
          />

          <label>Password</label>
          <input
            type="password"
            placeholder="Enter password"
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <p className="forgot">Forgot your password?</p>

          <button type="submit" className="signin">
            Sign In
          </button>

          <button type="button" className="queue">
            Queue Management
          </button>
        </form>

        <p className="version">Version 2.12</p>
      </div>
    </div>
  );
}

export default Login;



