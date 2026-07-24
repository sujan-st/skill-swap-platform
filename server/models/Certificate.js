const mongoose = require('mongoose');

const CertificateSchema = new mongoose.Schema({
  certificateNumber: { type: String, required: true, unique: true },
  recipient: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  mentor: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  skillName: { type: String, required: true },
  level: { type: String, default: 'Intermediate' },
  hoursCompleted: { type: Number, default: 5 },
  issuedDate: { type: Date, default: Date.now },
  verificationUrl: { type: String }
}, { timestamps: true });

module.exports = mongoose.model('Certificate', CertificateSchema);
