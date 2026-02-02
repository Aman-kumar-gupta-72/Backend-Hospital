import mongoose from "mongoose";

const doctorSchema = new mongoose.Schema({
  name: String,
  specialization: String,
  phone: String,
  email: String,
  available: { type: Boolean, default: true },
  qualification: String,
  experience: String,
  userId: String
}, { timestamps: true });

export default mongoose.model("Doctor", doctorSchema);
