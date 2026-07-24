const mongoose = require('mongoose');

const SkillCategorySchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true },
  icon: { type: String, default: 'Code' },
  description: { type: String, default: '' },
  skills: [{ type: String }],
  isPopular: { type: Boolean, default: false }
}, { timestamps: true });

module.exports = mongoose.model('SkillCategory', SkillCategorySchema);
