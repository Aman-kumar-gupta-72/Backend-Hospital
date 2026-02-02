import express from "express";
import { createDoctor, deleteDoctor, getAllDoctors, updateDoctorByAdmin, updateDoctorProfile } from "../Controler/doctorController.js";
import { authenticateToken, authorize } from "../Middleware/auth.js";
import { getAllPatients } from "../Controler/patientController.js";
import { getAllAppointment } from "../Controler/Appointment.js";

const router = express.Router();

// Create a doctor (Admin only)
router.post("/doctor", authenticateToken, authorize("admin"), createDoctor);

// Get all doctors (Admin Only)
router.get("/doctor", authenticateToken, authorize("admin"), getAllDoctors);

//Get all patient
router.get("/patient", authenticateToken, authorize("admin"), getAllPatients)

//Get all appointment
router.get("/appointment", authenticateToken, authorize("admin"), getAllAppointment)

// Delete patient (Admin only)
router.delete("/doctor/:id", authenticateToken, authorize("admin"), deleteDoctor);

//update doctor details
router.patch("/update/:email",authenticateToken, authorize("admin"), updateDoctorByAdmin);

export default router;
