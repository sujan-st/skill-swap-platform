const Connection = require('../models/Connection');
const User = require('../models/User');
const Notification = require('../models/Notification');
const Report = require('../models/Report');

// @desc Send connection request
// @route POST /api/connections/request
exports.sendRequest = async (req, res) => {
  try {
    const { recipientId, skillToTeach, skillToLearn, message } = req.body;
    const requesterId = req.user._id;

    if (requesterId.toString() === recipientId) {
      return res.status(400).json({ success: false, message: 'Cannot connect with yourself' });
    }

    let existing = await Connection.findOne({
      $or: [
        { requester: requesterId, recipient: recipientId },
        { requester: recipientId, recipient: requesterId }
      ]
    });

    if (existing) {
      return res.status(400).json({ success: false, message: `Connection status is already '${existing.status}'` });
    }

    const connection = await Connection.create({
      requester: requesterId,
      recipient: recipientId,
      skillToTeach,
      skillToLearn,
      message: message || 'Hi! Let us connect and swap skills.'
    });

    // Create Notification
    await Notification.create({
      user: recipientId,
      sender: requesterId,
      type: 'connection_request',
      title: 'New Skill Swap Request',
      message: `${req.user.name} wants to swap ${skillToTeach} for ${skillToLearn}!`,
      link: '/connections'
    });

    res.status(201).json({ success: true, connection, message: 'Connection request sent successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc Accept Connection Request
// @route PUT /api/connections/:id/accept
exports.acceptRequest = async (req, res) => {
  try {
    const connection = await Connection.findById(req.params.id);
    if (!connection) return res.status(404).json({ success: false, message: 'Request not found' });

    if (connection.recipient.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: 'Unauthorized' });
    }

    connection.status = 'accepted';
    await connection.save();

    // Notify Requester
    await Notification.create({
      user: connection.requester,
      sender: req.user._id,
      type: 'connection_accepted',
      title: 'Swap Request Accepted! 🎉',
      message: `${req.user.name} accepted your skill swap request! You can now start chatting and booking sessions.`,
      link: `/chat?user=${req.user._id}`
    });

    res.json({ success: true, connection, message: 'Connection accepted' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc Reject Connection Request
// @route PUT /api/connections/:id/reject
exports.rejectRequest = async (req, res) => {
  try {
    const connection = await Connection.findById(req.params.id);
    if (!connection) return res.status(404).json({ success: false, message: 'Request not found' });

    connection.status = 'rejected';
    await connection.save();

    res.json({ success: true, message: 'Connection request declined' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc Get All User Connections (pending & accepted)
// @route GET /api/connections
exports.getConnections = async (req, res) => {
  try {
    const userId = req.user._id;

    const connections = await Connection.find({
      $or: [{ requester: userId }, { recipient: userId }]
    })
      .populate('requester', 'name email profilePhoto occupation country stats skillsToTeach skillsToLearn languages')
      .populate('recipient', 'name email profilePhoto occupation country stats skillsToTeach skillsToLearn languages')
      .sort({ updatedAt: -1 });

    res.json({ success: true, connections });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc Block User
// @route POST /api/connections/block/:targetId
exports.blockUser = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    const targetId = req.params.targetId;

    if (!user.blockedUsers.includes(targetId)) {
      user.blockedUsers.push(targetId);
      await user.save();
    }

    res.json({ success: true, message: 'User has been blocked' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc Report User
// @route POST /api/connections/report
exports.reportUser = async (req, res) => {
  try {
    const { reportedUser, reason, details } = req.body;
    const report = await Report.create({
      reporter: req.user._id,
      reportedUser,
      reason,
      details
    });

    res.status(201).json({ success: true, report, message: 'Report submitted to platform moderators' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
