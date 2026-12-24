export default function EventList({ events, onDelete, busy }) {
  return (
    <section>
      <h3>Available Events</h3>
      {events.length === 0 && <p>No events available.</p>}
      {events.map(event => (
        <article key={event._id}>
          <span className="inline-block rounded-md bg-teal-50 px-2.5 py-1 text-xs font-semibold text-teal-900">
            {event.category}
          </span>
          <h4 className="mt-3">{event.title}</h4>
          <p>{event.description}</p>
          <p>{event.venue} · {event.eventDate.slice(0, 10)}</p>
          <p>Maximum participants: {event.maxParticipants}</p>
          <button disabled={busy} onClick={() => onDelete(event._id)}>Delete event</button>
        </article>
      ))}
    </section>
  );
}
