const express = require('express');
const router = express.Router();
const { bookSession, getUserSessions, updateSessionStatus } = require('../controllers/sessionController');
const { protect } = require('../middlewares/authMiddleware');

router.post('/', protect, bookSession);
router.get('/', protect, getUserSessions);
router.put('/:id/status', protect, updateSessionStatus);

module.exports = router;
