const userSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  password: String,
  role: {
    type: String,
    enum: ["admin", "doctor", "receptionist"],
    default: "receptionist"
  }
}, { timestamps: true });

export default mongoose.model("User", userSchema);