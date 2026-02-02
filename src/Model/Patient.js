import mongoose from "mongoose";

const patientSchema = new mongoose.Schema({
  name: String,
  age: Number,
  gender: String,
  phone: String,
  email: String,
  address: String,
  userId: String
}, { timestamps: true });

export default mongoose.model("Patient", patientSchema);
