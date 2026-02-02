import mongoose from "mongoose";

const appointmentSchema = new mongoose.Schema(
  {
    patientId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Patient",
      required: true,
    },
    patientName: {
      type: String,
      required: true,
    },
    doctorId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Doctor",
      required: true,
    },
    doctorName: {
      type: String,
      required: true,
    },
    date: String,
    time: String,
    description: String,
    problem: String,
    specialization: String,
    status: {
      type: String,
      enum: ["pending", "confirmed", "completed"],
      default: "confirmed",
    },
    diagnosis: String,
    medicines: String,
    notes: String //optional
  },
  { timestamps: true }
);

export default mongoose.model("Appointment", appointmentSchema);
