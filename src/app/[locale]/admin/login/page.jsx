"use client";
import { useState } from "react";
import { useRouter } from "@/i18n/routing";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const res = await fetch(process.env.NEXT_PUBLIC_API_BASE_URL + "/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password })
      });
      const data = await res.json();
      if (!data.success) throw new Error(data.message || "Login failed");
      localStorage.setItem("ADMIN_TOKEN", data.token);
      router.push("/admin");
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div style={{ maxWidth: 380, margin: "80px auto", padding: 20 }}>
      <h2 style={{ marginBottom: 16 }}>Admin Login</h2>
      <form onSubmit={handleLogin}>
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          <input type="email" placeholder="Email" value={email} onChange={(e)=>setEmail(e.target.value)} required />
          <input type="password" placeholder="Password" value={password} onChange={(e)=>setPassword(e.target.value)} required />
          {error && <div style={{ color: "red", fontSize: 14 }}>{error}</div>}
          <button type="submit" style={{ padding: "10px 14px", background: "#f19b2d", color: "#fff", border: 0, borderRadius: 8 }}>Login</button>
        </div>
      </form>
    </div>
  );
}


