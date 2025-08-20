import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const nav = useNavigate();
  const [token] = useState(() => localStorage.getItem("aw_token"));

  useEffect(() => {
    if (!token) nav("/");
  }, [token, nav]);

  return (
    <div style={{ padding: 24 }}>
      <h1>Dashboard</h1>
      <p>Welcome to AccessWatch. (Users, Policies, Audit coming next.)</p>
      <button onClick={() => { localStorage.removeItem("aw_token"); nav("/"); }}>
        Sign out
      </button>
    </div>
  );
}
