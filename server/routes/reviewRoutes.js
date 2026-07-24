const express = require('express');
const router = express.Router();
const { submitReview, getUserReviews } = require('../controllers/reviewController');
const { protect } = require('../middlewares/authMiddleware');

router.post('/', protect, submitReview);
router.get('/user/:userId', getUserReviews);

module.exports = router;
