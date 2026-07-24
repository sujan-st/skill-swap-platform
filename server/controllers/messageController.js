const Message = require('../models/Message');
const GroupChat = require('../models/GroupChat');
const User = require('../models/User');

// @desc Get 1-to-1 Direct Messages with specific user
// @route GET /api/messages/direct/:recipientId
exports.getDirectMessages = async (req, res) => {
  try {
    const senderId = req.user._id;
    const { recipientId } = req.params;

    const messages = await Message.find({
      $or: [
        { sender: senderId, recipient: recipientId },
        { sender: recipientId, recipient: senderId }
      ]
    })
      .populate('sender', 'name profilePhoto')
      .populate('recipient', 'name profilePhoto')
      .sort({ createdAt: 1 });

    res.json({ success: true, messages });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc Send Direct Message
// @route POST /api/messages/direct
exports.sendDirectMessage = async (req, res) => {
  try {
    const { recipientId, text, fileUrl, fileName, fileType } = req.body;

    const message = await Message.create({
      sender: req.user._id,
      recipient: recipientId,
      text: text || '',
      fileUrl: fileUrl || '',
      fileName: fileName || '',
      fileType: fileType || 'text',
      readBy: [req.user._id]
    });

    const populated = await Message.findById(message._id)
      .populate('sender', 'name profilePhoto')
      .populate('recipient', 'name profilePhoto');

    res.status(201).json({ success: true, message: populated });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc Get Group Chat Messages
// @route GET /api/messages/group/:groupId
exports.getGroupMessages = async (req, res) => {
  try {
    const messages = await Message.find({ groupId: req.params.groupId })
      .populate('sender', 'name profilePhoto')
      .sort({ createdAt: 1 });

    res.json({ success: true, messages });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc Get Group Chats list
// @route GET /api/messages/groups
exports.getGroupChats = async (req, res) => {
  try {
    const groups = await GroupChat.find().populate('admin', 'name profilePhoto');
    res.json({ success: true, groups });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
