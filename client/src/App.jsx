import { useEffect, useState } from "react";
import axios from "axios";

const App = () => {
  const [status, setStatus] = useState("Loading...");
  const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

  useEffect(() => {
    axios
      .get(`${API_URL}/api/health`)
      .then((res) => setStatus(res.data.message))
      .catch((err) => setStatus("Error connecting to server"));
  }, [])
  
  return (
    <div style={{ padding: "2rem", fontFamily: "sans-serif" }}>
      <h1>Smart Expense Splitter</h1>
      <p>Server says: <strong>{status}</strong></p>
    </div>
  )
}

export default App 