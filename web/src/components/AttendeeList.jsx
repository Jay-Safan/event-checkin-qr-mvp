import QRCode from "qrcode.react";

export default function AttendeeList({ attendees, loading, error, onRefresh }) {
  return (
    <section className="card">
      <div className="list-header">
        <h3>Attendees</h3>
        <button type="button" onClick={onRefresh} disabled={loading}>
          {loading ? "Refreshing..." : "Refresh"}
        </button>
      </div>

      {error ? <p className="error">{error}</p> : null}

      {!loading && attendees.length === 0 ? <p className="empty">No attendees yet.</p> : null}

      <div className="attendee-list">
        {attendees.map((attendee) => {
          const qrValue = attendee.qrPayload;

          return (
            <article key={attendee.id} className="attendee-row">
              <div>
                <h4>{attendee.name}</h4>
                <p>{attendee.email || "No email"}</p>
                <span className={attendee.checkedIn ? "badge checked" : "badge pending"}>
                  {attendee.checkedIn ? "Checked in" : "Pending"}
                </span>
              </div>

              <div className="qr-box">
                {qrValue ? (
                  <QRCode value={qrValue} size={96} includeMargin />
                ) : (
                  <p className="empty">QR unavailable</p>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
