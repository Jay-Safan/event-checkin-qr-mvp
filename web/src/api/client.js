const API_BASE_URL = "http://localhost:4000";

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

export function getCurrentEvent() {
  return request("/events/current");
}

export function createEvent(payload) {
  return request("/events", {
    method: "POST",
    body: JSON.stringify(payload)
  });
}

export function addAttendee(eventId, payload) {
  return request(`/events/${eventId}/attendees`, {
    method: "POST",
    body: JSON.stringify(payload)
  });
}

export function getAttendees(eventId) {
  return request(`/events/${eventId}/attendees`);
}

export { API_BASE_URL };
