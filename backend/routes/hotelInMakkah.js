const express = require('express');
const router = express.Router();
const HotelSection = require('../models/HotelSection');
const Hotel = require('../models/Hotel');

// GET /api/hotelinmakkah - Get Makkah hotel section
router.get('/', async (req, res) => {
  try {
    // Get the Makkah hotel section
    let makkahSection = await HotelSection.findOne({ 
      city: 'makkah', 
      isActive: true 
    }).sort({ sortOrder: 1 });

    // If no section exists, create a default one
    if (!makkahSection) {
      // Get featured hotels in Makkah
      const makkahHotels = await Hotel.find({ 
        city: 'makkah', 
        isActive: true,
        isFeatured: true
      }).limit(8).select('id');

      makkahSection = new HotelSection({
        id: 'makkah_section_1',
        city: 'makkah',
        title_en: 'Premium Hotels in Makkah',
        title_ar: 'فنادق مميزة في مكة المكرمة',
        description_en: 'Discover our carefully selected premium hotels near the Holy Haram in Makkah. Experience comfort, luxury, and proximity to the sacred sites.',
        description_ar: 'اكتشف فنادقنا المميزة المختارة بعناية بالقرب من الحرم الشريف في مكة المكرمة. استمتع بالراحة والفخامة والقرب من المواقع المقدسة.',
        hotels: makkahHotels.map(hotel => hotel.id),
        sortOrder: 1
      });
      await makkahSection.save();
    }

    // Populate hotel details
    const hotelDetails = await Hotel.find({ 
      id: { $in: makkahSection.hotels },
      isActive: true 
    }).sort({ isFeatured: -1, rating: -1 });

    const response = {
      success: true,
      hotelinmakkahs: [{
        id: makkahSection.id,
        title_en: makkahSection.title_en,
        title_ar: makkahSection.title_ar,
        description_en: makkahSection.description_en,
        description_ar: makkahSection.description_ar,
        hotels: hotelDetails,
        createdAt: makkahSection.createdAt,
        updatedAt: makkahSection.updatedAt
      }]
    };

    res.json(response);

  } catch (error) {
    console.error('Makkah hotels fetch error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching Makkah hotels section',
      error: error.message
    });
  }
});

// POST /api/hotelinmakkah - Create/Update Makkah section
router.post('/', async (req, res) => {
  try {
    const sectionData = {
      ...req.body,
      city: 'makkah'
    };

    if (!sectionData.id) {
      sectionData.id = 'makkah_section_' + Date.now();
    }

    // Verify all hotels exist and are in Makkah
    if (sectionData.hotels && sectionData.hotels.length > 0) {
      const hotels = await Hotel.find({ 
        id: { $in: sectionData.hotels },
        city: 'makkah',
        isActive: true 
      });
      
      if (hotels.length !== sectionData.hotels.length) {
        return res.status(400).json({
          success: false,
          message: 'Some hotels not found or not in Makkah'
        });
      }
    }

    const section = await HotelSection.findOneAndUpdate(
      { city: 'makkah' },
      sectionData,
      { 
        new: true, 
        upsert: true, 
        runValidators: true 
      }
    );

    res.json({
      success: true,
      message: 'Makkah section updated successfully',
      section
    });

  } catch (error) {
    console.error('Makkah section update error:', error);
    res.status(400).json({
      success: false,
      message: 'Error updating Makkah section',
      error: error.message
    });
  }
});

// PUT /api/hotelinmakkah/:id - Update specific section
router.put('/:id', async (req, res) => {
  try {
    const section = await HotelSection.findOneAndUpdate(
      { id: req.params.id, city: 'makkah' },
      req.body,
      { new: true, runValidators: true }
    );

    if (!section) {
      return res.status(404).json({
        success: false,
        message: 'Makkah section not found'
      });
    }

    res.json({
      success: true,
      message: 'Makkah section updated successfully',
      section
    });

  } catch (error) {
    console.error('Makkah section update error:', error);
    res.status(400).json({
      success: false,
      message: 'Error updating Makkah section',
      error: error.message
    });
  }
});

module.exports = router;