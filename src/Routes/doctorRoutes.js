import express from "express";
import { createDoctor, getAllDoctors, getDoctorByEmail, updateDoctorProfile } from "../Controler/doctorController.js";
import { authenticateToken, authorize } from "../Middleware/auth.js";
import { consultAppointment, getDoctorAppointments } from "../Controler/Appointment.js";

const router = express.Router();


// Get all doctors
router.get("/", authenticateToken, getAllDoctors);  

//Get By Email
router.get("/email/:email", authenticateToken, authorize("doctor"), getDoctorByEmail)

//Get appointment
router.get("/app", authenticateToken, authorize("doctor"), getDoctorAppointments)

//Submit Consult
router.patch(`/app/:id/consult`, authenticateToken, authorize("doctor"), consultAppointment)

//update doctor details
router.patch("/update",authenticateToken, authorize("doctor"), updateDoctorProfile);



export default router;
