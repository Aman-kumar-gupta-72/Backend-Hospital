import express from "express";
import { registerUser, loginUser } from "../Controler/AuthCantroller.js";

const router = express.Router();

// Admin creates users (doctor/patient)
router.post("/register", registerUser);

// Login (returns JWT)
router.post("/login", loginUser);
 
export default router;
