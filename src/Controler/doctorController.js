import TryCatch from "../Middleware/TryCatch.js";
import Doctor from "../Model/Docter.js";
import { createUserService } from "../Services/CreateUserservice.js";

// CREATE DOCTOR
export const createDoctor = TryCatch(async (req, res) => {
  const { name, specialization, experience, email, phone, qualification } = req.body;

   // 1️⃣ Validation
  if (!name || !specialization || !email) {
    return res.status(400).json({
      message: "Name, email and specialization are required",
    });
  }

  // 2️⃣ Check doctor already exists
  const existingDoctor = await Doctor.findOne({ email });
  if (existingDoctor) {
    return res.status(409).json({
      message: "Doctor already exists",
    });
  }

  // 3️⃣ Generate password (simple but unique)
  const generatedPassword = `${email.split("@")[0]}@123`;

  console.log(`Password for ${name} is ${generatedPassword}`)

  // 4️⃣ Create user (role: doctor)
  const user = await createUserService({
    name,
    email,
    password: generatedPassword,
    role: "doctor",
  });

  // 5️⃣ Create doctor profile
  const doctor = await Doctor.create({
    name,
    specialization,
    experience,
    email,
    phone,
    qualification,
    userId: user._id, // 🔥 VERY IMPORTANT
  });

  res.status(201).json({
    message: "Doctor added successfully",
    doctor,
    credentials: {
      email,
      password: generatedPassword, // admin can share once
    },
  });
});

// GET ALL DOCTORS
export const getAllDoctors = TryCatch(async (req, res) => {
  const doctors = await Doctor.find();
  res.json({ doctors });
});

//Get by Email
export const getDoctorByEmail = TryCatch(async (req, res) => {
  const { email }  = req.params;
  // console.log("req at doctorCont", email)
  const doctor = await Doctor.findOne({email});
  // console.log("req at doctorCont", doctor)

  if(!doctor){
    return res.status(404).json({
      success:false,
      message: "Doctor not found"
    })
  }

  res.status(200).json({
    message: "Doctor fetch successfully",
    doctor
  })
})

// DELETE doctor (Admin only)
export const deleteDoctor = TryCatch(async (req, res) => {
  const doctor = await Doctor.findByIdAndDelete(req.params.id);

  if (!doctor)
    return res.status(404).json({ message: "doctor not found" });

  res.json({ message: "doctor deleted successfully" });
});

//Update doctor 
export const updateDoctorProfile = TryCatch(async (req, res) => {
  const { name, phone, experience, qualification, specialization } = req.body;

  const userId = req.user._id;

  const doctor = await Doctor.findOne({ userId });

  if (!doctor) {
    return res.status(404).json({ message: "Doctor profile not found" });
  }

  // update only allowed fields
  if (name) doctor.name = name;
  if (phone) doctor.phone = phone;
  if (experience) doctor.experience = experience;
  if (qualification) doctor.qualification = qualification;
  if (specialization) doctor.specialization = specialization;

  await doctor.save();

  res.status(200).json({
    message: "Profile updated successfully",
    doctor,
  });
});

//upate doctor by admin
export const updateDoctorByAdmin = TryCatch(async (req, res) => {
  const { email } = req.params;
  const {
    name,
    specialization,
    experience,
    phone,
    qualification,
  } = req.body;

  // 1️⃣ Find doctor by email
  const doctor = await Doctor.findOne({ email });

  if (!doctor) {
    return res.status(404).json({
      message: "Doctor not found",
    });
  }

  // 2️⃣ Update only allowed fields
  if (name !== undefined) doctor.name = name;
  if (specialization !== undefined) doctor.specialization = specialization;
  if (experience !== undefined) doctor.experience = experience;
  if (phone !== undefined) doctor.phone = phone;
  if (qualification !== undefined) doctor.qualification = qualification;

  await doctor.save();

  res.status(200).json({
    message: "Doctor updated successfully",
    doctor,
  });
});

