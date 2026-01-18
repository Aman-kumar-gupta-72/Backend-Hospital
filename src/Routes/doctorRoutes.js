import express from "express";
import { createDoctor, getAllDoctors } from "../Controler/doctorController.js";
import { authenticateToken, authorize } from "../Middleware/auth.js";

const router = express.Router();

// Create a doctor (Admin only)
router.post("/", authenticateToken, authorize("admin"), createDoctor);

// Get all doctors (Admin, Doctor)
router.get("/", authenticateToken, authorize("admin", "doctor"), getAllDoctors);

export default router;
