const express = require('express');
const router = express.Router();
const Review = require('../models/Review');
const Hotel = require('../models/Hotel');

// GET /api/reviews - Get all reviews (for homepage)
router.get('/', async (req, res) => {
  try {
    const { 
      hotel_id, 
      page = 1, 
      limit = 10, 
      sort = 'recent' 
    } = req.query;

    let query = { isApproved: true };
    
    if (hotel_id) {
      query.hotel_id = hotel_id;
    }

    // Sorting options
    let sortOptions = {};
    switch (sort) {
      case 'recent':
        sortOptions = { createdAt: -1 };
        break;
      case 'oldest':
        sortOptions = { createdAt: 1 };
        break;
      case 'rating_high':
        sortOptions = { rate: -1, createdAt: -1 };
        break;
      case 'rating_low':
        sortOptions = { rate: 1, createdAt: -1 };
        break;
      case 'helpful':
        sortOptions = { helpfulVotes: -1, createdAt: -1 };
        break;
      default:
        sortOptions = { createdAt: -1 };
    }

    const skip = (parseInt(page) - 1) * parseInt(limit);
    
    const reviews = await Review.find(query)
      .sort(sortOptions)
      .skip(skip)
      .limit(parseInt(limit));

    // If no hotel_id specified, get reviews from different hotels for homepage
    let customerreviews;
    if (!hotel_id) {
      // Get diverse reviews from different hotels
      customerreviews = await Review.aggregate([
        { $match: { isApproved: true, rate: { $gte: 4 } } },
        { $sample: { size: parseInt(limit) } },
        { $sort: { rate: -1, createdAt: -1 } }
      ]);
      
      // Add hotel info to each review
      customerreviews = await Promise.all(customerreviews.map(async (review) => {
        const hotel = await Hotel.findOne({ id: review.hotel_id })
          .select('name_en name_ar city');
        return {
          ...review,
          hotel: hotel || null
        };
      }));
    } else {
      customerreviews = reviews;
    }

    const total = await Review.countDocuments(query);

    res.json({
      success: true,
      customerreviews,
      total,
      page: parseInt(page),
      pages: Math.ceil(total / parseInt(limit))
    });

  } catch (error) {
    console.error('Reviews fetch error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching reviews',
      error: error.message
    });
  }
});

// GET /api/reviews/stats/:hotel_id - Get review statistics for a hotel
router.get('/stats/:hotel_id', async (req, res) => {
  try {
    const { hotel_id } = req.params;

    const stats = await Review.aggregate([
      { $match: { hotel_id, isApproved: true } },
      {
        $group: {
          _id: null,
          totalReviews: { $sum: 1 },
          averageRating: { $avg: '$rate' },
          ratingDistribution: {
            $push: {
              $switch: {
                branches: [
                  { case: { $eq: ['$rate', 5] }, then: '5' },
                  { case: { $eq: ['$rate', 4] }, then: '4' },
                  { case: { $eq: ['$rate', 3] }, then: '3' },
                  { case: { $eq: ['$rate', 2] }, then: '2' },
                  { case: { $eq: ['$rate', 1] }, then: '1' }
                ],
                default: 'other'
              }
            }
          }
        }
      }
    ]);

    // Count rating distribution
    const distribution = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
    if (stats.length > 0 && stats[0].ratingDistribution) {
      stats[0].ratingDistribution.forEach(rating => {
        if (distribution.hasOwnProperty(rating)) {
          distribution[rating]++;
        }
      });
    }

    res.json({
      success: true,
      stats: stats.length > 0 ? {
        totalReviews: stats[0].totalReviews,
        averageRating: Math.round(stats[0].averageRating * 10) / 10,
        ratingDistribution: distribution
      } : {
        totalReviews: 0,
        averageRating: 0,
        ratingDistribution: distribution
      }
    });

  } catch (error) {
    console.error('Review stats error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching review statistics',
      error: error.message
    });
  }
});

// POST /api/reviews/helpful/:id - Mark review as helpful
router.post('/helpful/:id', async (req, res) => {
  try {
    const review = await Review.findByIdAndUpdate(
      req.params.id,
      { $inc: { helpfulVotes: 1 } },
      { new: true }
    );

    if (!review) {
      return res.status(404).json({
        success: false,
        message: 'Review not found'
      });
    }

    res.json({
      success: true,
      message: 'Review marked as helpful',
      helpfulVotes: review.helpfulVotes
    });

  } catch (error) {
    console.error('Helpful vote error:', error);
    res.status(500).json({
      success: false,
      message: 'Error marking review as helpful',
      error: error.message
    });
  }
});

// POST /api/reviews/report/:id - Report review
router.post('/report/:id', async (req, res) => {
  try {
    const { reason } = req.body;

    const review = await Review.findByIdAndUpdate(
      req.params.id,
      { $inc: { reportCount: 1 } },
      { new: true }
    );

    if (!review) {
      return res.status(404).json({
        success: false,
        message: 'Review not found'
      });
    }

    // Auto-hide review if too many reports
    if (review.reportCount >= 5) {
      review.isApproved = false;
      await review.save();
    }

    res.json({
      success: true,
      message: 'Review reported successfully'
    });

  } catch (error) {
    console.error('Report review error:', error);
    res.status(500).json({
      success: false,
      message: 'Error reporting review',
      error: error.message
    });
  }
});

module.exports = router;