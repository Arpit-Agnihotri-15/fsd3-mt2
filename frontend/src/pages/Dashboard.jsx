import { ArrowUpRight, CalendarDays, UsersRound } from 'lucide-react';

export default function Dashboard({ events, registrations, onChange }) {
  return (
    <>
      <h2>Dashboard</h2>
      <dl className="totals">
        <div className="bg-teal-800 text-white">
          <dt><CalendarDays aria-hidden="true" />Total events</dt>
          <dd>
            {events.length}
            <button onClick={() => onChange('Manage Events')}>
              Manage Events <ArrowUpRight aria-hidden="true" />
            </button>
          </dd>
        </div>
        <div className="bg-indigo-100 text-indigo-950">
          <dt><UsersRound aria-hidden="true" />Total registrations</dt>
          <dd>
            {registrations.length}
            <button onClick={() => onChange('View Registrations')}>
              View Registrations <ArrowUpRight aria-hidden="true" />
            </button>
          </dd>
        </div>
      </dl>
    </>
  );
}
