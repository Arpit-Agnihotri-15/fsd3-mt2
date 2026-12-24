import { CalendarDays, LayoutDashboard, ListChecks, UserRoundPlus } from 'lucide-react';

const icons = {
  Dashboard: LayoutDashboard,
  'Manage Events': CalendarDays,
  'Student Registration': UserRoundPlus,
  'View Registrations': ListChecks,
};

export default function Navbar({ pages, page, onChange }) {
  return (
    <nav aria-label="Main navigation">
      {pages.map(name => {
        const Icon = icons[name];
        return (
          <button key={name} type="button" aria-current={name === page ? 'page' : undefined}
            onClick={() => onChange(name)}>
            <Icon size={18} aria-hidden="true" />
            {name}
          </button>
        );
      })}
    </nav>
  );
}
