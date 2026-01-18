const patientSchema = new mongoose.Schema({
  name: String,
  age: Number,
  gender: String,
  phone: String,
  address: String,
  disease: String,
  admitted: { type: Boolean, default: false }
}, { timestamps: true });

export default mongoose.model("Patient", patientSchema);
