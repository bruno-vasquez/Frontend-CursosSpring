const BASE_URL = "http://localhost:9090/api";

export async function apiGet(path) {
  const res = await fetch(`${BASE_URL}${path}`);
  if (!res.ok) throw new Error(`GET ${path} -> ${res.status}`);
  return res.json();
}

export async function apiSend(path, method, body) {
  const res = await fetch(`${BASE_URL}${path}`, {
    method,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

  if (!res.ok) {
    // intenta leer error json si tu backend manda mapa de errores
    let errText = "";
    try {
      const data = await res.json();
      errText = JSON.stringify(data, null, 2);
    } catch {
      errText = await res.text();
    }
    throw new Error(`${method} ${path} -> ${res.status}\n${errText}`);
  }

  // algunos endpoints devuelven String, otros JSON
  const text = await res.text();
  try {
    return JSON.parse(text);
  } catch {
    return text;
  }
}
