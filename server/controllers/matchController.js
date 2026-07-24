const User = require('../models/User');
const { calculateMatchScore } = require('../utils/matchAlgorithm');

// @desc Get Matched Users with compatibility percentage
// @route GET /api/matches
exports.getMatches = async (req, res) => {
  try {
    const currentUser = await User.findById(req.user._id);
    const { skill, category, language, level, minScore } = req.query;

    let query = { _id: { $ne: req.user._id }, role: 'user' };

    const candidates = await User.find(query).select('-password');

    let matches = candidates.map(candidate => {
      const matchScore = calculateMatchScore(currentUser, candidate);
      return {
        user: candidate,
        matchScore
      };
    });

    // Filtering
    if (skill) {
      matches = matches.filter(m => 
        m.user.skillsToTeach.some(s => s.skillName.toLowerCase().includes(skill.toLowerCase())) ||
        m.user.skillsToLearn.some(s => s.skillName.toLowerCase().includes(skill.toLowerCase()))
      );
    }

    if (language) {
      matches = matches.filter(m => 
        m.user.languages.some(l => l.toLowerCase() === language.toLowerCase())
      );
    }

    if (level) {
      matches = matches.filter(m => 
        m.user.skillsToTeach.some(s => s.level.toLowerCase() === level.toLowerCase())
      );
    }

    if (minScore) {
      matches = matches.filter(m => m.matchScore >= Number(minScore));
    }

    // Sort by match score descending
    matches.sort((a, b) => b.matchScore - a.matchScore);

    res.json({ success: true, count: matches.length, matches });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc Get Top Recommended Users for Home / Dashboard
// @route GET /api/matches/recommended
exports.getRecommendedUsers = async (req, res) => {
  try {
    const currentUser = await User.findById(req.user._id);
    const candidates = await User.find({ _id: { $ne: req.user._id }, role: 'user' }).limit(10).select('-password');

    const matches = candidates.map(candidate => ({
      user: candidate,
      matchScore: calculateMatchScore(currentUser, candidate)
    })).sort((a, b) => b.matchScore - a.matchScore).slice(0, 6);

    res.json({ success: true, matches });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
