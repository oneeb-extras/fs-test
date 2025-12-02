"use client";
import { useState } from "react";

export default function Page() {
  const [userId, setUserId] = useState("123");
  const [scopes, setScopes] = useState("read,write");
  const [minutes, setMinutes] = useState(60);
  const [last, setLast] = useState<any>(null);

  async function createToken() {
    const res = await fetch("/api/tokens", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        userId,
        scopes: scopes.split(",").map(s => s.trim()).filter(Boolean),
        expiresInMinutes: Number(minutes)
      })
    });
    const data = await res.json();
    setLast(data);
  }

  async function listTokens() {
    const res = await fetch(`/api/tokens?userId=${encodeURIComponent(userId)}`);
    const data = await res.json();
    setLast(data);
  }

  return (
    <main style={{ padding: 24, fontFamily: "system-ui, sans-serif" }}>
      <h1>Tokens API — Demo</h1>
      <div style={{ display: "grid", gap: 8, maxWidth: 600 }}>
        <label>User ID <input value={userId} onChange={e => setUserId(e.target.value)} /></label>
        <label>Scopes (csv) <input value={scopes} onChange={e => setScopes(e.target.value)} /></label>
        <label>Expires in minutes <input type="number" value={minutes} onChange={e => setMinutes(Number(e.target.value))} /></label>
        <div style={{ display: "flex", gap: 8 }}>
          <button onClick={createToken}>Create Token</button>
          <button onClick={listTokens}>List Tokens</button>
        </div>
        <pre style={{ background: "#f6f8fa", padding: 12 }}>{JSON.stringify(last, null, 2)}</pre>
      </div>
    </main>
  );
}
