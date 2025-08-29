import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../lib/api";   // ⬅️ add this

export default function Dashboard() {
  const nav = useNavigate();
  const [me, setMe] = useState<any>(null);

  useEffect(() => {
    if (!localStorage.getItem("aw_token")) { nav("/"); return; }
    api("/policies").then(setMe).catch(() => nav("/"));
  }, [nav]);

  return (
    <div style={{ padding: 24 }}>
      <h1>Dashboard</h1>
      <pre>{JSON.stringify(me, null, 2)}</pre>
      <button onClick={() => { localStorage.removeItem("aw_token"); nav("/"); }}>
        Sign out
      </button>
    </div>
  );
}
