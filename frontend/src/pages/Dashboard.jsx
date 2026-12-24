export default function Dashboard({ events, registrations }) {
  return (
    <>
      <h2>Dashboard</h2>
      <dl className="totals">
        <div><dt>Total events</dt><dd>{events.length}</dd></div>
        <div><dt>Total registrations</dt><dd>{registrations.length}</dd></div>
      </dl>
    </>
  );
}
