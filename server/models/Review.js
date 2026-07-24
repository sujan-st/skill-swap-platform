const mongoose = require('mongoose');

const ReviewSchema = new mongoose.Schema({
  session: { type: mongoose.Schema.Types.ObjectId, ref: 'Session', required: true },
  reviewer: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  reviewee: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  role: { type: String, enum: ['mentor', 'student'], required: true },
  skillName: { type: String, required: true },
  rating: { type: Number, required: true, min: 1, max: 5 },
  comment: { type: String, default: '' },
  punctualityRating: { type: Number, default: 5 },
  knowledgeRating: { type: Number, default: 5 },
  communicationRating: { type: Number, default: 5 }
}, { timestamps: true });

module.exports = mongoose.model('Review', ReviewSchema);
