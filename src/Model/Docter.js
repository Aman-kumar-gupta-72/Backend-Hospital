const doctorSchema = new mongoose.Schema({
  name: String,
  specialization: String,
  phone: String,
  email: String,
  available: { type: Boolean, default: true }
}, { timestamps: true });

export default mongoose.model("Doctor", doctorSchema);
