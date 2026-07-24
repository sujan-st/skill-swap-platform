const express = require('express');
const router = express.Router();
const { sendRequest, acceptRequest, rejectRequest, getConnections, blockUser, reportUser } = require('../controllers/connectionController');
const { protect } = require('../middlewares/authMiddleware');

router.post('/request', protect, sendRequest);
router.put('/:id/accept', protect, acceptRequest);
router.put('/:id/reject', protect, rejectRequest);
router.get('/', protect, getConnections);
router.post('/block/:targetId', protect, blockUser);
router.post('/report', protect, reportUser);

module.exports = router;
