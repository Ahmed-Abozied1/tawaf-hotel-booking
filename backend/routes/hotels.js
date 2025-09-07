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

    let query = { isActive: true, createdBy: 'admin' };
    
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
      query.$or = [];
      if (min_price) {
        query.$or.push(
          { 'originalPrice': { $gte: parseInt(min_price) } },
          { 'discountedPrice': { $gte: parseInt(min_price) } }
        );
      }
      if (max_price) {
        query.$or.push(
          { 'originalPrice': { $lte: parseInt(max_price) } },
          { 'discountedPrice': { $lte: parseInt(max_price) } }
        );
      }
    }
    if (rating) query.stars = { $gte: parseFloat(rating) };
    if (amenities) {
      const amenityList = amenities.split(',');
      query.amenities = { $in: amenityList };
    }

    // Sorting options
    let sortOptions = {};
    switch (sort) {
      case 'price_low':
        sortOptions = { 'discountedPrice': 1, 'originalPrice': 1 };
        break;
      case 'price_high':
        sortOptions = { 'discountedPrice': -1, 'originalPrice': -1 };
        break;
      case 'rating':
        sortOptions = { stars: -1, reviewsCount: -1 };
        break;
      case 'distance':
        sortOptions = { distanceFromHaram: 1 };
        break;
      default:
        sortOptions = { isFeatured: -1, stars: -1 };
    }

    const skip = (parseInt(page) - 1) * parseInt(limit);
    
    let hotels = await Hotel.find(query)
      .sort(sortOptions)
      .skip(skip)
      .limit(parseInt(limit));

    const total = await Hotel.countDocuments(query);

    // Normalize image URLs to absolute and add reviews count and rating
    const toAbsolute = (url) => {
      if (!url) return url;
      if (url.startsWith('http')) return url;
      if (url.startsWith('/')) return `${req.protocol}://${req.get('host')}${url}`;
      return url;
    };

    const hotelsWithReviews = await Promise.all(hotels.map(async (hotel) => {
      const reviews = await Review.find({ hotel_id: hotel.id, isApproved: true });
      const avgRating = reviews.length > 0 
        ? reviews.reduce((sum, review) => sum + review.rate, 0) / reviews.length 
        : 0;
      
      const obj = hotel.toObject();
      obj.mainImage = toAbsolute(obj.mainImage) || (Array.isArray(obj.images) && toAbsolute(obj.images[0])) || obj.mainImage;
      if (Array.isArray(obj.images)) {
        obj.images = obj.images.map(toAbsolute);
      }
      obj.rating = Math.round(avgRating * 10) / 10;
      obj.reviewsCount = reviews.length;
      return obj;
    }));

    res.json({
      success: true,
      hotels: hotelsWithReviews,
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

// GET /api/hotels/detail/:id - Get single hotel with rooms
router.get('/detail/:id', async (req, res) => {
  try {
    const hotel = await Hotel.findOne({ id: req.params.id, isActive: true });
    
    if (!hotel) {
      return res.status(404).json({
        success: false,
        message: 'Hotel not found'
      });
    }

    // Get hotel reviews count and average rating
    const reviews = await Review.find({ hotel_id: hotel.id, isApproved: true });
    const avgRating = reviews.length > 0 
      ? reviews.reduce((sum, review) => sum + review.rate, 0) / reviews.length 
      : 0;
    
    const hotelWithReviews = {
      ...hotel.toObject(),
      rating: Math.round(avgRating * 10) / 10,
      reviewsCount: reviews.length
    };

    res.json({
      success: true,
      hotel: hotelWithReviews
    });

  } catch (error) {
    console.error('Hotel detail fetch error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching hotel details',
      error: error.message
    });
  }
});

module.exports = router;