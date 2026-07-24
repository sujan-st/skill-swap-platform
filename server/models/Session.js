const mongoose = require('mongoose');

const SessionSchema = new mongoose.Schema({
  mentor: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  student: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  skillName: { type: String, required: true },
  topic: { type: String, required: true },
  scheduledDate: { type: Date, required: true },
  startTime: { type: String, required: true },
  durationMinutes: { type: Number, default: 60 },
  status: { type: String, enum: ['scheduled', 'in-progress', 'completed', 'cancelled'], default: 'scheduled' },
  meetingLink: { type: String, default: '' },
  meetingType: { type: String, enum: ['webrtc', 'google_meet'], default: 'webrtc' },
  notes: { type: String, default: '' },
  mentorFeedbackGiven: { type: Boolean, default: false },
  studentFeedbackGiven: { type: Boolean, default: false },
  sharedResources: [{
    fileName: String,
    fileUrl: String,
    fileType: String,
    uploadedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
  }]
}, { timestamps: true });

module.exports = mongoose.model('Session', SessionSchema);
