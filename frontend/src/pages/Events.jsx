import EventForm from '../components/EventForm.jsx';
import EventList from '../components/EventList.jsx';

export default function Events({ events, onAdd, onDelete, busy }) {
  return (
    <>
      <h2>Manage Events</h2>
      <div className="event-layout">
        <EventForm onSubmit={onAdd} busy={busy} />
        <EventList events={events} onDelete={onDelete} busy={busy} />
      </div>
    </>
  );
}
