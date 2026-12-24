export default function Registrations({ registrations }) {
  return (
    <>
      <h2>View Registrations</h2>
      {registrations.length === 0 ? <p>No registered students.</p> : (
        <div className="table-wrap">
          <table>
            <thead>
              <tr><th>Student</th><th>Roll number</th><th>Email</th><th>Department</th><th>Event</th></tr>
            </thead>
            <tbody>
              {registrations.map(item => (
                <tr key={item._id}>
                  <td>{item.studentName}</td><td>{item.rollNumber}</td><td>{item.email}</td>
                  <td>{item.department}</td><td>{item.eventId?.title ?? 'Deleted event'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}
