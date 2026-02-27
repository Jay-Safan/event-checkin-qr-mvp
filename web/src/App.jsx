import { useCallback, useEffect, useMemo, useState } from "react";
import { addAttendee, createEvent, getAttendees, getCurrentEvent } from "./api/client";
import CreateEventForm from "./components/CreateEventForm";
import AttendeeForm from "./components/AttendeeForm";
import AttendeeList from "./components/AttendeeList";
import StateView from "./components/StateView";

export default function App() {
  const [eventData, setEventData] = useState(null);
  const [attendees, setAttendees] = useState([]);

  const [loadingEvent, setLoadingEvent] = useState(true);
  const [loadingAttendees, setLoadingAttendees] = useState(false);
  const [creatingEvent, setCreatingEvent] = useState(false);
  const [addingAttendee, setAddingAttendee] = useState(false);

  const [eventError, setEventError] = useState("");
  const [attendeeError, setAttendeeError] = useState("");

  const eventId = eventData?.id;

  const loadCurrentEvent = useCallback(async () => {
    setLoadingEvent(true);
    setEventError("");

    try {
      const data = await getCurrentEvent();
      setEventData(data.event);
    } catch (error) {
      setEventError(error.message);
    } finally {
      setLoadingEvent(false);
    }
  }, []);

  const loadAttendees = useCallback(async () => {
    if (!eventId) return;

    setLoadingAttendees(true);
    setAttendeeError("");

    try {
      const data = await getAttendees(eventId);
      setAttendees(data.attendees || []);
    } catch (error) {
      setAttendeeError(error.message);
    } finally {
      setLoadingAttendees(false);
    }
  }, [eventId]);

  useEffect(() => {
    loadCurrentEvent();
  }, [loadCurrentEvent]);

  useEffect(() => {
    if (eventId) {
      loadAttendees();
    } else {
      setAttendees([]);
    }
  }, [eventId, loadAttendees]);

  async function handleCreateEvent(payload) {
    setCreatingEvent(true);
    setEventError("");

    try {
      const data = await createEvent(payload);
      setEventData(data.event);
    } catch (error) {
      setEventError(error.message);
    } finally {
      setCreatingEvent(false);
    }
  }

  async function handleAddAttendee(payload) {
    if (!eventId) return;

    setAddingAttendee(true);
    setAttendeeError("");

    try {
      await addAttendee(eventId, payload);
      await loadAttendees();
    } catch (error) {
      setAttendeeError(error.message);
    } finally {
      setAddingAttendee(false);
    }
  }

  const eventSummary = useMemo(() => {
    if (!eventData) return null;

    return {
      name: eventData.name,
      date: eventData.date ? new Date(eventData.date).toLocaleString() : "No date",
      location: eventData.location || "No location"
    };
  }, [eventData]);

  return (
    <main className="container">
      <header className="card">
        <h1>Event Check-In Admin</h1>
        <p>Single-event MVP admin console.</p>
      </header>

      {loadingEvent ? <StateView type="loading" message="Loading event..." /> : null}

      {!loadingEvent && eventError ? (
        <StateView type="error" message={eventError} onRetry={loadCurrentEvent} />
      ) : null}

      {!loadingEvent && !eventError && !eventData ? (
        <CreateEventForm loading={creatingEvent} onCreate={handleCreateEvent} />
      ) : null}

      {!loadingEvent && !eventError && eventData ? (
        <>
          <section className="card event-summary">
            <h2>{eventSummary.name}</h2>
            <p>Date: {eventSummary.date}</p>
            <p>Location: {eventSummary.location}</p>
          </section>

          <AttendeeForm loading={addingAttendee} onAdd={handleAddAttendee} />

          <AttendeeList
            attendees={attendees}
            loading={loadingAttendees}
            error={attendeeError}
            onRefresh={loadAttendees}
          />
        </>
      ) : null}
    </main>
  );
}
