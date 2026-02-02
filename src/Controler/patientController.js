import TryCatch from "../Middleware/TryCatch.js";
import Patient from "../Model/Patient.js";

// CREATE PATIENT
export const createPatient = TryCatch(async (req, res) => {
  const { name, age, gender, phone, email, address, userId } = req.body;

  const patient = await Patient.create({
    name,
    age,
    gender,
    phone,
    email,
    address,
    userId
  });

  res.status(201).json({
    message: "Patient added successfully",
    patient,
  });
});

// GET ALL PATIENTS (Admin / Doctor)
export const getAllPatients = TryCatch(async (req, res) => {
  const patients = await Patient.find();
  res.json({ patients }); 
});

// GET SINGLE PATIENT
export const getPatientById = TryCatch(async (req, res) => {
  const patient = await Patient.findById(req.params.id);
  if (!patient)
    return res.status(404).json({ message: "Patient not found" });

  res.json({ patient });
});

// UPDATE PATIENT
export const updatePatient = TryCatch(async (req, res) => {
  const patient = await Patient.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );

  if (!patient)
    return res.status(404).json({ message: "Patient not found" });

  res.json({
    message: "Patient updated successfully",
    patient,
  });
});

// DELETE PATIENT (Admin only)
export const deletePatient = TryCatch(async (req, res) => {
  const patient = await Patient.findByIdAndDelete(req.params.id);

  if (!patient)
    return res.status(404).json({ message: "Patient not found" });

  res.json({ message: "Patient deleted successfully" });
});

export const getPatientByUserId = TryCatch(async (req, res) => {
  const { userId } = req.params;

  const patient = await Patient.findOne({ userId });

  if (!patient) {
    return res.status(404).json({
      message: "Patient data not found",
    });
  }

  res.status(200).json({
    patient,
  });
});
