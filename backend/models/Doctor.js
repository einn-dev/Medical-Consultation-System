const mongoose = require('mongoose');

// Fields match: doctorName, doctorSpecialization, doctorDepartment
const doctorSchema = new mongoose.Schema({
  doctorID:       { type: String, unique: true },
  name:           { type: String, required: true },
  specialization: { type: String, required: true },
  department:     { type: String, required: true },
}, { timestamps: true });

doctorSchema.pre('save', async function (next) {
  if (!this.doctorID) {
    const count = await mongoose.model('Doctor').countDocuments();
    this.doctorID = `D${String(count + 1).padStart(3, '0')}`;
  }
  next();
});

module.exports = mongoose.model('Doctor', doctorSchema);
