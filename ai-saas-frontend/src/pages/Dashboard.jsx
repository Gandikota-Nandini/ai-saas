import { useEffect, useState } from "react";
import { getDashboard } from "../api/dashboard";
import { useNavigate } from "react-router-dom";
function Dashboard() {
  const [data, setData] = useState("");
  const navigate = useNavigate();
useEffect(() => {
  getDashboard()
    .then((res) => setData(res.data))
    .catch(() => alert("Unauthorized"));
}, []);
  return (
    <div>
      <h2>Dashboard</h2>
      <p>{data}</p>
      <button onClick={() => { localStorage.removeItem("token"); navigate("/login"); }}>Logout</button>
    </div>
  );
}

export default Dashboard;
