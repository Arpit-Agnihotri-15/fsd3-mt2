export default function EventForm({ onSubmit, busy }) {
  async function submit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const values = Object.fromEntries(new FormData(form));
    values.maxParticipants = Number(values.maxParticipants);
    if (await onSubmit(values)) form.reset();
  }

  return (
    <form className="sm:grid-cols-2" onSubmit={submit}>
      <h3 className="col-span-full">Add Event</h3>
      <label className="col-span-full">Title<input name="title" required /></label>
      <label className="col-span-full">Description<textarea name="description" required /></label>
      <label>Category
        <select name="category" defaultValue="" required>
          <option value="" disabled>Select a category</option>
          <option>Workshop</option>
          <option>Seminar</option>
          <option>Hackathon</option>
          <option>Competition</option>
        </select>
      </label>
      <label>Venue<input name="venue" required /></label>
      <label>Event date<input type="date" name="eventDate" required /></label>
      <label>Maximum participants<input type="number" name="maxParticipants" min="1" required /></label>
      <button className="col-span-full sm:justify-self-start" disabled={busy}>Add event</button>
    </form>
  );
}
