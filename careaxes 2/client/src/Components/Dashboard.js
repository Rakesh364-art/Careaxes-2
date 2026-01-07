import { Link } from "react-router-dom";

function Dashboard() {
  return (
    <div className="dashboard">
      <h1>Dashboard</h1>
      <p>Login successful 🎉</p>
      <br></br>

      <Link to="/" >Login</Link>
    </div>
  );
}

export default Dashboard;


