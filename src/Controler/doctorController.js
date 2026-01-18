import TryCatch from "../Middleware/TryCatch.js";
import { Doctor } from "../Model/Doctor.js";

// CREATE DOCTOR
export const createDoctor = TryCatch(async (req, res) => {
  const { name, specialization, experience } = req.body;

  const doctor = await Doctor.create({
    name,
    specialization,
    experience,
  });

  res.status(201).json({
    message: "Doctor added successfully",
    doctor,
  });
});

// GET ALL DOCTORS
export const getAllDoctors = TryCatch(async (req, res) => {
  const doctors = await Doctor.find();
  res.json({ doctors });
});
