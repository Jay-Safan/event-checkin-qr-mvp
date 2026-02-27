// Replace with your laptop LAN IP so Expo Go on phone can reach backend.
// Example: http://192.168.1.23:4000
const API_BASE_URL = "http://192.168.0.8:4000";

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {})
    },
    ...options
  });

  const contentType = response.headers.get("content-type") || "";
  const body = contentType.includes("application/json") ? await response.json() : null;

  if (!response.ok) {
    const message = body?.error || `Request failed: ${response.status}`;
    const error = new Error(message);
    error.status = response.status;
    throw error;
  }

  return body;
}

export function postCheckin(token) {
  return request("/checkin", {
    method: "POST",
    body: JSON.stringify({ token })
  });
}

export { API_BASE_URL };
