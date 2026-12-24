import mongoose from 'mongoose';
import Event from '../models/Event.js';

export async function addEvent(req, res) {
  const { title, description, category, venue, eventDate, maxParticipants } = req.body ?? {};
  res.status(201).json(await Event.create({ title, description, category, venue, eventDate, maxParticipants }));
}

export async function listEvents(_req, res) {
  res.json(await Event.find().sort({ eventDate: 1 }));
}

export async function deleteEvent(req, res) {
  const { id } = req.params;
  if (!mongoose.isObjectIdOrHexString(id)) return res.status(400).json({ message: 'Invalid event ID.' });
  if (!await Event.findByIdAndDelete(id)) return res.status(404).json({ message: 'Event not found.' });
  res.sendStatus(204);
}
