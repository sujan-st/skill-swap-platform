const User = require('../models/User');
const SkillCategory = require('../models/SkillCategory');
const Session = require('../models/Session');
const Report = require('../models/Report');
const Certificate = require('../models/Certificate');

// @desc Get Admin Dashboard Statistics
// @route GET /api/admin/dashboard
exports.getDashboardStats = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments({ role: 'user' });
    const verifiedUsers = await User.countDocuments({ role: 'user', isVerified: true });
    const totalSessions = await Session.countDocuments();
    const completedSessions = await Session.countDocuments({ status: 'completed' });
    const totalCategories = await SkillCategory.countDocuments();
    const totalReports = await Report.countDocuments({ status: 'pending' });
    const totalCertificates = await Certificate.countDocuments();

    // Recent analytics timeline data
    const analytics = {
      userGrowth: [
        { month: 'Jan', count: 120 },
        { month: 'Feb', count: 240 },
        { month: 'Mar', count: 380 },
        { month: 'Apr', count: 510 },
        { month: 'May', count: 690 },
        { month: 'Jun', count: 850 },
        { month: 'Jul', count: totalUsers || 1020 }
      ],
      sessionStats: [
        { month: 'Jan', sessions: 85 },
        { month: 'Feb', sessions: 140 },
        { month: 'Mar', sessions: 210 },
        { month: 'Apr', sessions: 320 },
        { month: 'May', sessions: 450 },
        { month: 'Jun', sessions: 610 },
        { month: 'Jul', sessions: completedSessions || 780 }
      ]
    };

    res.json({
      success: true,
      stats: {
        totalUsers,
        verifiedUsers,
        totalSessions,
        completedSessions,
        totalCategories,
        totalReports,
        totalCertificates
      },
      analytics
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc Get All Users (Admin view)
// @route GET /api/admin/users
exports.getUsers = async (req, res) => {
  try {
    const users = await User.find().select('-password').sort({ createdAt: -1 });
    res.json({ success: true, count: users.length, users });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc Toggle User Verification Badge
// @route PUT /api/admin/users/:id/verify
exports.toggleVerifyUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ success: false, message: 'User not found' });

    user.isVerified = !user.isVerified;
    await user.save();

    res.json({ success: true, isVerified: user.isVerified, message: `User verification status changed` });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc Get Skill Categories
// @route GET /api/admin/categories
exports.getCategories = async (req, res) => {
  try {
    const categories = await SkillCategory.find().sort({ name: 1 });
    res.json({ success: true, categories });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc Create Skill Category
// @route POST /api/admin/categories
exports.createCategory = async (req, res) => {
  try {
    const { name, icon, description, skills } = req.body;
    const category = await SkillCategory.create({ name, icon, description, skills: skills || [] });
    res.status(201).json({ success: true, category, message: 'Skill category added' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc Get User Reports
// @route GET /api/admin/reports
exports.getReports = async (req, res) => {
  try {
    const reports = await Report.find()
      .populate('reporter', 'name email profilePhoto')
      .populate('reportedUser', 'name email profilePhoto')
      .sort({ createdAt: -1 });

    res.json({ success: true, reports });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc Resolve Report
// @route PUT /api/admin/reports/:id/resolve
exports.resolveReport = async (req, res) => {
  try {
    const { actionTaken } = req.body;
    const report = await Report.findById(req.params.id);
    if (!report) return res.status(404).json({ success: false, message: 'Report not found' });

    report.status = 'resolved';
    report.actionTaken = actionTaken || 'Warning issued';
    await report.save();

    res.json({ success: true, report, message: 'Report resolved' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
