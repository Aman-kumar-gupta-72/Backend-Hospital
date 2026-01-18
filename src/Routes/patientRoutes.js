import express from "express";
import {
  createPatient,
  getAllPatients,
  getPatientById,
  updatePatient,
  deletePatient,
} from "../Controler/patientController.js";
import { authenticateToken, authorize } from "../Middleware/auth.js";

const router = express.Router();

// Create patient (Admin, Doctor)
router.post("/", authenticateToken, authorize("admin", "doctor"), createPatient);

// Get all patients (Admin, Doctor)
router.get("/", authenticateToken, authorize("admin", "doctor"), getAllPatients);

// Get single patient (Admin, Doctor)
router.get("/:id", authenticateToken, authorize("admin", "doctor"), getPatientById);

// Update patient (Admin, Doctor)
router.put("/:id", authenticateToken, authorize("admin", "doctor"), updatePatient);

// Delete patient (Admin only)
router.delete("/:id", authenticateToken, authorize("admin"), deletePatient);

export default router;
