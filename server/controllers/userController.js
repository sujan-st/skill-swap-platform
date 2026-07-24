const User = require('../models/User');

// @desc Get user profile by ID
// @route GET /api/users/:id
exports.getUserProfile = async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select('-password');
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }
    res.json({ success: true, user });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc Update Profile
// @route PUT /api/users/profile
exports.updateProfile = async (req, res) => {
  try {
    const updates = req.body;
    // Don't allow password or role direct update here
    delete updates.password;
    delete updates.role;

    const user = await User.findByIdAndUpdate(req.user._id, updates, { new: true, runValidators: true }).select('-password');
    res.json({ success: true, user, message: 'Profile updated successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc Update Availability
// @route PUT /api/users/availability
exports.updateAvailability = async (req, res) => {
  try {
    const { days, timeSlots, timezone } = req.body;
    const user = await User.findById(req.user._id);

    user.availability = {
      days: days || user.availability.days,
      timeSlots: timeSlots || user.availability.timeSlots,
      timezone: timezone || user.availability.timezone
    };

    await user.save();
    res.json({ success: true, availability: user.availability, message: 'Availability updated' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc Toggle Favorite User
// @route POST /api/users/favorites/:targetId
exports.toggleFavorite = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    const targetId = req.params.targetId;

    const index = user.favorites.indexOf(targetId);
    if (index > -1) {
      user.favorites.splice(index, 1);
    } else {
      user.favorites.push(targetId);
    }

    await user.save();
    res.json({ success: true, favorites: user.favorites });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc Toggle Bookmark Skill
// @route POST /api/users/bookmarks
exports.toggleBookmark = async (req, res) => {
  try {
    const { skillName } = req.body;
    const user = await User.findById(req.user._id);

    const index = user.bookmarks.indexOf(skillName);
    if (index > -1) {
      user.bookmarks.splice(index, 1);
    } else {
      user.bookmarks.push(skillName);
    }

    await user.save();
    res.json({ success: true, bookmarks: user.bookmarks });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
