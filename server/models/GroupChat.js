const mongoose = require('mongoose');

const GroupChatSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String, default: '' },
  skillCategory: { type: String, default: 'General' },
  avatar: { type: String, default: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=400&auto=format&fit=crop&q=80' },
  members: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  admin: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }
}, { timestamps: true });

module.exports = mongoose.model('GroupChat', GroupChatSchema);
