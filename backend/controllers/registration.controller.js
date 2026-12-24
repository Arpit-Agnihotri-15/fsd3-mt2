import mongoose from 'mongoose';
import Event from '../models/Event.js';
import Registration from '../models/Registration.js';

export async function registerStudent(req, res) {
  const { studentName, rollNumber, email, department, eventId } = req.body ?? {};
  if (!mongoose.isObjectIdOrHexString(eventId)) return res.status(400).json({ message: 'Select a valid event.' });
  const registration = new Registration({ studentName, rollNumber, email, department, eventId });
  await registration.validate();
  if (!await Event.exists({ _id: eventId })) return res.status(404).json({ message: 'Event not found.' });
  await registration.save();
  res.status(201).json(registration);
}

export async function listRegistrations(_req, res) {
  res.json(await Registration.find().populate('eventId', 'title venue eventDate').sort({ createdAt: -1 }));
}
