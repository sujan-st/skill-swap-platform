const Review = require('../models/Review');
const User = require('../models/User');

// @desc Submit Review
// @route POST /api/reviews
exports.submitReview = async (req, res) => {
  try {
    const { sessionId, revieweeId, role, skillName, rating, comment, punctualityRating, knowledgeRating, communicationRating } = req.body;

    const review = await Review.create({
      session: sessionId,
      reviewer: req.user._id,
      reviewee: revieweeId,
      role,
      skillName,
      rating,
      comment: comment || '',
      punctualityRating: punctualityRating || 5,
      knowledgeRating: knowledgeRating || 5,
      communicationRating: communicationRating || 5
    });

    // Update reviewee stats
    const reviews = await Review.find({ reviewee: revieweeId });
    const avgRating = reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;

    await User.findByIdAndUpdate(revieweeId, {
      'stats.averageRating': parseFloat(avgRating.toFixed(1)),
      'stats.totalReviews': reviews.length
    });

    res.status(201).json({ success: true, review, message: 'Thank you for your feedback!' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc Get Reviews for user
// @route GET /api/reviews/user/:userId
exports.getUserReviews = async (req, res) => {
  try {
    const reviews = await Review.find({ reviewee: req.params.userId })
      .populate('reviewer', 'name profilePhoto occupation')
      .sort({ createdAt: -1 });

    res.json({ success: true, reviews });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
