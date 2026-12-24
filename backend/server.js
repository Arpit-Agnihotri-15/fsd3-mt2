import 'dotenv/config';
import express from 'express';
import { fileURLToPath } from 'node:url';
import { connectDB } from './config/db.js';
import Event from './models/Event.js';
import Registration from './models/Registration.js';
import eventRoutes from './routes/event.routes.js';
import registrationRoutes from './routes/registration.routes.js';

const app = express();
app.use(express.json());
app.use('/api/events', eventRoutes);
app.use('/api/registrations', registrationRoutes);
app.use('/api', (_req, res) => res.status(404).json({ message: 'API route not found.' }));
app.use(express.static(fileURLToPath(new URL('../frontend/dist/', import.meta.url))));

app.use((error, _req, res, _next) => {
  if (error.code === 11000) return res.status(409).json({ message: 'This student is already registered for this event.' });
  if (error.name === 'ValidationError' || error.status === 400) {
    return res.status(400).json({ message: error.message });
  }
  console.error(error);
  res.status(500).json({ message: 'An unexpected server error occurred.' });
});

await connectDB();
await Promise.all([Event.init(), Registration.init()]);
const port = process.env.PORT || 3000;
app.listen(port, () => console.log('Server listening on port', port));
