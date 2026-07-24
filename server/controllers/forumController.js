const ForumPost = require('../models/ForumPost');
const User = require('../models/User');

// @desc Get all forum posts
// @route GET /api/forum
exports.getPosts = async (req, res) => {
  try {
    const { category, search } = req.query;
    let query = {};

    if (category && category !== 'All') {
      query.skillCategory = category;
    }

    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { content: { $regex: search, $options: 'i' } }
      ];
    }

    const posts = await ForumPost.find(query)
      .populate('author', 'name profilePhoto occupation stats')
      .populate('comments.author', 'name profilePhoto')
      .sort({ createdAt: -1 });

    res.json({ success: true, count: posts.length, posts });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc Create forum post
// @route POST /api/forum
exports.createPost = async (req, res) => {
  try {
    const { title, content, skillCategory, tags } = req.body;

    const post = await ForumPost.create({
      author: req.user._id,
      title,
      content,
      skillCategory: skillCategory || 'General',
      tags: tags || ['skillswap']
    });

    // Award XP for contributing to community
    await User.findByIdAndUpdate(req.user._id, { $inc: { 'stats.xp': 15 } });

    const populated = await ForumPost.findById(post._id).populate('author', 'name profilePhoto occupation stats');

    res.status(201).json({ success: true, post: populated, message: 'Forum post created (+15 XP)' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc Upvote Post
// @route POST /api/forum/:id/upvote
exports.upvotePost = async (req, res) => {
  try {
    const post = await ForumPost.findById(req.params.id);
    if (!post) return res.status(404).json({ success: false, message: 'Post not found' });

    const index = post.upvotes.indexOf(req.user._id);
    if (index > -1) {
      post.upvotes.splice(index, 1);
    } else {
      post.upvotes.push(req.user._id);
    }

    await post.save();
    res.json({ success: true, upvotes: post.upvotes.length });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc Add comment to post
// @route POST /api/forum/:id/comment
exports.addComment = async (req, res) => {
  try {
    const { text } = req.body;
    const post = await ForumPost.findById(req.params.id);

    if (!post) return res.status(404).json({ success: false, message: 'Post not found' });

    post.comments.push({
      author: req.user._id,
      text
    });

    await post.save();

    // Award XP for answering/commenting
    await User.findByIdAndUpdate(req.user._id, { $inc: { 'stats.xp': 10 } });

    const updated = await ForumPost.findById(req.params.id)
      .populate('author', 'name profilePhoto occupation stats')
      .populate('comments.author', 'name profilePhoto');

    res.status(201).json({ success: true, post: updated, message: 'Comment added (+10 XP)' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
