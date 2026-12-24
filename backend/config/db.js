import mongoose from 'mongoose';

export function connectDB() {
  if (!process.env.MONGODB_URI) throw new Error('MONGODB_URI is required.');
  return mongoose.connect(process.env.MONGODB_URI, { dbName: 'CampusEventDB' });
}
