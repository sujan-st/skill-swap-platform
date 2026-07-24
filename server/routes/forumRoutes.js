const express = require('express');
const router = express.Router();
const { getPosts, createPost, upvotePost, addComment } = require('../controllers/forumController');
const { protect } = require('../middlewares/authMiddleware');

router.get('/', getPosts);
router.post('/', protect, createPost);
router.post('/:id/upvote', protect, upvotePost);
router.post('/:id/comment', protect, addComment);

module.exports = router;
