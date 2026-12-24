export default function Dashboard({ events, registrations, onChange }) {
  return (
    <>
      <h2>Dashboard</h2>
      <dl className="totals">
        <div className="bg-teal-800 text-white">
          <dt>Total events</dt>
          <dd>
            {events.length}
            <button onClick={() => onChange('Manage Events')}>Manage Events →</button>
          </dd>
        </div>
        <div className="bg-indigo-100 text-indigo-950">
          <dt>Total registrations</dt>
          <dd>
            {registrations.length}
            <button onClick={() => onChange('View Registrations')}>View Registrations →</button>
          </dd>
        </div>
      </dl>
    </>
  );
}
