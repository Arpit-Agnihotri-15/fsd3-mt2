import { GraduationCap } from 'lucide-react';
import { useEffect, useState } from 'react';
import Navbar from './components/Navbar.jsx';
import RegistrationForm from './components/RegistrationForm.jsx';
import Dashboard from './pages/Dashboard.jsx';
import Events from './pages/Events.jsx';
import Registrations from './pages/Registrations.jsx';
import { addEvent, deleteEvent, getEvents } from './services/event.service.js';
import { addRegistration, getRegistrations } from './services/registration.service.js';

const pages = ['Dashboard', 'Manage Events', 'Student Registration', 'View Registrations'];

export default function App() {
  const [page, setPage] = useState(pages[0]);
  const [events, setEvents] = useState([]);
  const [registrations, setRegistrations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState('');
  const [error, setError] = useState('');

  async function loadRecords() {
    const [eventData, registrationData] = await Promise.all([getEvents(), getRegistrations()]);
    setEvents(eventData);
    setRegistrations(registrationData);
  }

  useEffect(() => {
    loadRecords().catch(error => setError(error.message)).finally(() => setLoading(false));
  }, []);

  function navigate(name) {
    setPage(name);
    setNotice('');
    setError('');
  }

  async function save(action, data) {
    setNotice('');
    setError('');
    setBusy(true);
    try {
      await action(data);
      if (action === addRegistration) setNotice('Student registered successfully.');
    } catch (error) {
      setError(error.message);
      setBusy(false);
      return false;
    }

    try {
      await loadRecords();
    } catch (error) {
      setError('Changes saved. Could not refresh records: ' + error.message);
    } finally {
      setBusy(false);
    }
    return true;
  }

  return (
    <>
      <header>
        <h1>
          <GraduationCap aria-hidden="true" />
          Campus Event Registration System
        </h1>
        <Navbar pages={pages} page={page} onChange={navigate} />
      </header>
      <main>
        {notice && <p role="status">{notice}</p>}
        {error && <p role="alert">{error}</p>}
        {loading ? <p role="status">Loading records…</p> : (
          <>
            {page === 'Dashboard' && <Dashboard onChange={navigate} events={events} registrations={registrations} />}
            {page === 'Manage Events' && (
              <Events events={events} onAdd={values => save(addEvent, values)}
                onDelete={id => save(deleteEvent, id)} busy={busy} />
            )}
            {page === 'Student Registration' && (
              <>
                <h2>Student Registration</h2>
                <RegistrationForm events={events} onSubmit={values => save(addRegistration, values)} busy={busy} />
              </>
            )}
            {page === 'View Registrations' && <Registrations registrations={registrations} />}
          </>
        )}
      </main>
      <footer><strong>Arpit Agnihotri</strong><span>Roll number 2500320100287</span></footer>
    </>
  );
}
