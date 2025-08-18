const express = require('express');
const router = express.Router();
const Hotel = require('../models/Hotel');
const Review = require('../models/Review');

// GET /api/hotels - Get hotels with filters
router.get('/', async (req, res) => {
  try {
    const {
      hotel_id,
      city,
      min_price,
      max_price,
      rating,
      amenities,
      page = 1,
      limit = 10,
      sort = 'rating'
    } = req.query;

    let query = { isActive: true };
    
    // Single hotel by ID
    if (hotel_id) {
      const hotel = await Hotel.findOne({ id: hotel_id, isActive: true });
      if (!hotel) {
        return res.status(404).json({
          success: false,
          message: 'Hotel not found'
        });
      }
      
      // Get hotel reviews count and average rating
      const reviews = await Review.find({ hotel_id, isApproved: true });
      const avgRating = reviews.length > 0 
        ? reviews.reduce((sum, review) => sum + review.rate, 0) / reviews.length 
        : 0;
      
      hotel.rating = Math.round(avgRating * 10) / 10;
      hotel.reviewsCount = reviews.length;
      await hotel.save();
      
      return res.json({
        success: true,
        hotels: [hotel],
        total: 1
      });
    }

    // Apply filters
    if (city) query.city = city;
    if (min_price || max_price) {
      query['priceRange.min'] = {};
      if (min_price) query['priceRange.min'].$gte = parseInt(min_price);
      if (max_price) query['priceRange.max'] = { $lte: parseInt(max_price) };
    }
    if (rating) query.rating = { $gte: parseFloat(rating) };
    if (amenities) {
      const amenityList = amenities.split(',');
      query.amenities = { $in: amenityList };
    }

    // Sorting options
    let sortOptions = {};
    switch (sort) {
      case 'price_low':
        sortOptions = { 'priceRange.min': 1 };
        break;
      case 'price_high':
        sortOptions = { 'priceRange.max': -1 };
        break;
      case 'rating':
        sortOptions = { rating: -1, reviewsCount: -1 };
        break;
      case 'distance':
        sortOptions = { distanceFromHaram: 1 };
        break;
      default:
        sortOptions = { isFeatured: -1, rating: -1 };
    }

    const skip = (parseInt(page) - 1) * parseInt(limit);
    
    const hotels = await Hotel.find(query)
      .sort(sortOptions)
      .skip(skip)
      .limit(parseInt(limit));

    const total = await Hotel.countDocuments(query);

    res.json({
      success: true,
      hotels,
      total,
      page: parseInt(page),
      pages: Math.ceil(total / parseInt(limit))
    });

  } catch (error) {
    console.error('Hotels fetch error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching hotels',
      error: error.message
    });
  }
});

// POST /api/hotels - Create new hotel (Admin only)
router.post('/', async (req, res) => {
  try {
    const hotelData = req.body;
    
    // Generate unique ID if not provided
    if (!hotelData.id) {
      hotelData.id = 'HTL' + Date.now();
    }

    const hotel = new Hotel(hotelData);
    await hotel.save();

    res.status(201).json({
      success: true,
      message: 'Hotel created successfully',
      hotel
    });

  } catch (error) {
    console.error('Hotel creation error:', error);
    res.status(400).json({
      success: false,
      message: 'Error creating hotel',
      error: error.message
    });
  }
});

// PUT /api/hotels/:id - Update hotel
router.put('/:id', async (req, res) => {
  try {
    const hotel = await Hotel.findOneAndUpdate(
      { id: req.params.id },
      req.body,
      { new: true, runValidators: true }
    );

    if (!hotel) {
      return res.status(404).json({
        success: false,
        message: 'Hotel not found'
      });
    }

    res.json({
      success: true,
      message: 'Hotel updated successfully',
      hotel
    });

  } catch (error) {
    console.error('Hotel update error:', error);
    res.status(400).json({
      success: false,
      message: 'Error updating hotel',
      error: error.message
    });
  }
});

// DELETE /api/hotels/:id - Delete hotel (soft delete)
router.delete('/:id', async (req, res) => {
  try {
    const hotel = await Hotel.findOneAndUpdate(
      { id: req.params.id },
      { isActive: false },
      { new: true }
    );

    if (!hotel) {
      return res.status(404).json({
        success: false,
        message: 'Hotel not found'
      });
    }

    res.json({
      success: true,
      message: 'Hotel deleted successfully'
    });

  } catch (error) {
    console.error('Hotel deletion error:', error);
    res.status(500).json({
      success: false,
      message: 'Error deleting hotel',
      error: error.message
    });
  }
});

module.exports = router;