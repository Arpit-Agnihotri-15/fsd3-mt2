export default function RegistrationForm({ events, onSubmit, busy }) {
  async function submit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    if (await onSubmit(Object.fromEntries(new FormData(form)))) form.reset();
  }

  return (
    <form className="sm:grid-cols-2 sm:[&>label:last-of-type]:col-span-2" onSubmit={submit}>
      <label>Student name<input name="studentName" required /></label>
      <label>Roll number<input name="rollNumber" required /></label>
      <label>Email<input type="email" name="email" required /></label>
      <label>Department<input name="department" required /></label>
      <label>Event
        <select name="eventId" defaultValue="" required>
          <option value="" disabled>{events.length ? 'Select an event' : 'No events available'}</option>
          {events.map(event => <option key={event._id} value={event._id}>{event.title} · {event.eventDate.slice(0, 10)} · {event.venue}</option>)}
        </select>
      </label>
      <button className="sm:justify-self-start" disabled={busy || !events.length}>Register</button>
    </form>
  );
}
