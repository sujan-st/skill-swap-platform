const express = require('express');
const router = express.Router();
const { getUserProfile, updateProfile, updateAvailability, toggleFavorite, toggleBookmark } = require('../controllers/userController');
const { protect } = require('../middlewares/authMiddleware');

router.get('/:id', getUserProfile);
router.put('/profile', protect, updateProfile);
router.put('/availability', protect, updateAvailability);
router.post('/favorites/:targetId', protect, toggleFavorite);
router.post('/bookmarks', protect, toggleBookmark);

module.exports = router;
