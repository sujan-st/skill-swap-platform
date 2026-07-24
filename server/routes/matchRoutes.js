const express = require('express');
const router = express.Router();
const { getMatches, getRecommendedUsers } = require('../controllers/matchController');
const { protect } = require('../middlewares/authMiddleware');

router.get('/', protect, getMatches);
router.get('/recommended', protect, getRecommendedUsers);

module.exports = router;
