import bcrypt from "bcrypt";
import User from "../Model/User.js";

export const createUserService = async ({
  name,
  email,
  password,
  role,
}) => {
  if (!name || !email || !password || !role) {
    throw new Error("All fields required");
  }

  const existingUser = await User.findOne({ email: email.toLowerCase() });
  if (existingUser) {
    throw new Error("User already exists");
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const user = await User.create({
    name,
    email: email.toLowerCase(),
    password: hashedPassword,
    role,
  });

  return user;
};
