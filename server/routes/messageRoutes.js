const express = require('express');
const router = express.Router();
const { getDirectMessages, sendDirectMessage, getGroupMessages, getGroupChats } = require('../controllers/messageController');
const { protect } = require('../middlewares/authMiddleware');

router.get('/direct/:recipientId', protect, getDirectMessages);
router.post('/direct', protect, sendDirectMessage);
router.get('/group/:groupId', protect, getGroupMessages);
router.get('/groups', protect, getGroupChats);

module.exports = router;
