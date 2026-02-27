import { useState } from "react";

export default function AttendeeForm({ loading, onAdd }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    onAdd({ name: name.trim(), email: email.trim() });
    setName("");
    setEmail("");
  }

  return (
    <section className="card">
      <h3>Add Attendee</h3>
      <form onSubmit={handleSubmit} className="row-form">
        <input
          required
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder="Full name"
        />
        <input
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="Email (optional)"
        />
        <button type="submit" disabled={loading || !name.trim()}>
          {loading ? "Adding..." : "Add"}
        </button>
      </form>
    </section>
  );
}
