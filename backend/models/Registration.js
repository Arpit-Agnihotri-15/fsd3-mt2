import mongoose from 'mongoose';

const schema = new mongoose.Schema({
  studentName: { type: String, required: true, trim: true },
  rollNumber: { type: String, required: true, trim: true, uppercase: true },
  email: { type: String, required: true, trim: true, match: /^[^\s@]+@[^\s@]+\.[^\s@]+$/ },
  department: { type: String, required: true, trim: true },
  eventId: { type: mongoose.Schema.Types.ObjectId, ref: 'Event', required: true },
}, { timestamps: true, collection: 'registrations' });

schema.index({ rollNumber: 1, eventId: 1 }, { unique: true });

export default mongoose.model('Registration', schema);
