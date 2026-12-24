export default function EventList({ events, onDelete, busy }) {
  return (
    <section>
      <h3>Available Events</h3>
      {events.length === 0 && <p>No events available.</p>}
      {events.map(event => (
        <article key={event._id}>
          <h4>{event.title}</h4>
          <p>{event.description}</p>
          <p>{event.category} · {event.venue} · {event.eventDate.slice(0, 10)}</p>
          <p>Maximum participants: {event.maxParticipants}</p>
          <button disabled={busy} onClick={() => onDelete(event._id)}>Delete event</button>
        </article>
      ))}
    </section>
  );
}
