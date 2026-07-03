const BASE = "/api";

export async function fetchIpos(status) {
  const url = status ? `${BASE}/ipos?status=${status}` : `${BASE}/ipos`;
  const res = await fetch(url);
  if (!res.ok) throw new Error("Failed to fetch IPOs");
  return res.json();
}

export async function fetchIpo(id) {
  const res = await fetch(`${BASE}/ipos/${id}`);
  if (!res.ok) throw new Error("Failed to fetch IPO");
  return res.json();
}

export async function sendChatMessage(message) {
  const res = await fetch(`${BASE}/chat`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ message })
  });
  if (!res.ok) throw new Error("Chat request failed");
  return res.json();
}
