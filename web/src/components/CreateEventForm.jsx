import { useState } from "react";

export default function CreateEventForm({ loading, onCreate }) {
  const [name, setName] = useState("");
  const [date, setDate] = useState("");
  const [location, setLocation] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    onCreate({
      name: name.trim(),
      date: date || null,
      location: location.trim()
    });
  }

  return (
    <section className="card">
      <h2>Create Event</h2>
      <form onSubmit={handleSubmit} className="stack">
        <label>
          Name *
          <input
            required
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Demo Night Event"
          />
        </label>

        <label>
          Date (optional)
          <input
            type="datetime-local"
            value={date}
            onChange={(event) => setDate(event.target.value)}
          />
        </label>

        <label>
          Location (optional)
          <input
            value={location}
            onChange={(event) => setLocation(event.target.value)}
            placeholder="Main Hall"
          />
        </label>

        <button type="submit" disabled={loading || !name.trim()}>
          {loading ? "Creating..." : "Create Event"}
        </button>
      </form>
    </section>
  );
}
