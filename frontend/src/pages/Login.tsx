import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState<string | null>(null);
  const navigate = useNavigate();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErr(null);
    try {
      const res = await axios.post(import.meta.env.VITE_API_URL + "/auth/login", {
        username, password,
      });
      localStorage.setItem("aw_token", res.data.token);
      navigate("/dashboard");
    } catch (e: any) {
      setErr(e?.response?.data?.error || "Login failed");
    }
  }

  return (
    <div style={{ minHeight: "100vh", display: "grid", placeItems: "center" }}>
      <form onSubmit={handleSubmit} style={{ width: 320, display: "grid", gap: 12 }}>
        <h1>AccessWatch</h1>
        <input placeholder="username" value={username} onChange={e=>setUsername(e.target.value)} />
        <input placeholder="password" type="password" value={password} onChange={e=>setPassword(e.target.value)} />
        <button type="submit">Sign in</button>
        {err && <div style={{ color: "crimson" }}>{err}</div>}
        <p style={{opacity:.7}}>Try <code>admin / password</code></p>
      </form>
    </div>
  );
}
