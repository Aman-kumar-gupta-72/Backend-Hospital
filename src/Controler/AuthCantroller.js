import TryCatch from "../Middleware/TryCatch.js";
import { User } from "../Model/User.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

/**
 * Roles: admin | doctor | patient
 */

// REGISTER (Admin creates doctor/patient)
export const registerUser = TryCatch(async (req, res) => {
  const { name, email, password, role } = req.body;

  if (!name || !email || !password || !role) {
    return res.status(400).json({ message: "All fields required" });
  }

  const existingUser = await User.findOne({ email });
  if (existingUser) {
    return res.status(409).json({ message: "User already exists" });
  }

  const hashPassword = await bcrypt.hash(password, 10);

  const user = await User.create({
    name,
    email: email.toLowerCase(),
    password: hashPassword,
    role, // admin | doctor | patient
  });

  res.status(201).json({
    message: "User registered successfully",
    user: {
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
    },
  });
});

// LOGIN
export const loginUser = TryCatch(async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password)
    return res.status(400).json({ message: "Email & password required" });

  const user = await User.findOne({ email }).select("+password");
  if (!user)
    return res.status(401).json({ message: "Invalid credentials" });

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch)
    return res.status(401).json({ message: "Invalid credentials" });

  const token = jwt.sign(
    { _id: user._id, role: user.role },
    process.env.JWT_SEC,
    { expiresIn: "7d" }
  );

  res.json({
    message: `Welcome ${user.name}`,
    token,
    user: {
      _id: user._id,
      name: user.name,
      role: user.role,
    },
  });
});
