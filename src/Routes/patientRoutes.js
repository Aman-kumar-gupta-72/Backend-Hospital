import express from "express";
import {
  createPatient, 
  getAllPatients,
  getPatientById,
  updatePatient,
  deletePatient,
  getPatientByUserId,
} from "../Controler/patientController.js";
import { authenticateToken, authorize } from "../Middleware/auth.js";
import { bookAppointment, getMyAppointments } from "../Controler/Appointment.js";

const router = express.Router();

// Create patient (Admin, Doctor)
router.post("/", createPatient);

//Get appointment by Id
router.get("/my/app", authenticateToken, authorize("patient"), getMyAppointments)

// Get single patient (Admin, Doctor)
router.get("/:id", authenticateToken, getPatientById);

// Update patient (Admin, Doctor)
router.put("/:id", authenticateToken, authorize("patient"), updatePatient);

//book appointment
router.post("/book", authenticateToken, authorize("patient"), bookAppointment)

//Find by user Id
router.get("/user/:userId", authenticateToken, getPatientByUserId);

export default router;
