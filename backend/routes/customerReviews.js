const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const Review = require('../models/Review');
const Hotel = require('../models/Hotel');

// Create uploads directory if it doesn't exist
const uploadDir = './uploads/reviews';
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

// Configure multer for file upload
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, 'review-' + uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({
  storage: storage,
  limits: {
    fileSize: parseInt(process.env.MAX_FILE_SIZE) || 5 * 1024 * 1024 // 5MB
  },
  fileFilter: (req, file, cb) => {
    const allowedTypes = /jpeg|jpg|png|gif|webp/;
    const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = allowedTypes.test(file.mimetype);

    if (mimetype && extname) {
      return cb(null, true);
    } else {
      cb(new Error('Only image files are allowed'));
    }
  }
});

// POST /api/customerreviews - Add new customer review
router.post('/', upload.single('image'), async (req, res) => {
  try {
    const { name, rate, description, hotel_id } = req.body;

    // Validation
    if (!name || !rate || !description || !hotel_id) {
      return res.status(400).json({
        success: false,
        message: 'Name, rate, description, and hotel_id are required'
      });
    }

    // Validate rating range
    const rating = parseFloat(rate);
    if (rating < 0 || rating > 5) {
      return res.status(400).json({
        success: false,
        message: 'Rating must be between 0 and 5'
      });
    }

    // Verify hotel exists
    const hotel = await Hotel.findOne({ id: hotel_id, isActive: true });
    if (!hotel) {
      return res.status(404).json({
        success: false,
        message: 'Hotel not found'
      });
    }

    // Create review object
    const reviewData = {
      hotel_id,
      name: name.trim(),
      rate: rating,
      description: description.trim(),
      isApproved: true // Auto-approve for now, can add moderation later
    };

    // Add image if uploaded
    if (req.file) {
      reviewData.image = `/uploads/reviews/${req.file.filename}`;
    }

    const review = new Review(reviewData);
    await review.save();

    // Update hotel's rating and review count
    await updateHotelRating(hotel_id);

    res.status(201).json({
      success: true,
      message: 'Review submitted successfully',
      review: {
        id: review._id,
        name: review.name,
        rate: review.rate,
        description: review.description,
        image: review.image,
        createdAt: review.createdAt
      }
    });

  } catch (error) {
    console.error('Review submission error:', error);
    
    // Clean up uploaded file if there was an error
    if (req.file) {
      fs.unlink(req.file.path, (err) => {
        if (err) console.error('Error deleting file:', err);
      });
    }

    res.status(400).json({
      success: false,
      message: 'Error submitting review',
      error: error.message
    });
  }
});

// GET /api/customerreviews/:hotel_id - Get reviews for specific hotel
router.get('/:hotel_id', async (req, res) => {
  try {
    const { hotel_id } = req.params;
    const { page = 1, limit = 10, sort = 'recent' } = req.query;

    // Verify hotel exists
    const hotel = await Hotel.findOne({ id: hotel_id, isActive: true });
    if (!hotel) {
      return res.status(404).json({
        success: false,
        message: 'Hotel not found'
      });
    }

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
    
    const reviews = await Review.find({ 
      hotel_id, 
      isApproved: true 
    })
    .sort(sortOptions)
    .skip(skip)
    .limit(parseInt(limit));

    const total = await Review.countDocuments({ 
      hotel_id, 
      isApproved: true 
    });

    res.json({
      success: true,
      reviews,
      total,
      page: parseInt(page),
      pages: Math.ceil(total / parseInt(limit)),
      hotel: {
        id: hotel.id,
        name_en: hotel.name_en,
        name_ar: hotel.name_ar
      }
    });

  } catch (error) {
    console.error('Hotel reviews fetch error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching hotel reviews',
      error: error.message
    });
  }
});

// DELETE /api/customerreviews/:id - Delete review (Admin only)
router.delete('/:id', async (req, res) => {
  try {
    const review = await Review.findById(req.params.id);
    
    if (!review) {
      return res.status(404).json({
        success: false,
        message: 'Review not found'
      });
    }

    // Delete associated image file
    if (review.image) {
      const imagePath = path.join('.', review.image);
      fs.unlink(imagePath, (err) => {
        if (err) console.error('Error deleting review image:', err);
      });
    }

    await Review.findByIdAndDelete(req.params.id);

    // Update hotel rating after deletion
    await updateHotelRating(review.hotel_id);

    res.json({
      success: true,
      message: 'Review deleted successfully'
    });

  } catch (error) {
    console.error('Review deletion error:', error);
    res.status(500).json({
      success: false,
      message: 'Error deleting review',
      error: error.message
    });
  }
});

// Helper function to update hotel rating
async function updateHotelRating(hotel_id) {
  try {
    const reviews = await Review.find({ hotel_id, isApproved: true });
    
    if (reviews.length > 0) {
      const avgRating = reviews.reduce((sum, review) => sum + review.rate, 0) / reviews.length;
      
      await Hotel.findOneAndUpdate(
        { id: hotel_id },
        { 
          rating: Math.round(avgRating * 10) / 10,
          reviewsCount: reviews.length 
        }
      );
    } else {
      await Hotel.findOneAndUpdate(
        { id: hotel_id },
        { 
          rating: 0,
          reviewsCount: 0 
        }
      );
    }
  } catch (error) {
    console.error('Error updating hotel rating:', error);
  }
}

module.exports = router;