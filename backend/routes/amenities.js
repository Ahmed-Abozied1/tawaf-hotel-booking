const express = require('express');
const router = express.Router();
const Amenity = require('../models/Amenity');

// GET /api/amenity - Get all amenities
router.get('/', async (req, res) => {
  try {
    const { category, popular } = req.query;

    let query = {};
    if (category) query.category = category;
    if (popular === 'true') query.isPopular = true;

    const amenities = await Amenity.find(query)
      .sort({ category: 1, sortOrder: 1, name_en: 1 });

    res.json({
      success: true,
      amenities
    });

  } catch (error) {
    console.error('Amenities fetch error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching amenities',
      error: error.message
    });
  }
});

// GET /api/amenity/categories - Get amenity categories
router.get('/categories', async (req, res) => {
  try {
    const categories = await Amenity.distinct('category');
    
    res.json({
      success: true,
      categories
    });

  } catch (error) {
    console.error('Categories fetch error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching categories',
      error: error.message
    });
  }
});

// POST /api/amenity - Create new amenity
router.post('/', async (req, res) => {
  try {
    const amenityData = req.body;
    
    if (!amenityData.id) {
      amenityData.id = 'AMN' + Date.now();
    }

    const amenity = new Amenity(amenityData);
    await amenity.save();

    res.status(201).json({
      success: true,
      message: 'Amenity created successfully',
      amenity
    });

  } catch (error) {
    console.error('Amenity creation error:', error);
    res.status(400).json({
      success: false,
      message: 'Error creating amenity',
      error: error.message
    });
  }
});

// PUT /api/amenity/:id - Update amenity
router.put('/:id', async (req, res) => {
  try {
    const amenity = await Amenity.findOneAndUpdate(
      { id: req.params.id },
      req.body,
      { new: true, runValidators: true }
    );

    if (!amenity) {
      return res.status(404).json({
        success: false,
        message: 'Amenity not found'
      });
    }

    res.json({
      success: true,
      message: 'Amenity updated successfully',
      amenity
    });

  } catch (error) {
    console.error('Amenity update error:', error);
    res.status(400).json({
      success: false,
      message: 'Error updating amenity',
      error: error.message
    });
  }
});

// DELETE /api/amenity/:id - Delete amenity
router.delete('/:id', async (req, res) => {
  try {
    const amenity = await Amenity.findOneAndDelete({ id: req.params.id });

    if (!amenity) {
      return res.status(404).json({
        success: false,
        message: 'Amenity not found'
      });
    }

    res.json({
      success: true,
      message: 'Amenity deleted successfully'
    });

  } catch (error) {
    console.error('Amenity deletion error:', error);
    res.status(500).json({
      success: false,
      message: 'Error deleting amenity',
      error: error.message
    });
  }
});

module.exports = router;