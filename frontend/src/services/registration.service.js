import { request } from './event.service.js';

export function getRegistrations() {
  return request('/api/registrations');
}

export function addRegistration(registration) {
  return request('/api/registrations', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(registration),
  });
}
