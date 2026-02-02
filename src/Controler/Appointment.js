import Appointment from "../Model/Apointment.js";
import TryCatch  from "../Middleware/TryCatch.js";
import Patient from "../Model/Patient.js";
import Doctor from "../Model/Docter.js";
import mongoose from "mongoose";

export const bookAppointment = TryCatch(async (req, res) => {
  const {
    doctorId,
    doctorName,
    date,
    time,
    description,
    problem,
    specialization
  } = req.body;

  // from JWT
  const userId = req.user._id;
  const patient = await Patient.findOne({ userId });

  if (!patient) {
    return res.status(404).json({
      message: "Patient profile not found. Please complete profile first.",
    });
  }

  if (!doctorId || !date || !time || !problem) {
    return res.status(400).json({
      message: "Required fields missing",
    });
  }

  const appointment = await Appointment.create({
    patientId:  patient._id,
    patientName: patient.name,
    doctorId,
    doctorName,
    date,
    time,
    description,
    problem,
    specialization
  });

  res.status(201).json({
    message: "Appointment booked successfully",
    appointment,
  });
});

export const getMyAppointments = TryCatch(async (req, res) => {
  // console.log("req user in appointmentJs:", req.user)
  const userId = req.user._id;
  // console.log("PatientId in appointmentJs:", userId)

  const patient = await Patient.findOne({ userId });

  if (!patient) {
    return res.status(404).json({
      message: "Patient profile not found",
    });
  }
  const appointments = await Appointment.find({ patientId: patient._id })
  .sort({ createdAt: -1 });
  
  // console.log("appointments in appointmentJs:", appointments)
  res.status(200).json({ appointments });
});

export const getDoctorAppointments = TryCatch(async (req, res) => {
  const userId = req.user._id || req.user.id;

  // 2️⃣ Find doctor profile
  const doctor = await Doctor.findOne({ userId });

  if (!doctor) {
    return res.status(404).json({
      message: "Doctor profile not found",
    });
  }

  // 3️⃣ Fetch appointments
  const appointments = await Appointment.find({
    doctorId: doctor._id,
  })
    .sort({ date: 1, time: 1 })
    .populate("patientId", "fullName age gender");

  res.status(200).json({ appointments });
});

export const consultAppointment = TryCatch(async (req, res) => {
  const { id } = req.params;
  const { diagnosis, medicines, notes } = req.body;

  // 1️⃣ Validate appointment id
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({ message: "Invalid appointment ID" });
  }

  // 2️⃣ Validate required fields
  if (!diagnosis || !medicines) {
    return res.status(400).json({
      message: "Diagnosis and medicines are required",
    });
  }

  // 3️⃣ Get logged-in doctor (from JWT → User → Doctor)
  const userId = req.user._id;
  const doctor = await Doctor.findOne({ userId });

  if (!doctor) {
    return res.status(404).json({
      message: "Doctor profile not found",
    });
  }

  // 4️⃣ Find appointment (must belong to this doctor)
  const appointment = await Appointment.findOne({
    _id: id,
    doctorId: doctor._id,
  });

  if (!appointment) {
    return res.status(404).json({
      message: "Appointment not found or unauthorized",
    });
  }

  // 5️⃣ Update consultation details
  appointment.diagnosis = diagnosis;
  appointment.medicines = medicines;
  appointment.notes = notes || "";
  appointment.status = "completed";

  await appointment.save();

  res.status(200).json({
    message: "Consultation completed successfully",
    appointment,
  });
});

export const getAllAppointment = TryCatch(async (req, res) => {
  const appointments = await Appointment.find()
    .sort({ createdAt: -1 })
    .populate("patientId", "name age gender email phone")
    .populate("doctorId", "name specialization email phone");

  res.status(200).json({
    message: "All appointments fetched successfully",
    appointments,
  });
});