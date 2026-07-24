const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const SkillItemSchema = new mongoose.Schema({
  skillName: { type: String, required: true },
  category: { type: String, default: 'General' },
  level: { type: String, enum: ['Beginner', 'Intermediate', 'Expert'], default: 'Intermediate' },
  yearsOfExperience: { type: Number, default: 1 },
  description: { type: String, default: '' }
});

const SkillLearnSchema = new mongoose.Schema({
  skillName: { type: String, required: true },
  category: { type: String, default: 'General' },
  targetLevel: { type: String, enum: ['Beginner', 'Intermediate', 'Expert'], default: 'Beginner' },
  priority: { type: String, enum: ['Low', 'Medium', 'High'], default: 'Medium' }
});

const UserSchema = new mongoose.Schema({
  name: { type: String, required: [true, 'Name is required'], trim: true },
  email: { type: String, required: [true, 'Email is required'], unique: true, lowercase: true, trim: true },
  password: { type: String, required: [true, 'Password is required'], minlength: 6, select: false },
  role: { type: String, enum: ['user', 'admin'], default: 'user' },
  isVerified: { type: Boolean, default: true }, // Auto verify for demo/ease of testing
  verificationToken: String,
  resetPasswordToken: String,
  resetPasswordExpire: Date,
  preferredLanguage: { type: String, enum: ['en', 'ta', 'hi', 'es'], default: 'en' },

  // Profile Details
  profilePhoto: { type: String, default: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&auto=format&fit=crop&q=80' },
  coverPhoto: { type: String, default: 'https://images.unsplash.com/photo-1557683316-973673baf926?w=1200&auto=format&fit=crop&q=80' },
  bio: { type: String, default: 'Passionate peer learner and mentor!' },
  education: { type: String, default: '' },
  occupation: { type: String, default: 'Software Enthusiast' },
  experience: { type: String, default: '2+ years' },
  country: { type: String, default: 'India' },
  languages: [{ type: String }],
  
  portfolioLinks: [{ title: String, url: String }],
  socialLinks: {
    github: { type: String, default: '' },
    linkedin: { type: String, default: '' },
    twitter: { type: String, default: '' },
    website: { type: String, default: '' }
  },

  // Skills
  skillsToTeach: [SkillItemSchema],
  skillsToLearn: [SkillLearnSchema],

  // Availability
  availability: {
    days: { type: [String], default: ['Monday', 'Wednesday', 'Friday', 'Saturday'] },
    timeSlots: { type: [String], default: ['10:00 AM - 11:00 AM', '04:00 PM - 05:00 PM', '07:00 PM - 08:00 PM'] },
    timezone: { type: String, default: 'IST (UTC+5:30)' }
  },

  // Peer Relations & Favorites
  favorites: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  bookmarks: [{ type: String }],
  blockedUsers: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],

  // Gamification & Stats
  stats: {
    totalSessions: { type: Number, default: 0 },
    learningHours: { type: Number, default: 0 },
    teachingHours: { type: Number, default: 0 },
    averageRating: { type: Number, default: 5.0 },
    totalReviews: { type: Number, default: 0 },
    streak: { type: Number, default: 1 },
    lastActiveDate: { type: Date, default: Date.now },
    xp: { type: Number, default: 150 },
    level: { type: Number, default: 1 }
  },

  badges: [{
    id: String,
    name: String,
    icon: String,
    awardedAt: { type: Date, default: Date.now },
    description: String
  }]
}, { timestamps: true });

// Password hashing middleware
UserSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next();
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

// Compare password method
UserSchema.methods.matchPassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

module.exports = mongoose.model('User', UserSchema);
