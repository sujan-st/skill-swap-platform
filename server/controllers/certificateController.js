const Certificate = require('../models/Certificate');
const User = require('../models/User');

// @desc Generate or fetch certificate for milestone
// @route POST /api/certificates/generate
exports.generateCertificate = async (req, res) => {
  try {
    const { skillName, level, hoursCompleted, mentorId } = req.body;
    const recipientId = req.user._id;

    // Check if certificate already exists for this skill & user
    let existing = await Certificate.findOne({ recipient: recipientId, skillName });
    if (existing) {
      return res.json({ success: true, certificate: existing, message: 'Certificate retrieved' });
    }

    const certNum = 'SKILLSWAP-' + Math.random().toString(36).substring(2, 9).toUpperCase();

    const certificate = await Certificate.create({
      certificateNumber: certNum,
      recipient: recipientId,
      mentor: mentorId || null,
      skillName,
      level: level || 'Intermediate',
      hoursCompleted: hoursCompleted || 5,
      verificationUrl: `${process.env.CLIENT_URL || 'http://localhost:5173'}/verify-cert/${certNum}`
    });

    const populated = await Certificate.findById(certificate._id)
      .populate('recipient', 'name email profilePhoto')
      .populate('mentor', 'name profilePhoto');

    res.status(201).json({ success: true, certificate: populated, message: 'Digital Certificate Generated!' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc Get user certificates
// @route GET /api/certificates
exports.getUserCertificates = async (req, res) => {
  try {
    const certificates = await Certificate.find({ recipient: req.user._id })
      .populate('recipient', 'name email profilePhoto')
      .populate('mentor', 'name profilePhoto')
      .sort({ createdAt: -1 });

    res.json({ success: true, certificates });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
