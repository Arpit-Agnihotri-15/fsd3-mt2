export async function request(path, options) {
  const response = await fetch(path, options);
  if (response.status === 204) return;
  const data = await response.json();
  if (!response.ok) throw new Error(data.message || 'Request failed.');
  return data;
}

export function getEvents() {
  return request('/api/events');
}

export function addEvent(event) {
  return request('/api/events', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(event),
  });
}

export function deleteEvent(id) {
  return request('/api/events/' + id, { method: 'DELETE' });
}
