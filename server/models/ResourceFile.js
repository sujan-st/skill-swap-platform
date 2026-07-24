const mongoose = require('mongoose');

const ResourceFileSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, default: '' },
  skillName: { type: String, required: true },
  fileUrl: { type: String, required: true },
  fileName: { type: String, required: true },
  fileSize: { type: String, default: '1.2 MB' },
  fileType: { type: String, enum: ['pdf', 'image', 'doc', 'code', 'note'], default: 'pdf' },
  uploadedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  downloadsCount: { type: Number, default: 0 }
}, { timestamps: true });

module.exports = mongoose.model('ResourceFile', ResourceFileSchema);
