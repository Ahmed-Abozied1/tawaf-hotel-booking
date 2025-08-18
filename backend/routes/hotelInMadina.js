const express = require('express');
const router = express.Router();
const HotelSection = require('../models/HotelSection');
const Hotel = require('../models/Hotel');

// GET /api/hotelinmadina - Get Madinah hotel section
router.get('/', async (req, res) => {
  try {
    // Get the Madinah hotel section
    let madinahSection = await HotelSection.findOne({ 
      city: 'madinah', 
      isActive: true 
    }).sort({ sortOrder: 1 });

    // If no section exists, create a default one
    if (!madinahSection) {
      // Get featured hotels in Madinah
      const madinahHotels = await Hotel.find({ 
        city: 'madinah', 
        isActive: true,
        isFeatured: true
      }).limit(8).select('id');

      madinahSection = new HotelSection({
        id: 'madinah_section_1',
        city: 'madinah',
        title_en: 'Premium Hotels in Madinah',
        title_ar: 'فنادق مميزة في المدينة المنورة',
        description_en: 'Experience the serenity of the Prophet\'s city with our premium hotels near the Prophet\'s Mosque. Comfort and spirituality combined.',
        description_ar: 'اختبر سكينة مدينة النبي مع فنادقنا المميزة بالقرب من المسجد النبوي الشريف. الراحة والروحانية في مكان واحد.',
        hotels: madinahHotels.map(hotel => hotel.id),
        sortOrder: 1
      });
      await madinahSection.save();
    }

    // Populate hotel details
    const hotelDetails = await Hotel.find({ 
      id: { $in: madinahSection.hotels },
      isActive: true 
    }).sort({ isFeatured: -1, rating: -1 });

    const response = {
      success: true,
      hotelinmadinas: [{
        id: madinahSection.id,
        title_en: madinahSection.title_en,
        title_ar: madinahSection.title_ar,
        description_en: madinahSection.description_en,
        description_ar: madinahSection.description_ar,
        hotels: hotelDetails,
        createdAt: madinahSection.createdAt,
        updatedAt: madinahSection.updatedAt
      }]
    };

    res.json(response);

  } catch (error) {
    console.error('Madinah hotels fetch error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching Madinah hotels section',
      error: error.message
    });
  }
});

// POST /api/hotelinmadina - Create/Update Madinah section
router.post('/', async (req, res) => {
  try {
    const sectionData = {
      ...req.body,
      city: 'madinah'
    };

    if (!sectionData.id) {
      sectionData.id = 'madinah_section_' + Date.now();
    }

    // Verify all hotels exist and are in Madinah
    if (sectionData.hotels && sectionData.hotels.length > 0) {
      const hotels = await Hotel.find({ 
        id: { $in: sectionData.hotels },
        city: 'madinah',
        isActive: true 
      });
      
      if (hotels.length !== sectionData.hotels.length) {
        return res.status(400).json({
          success: false,
          message: 'Some hotels not found or not in Madinah'
        });
      }
    }

    const section = await HotelSection.findOneAndUpdate(
      { city: 'madinah' },
      sectionData,
      { 
        new: true, 
        upsert: true, 
        runValidators: true 
      }
    );

    res.json({
      success: true,
      message: 'Madinah section updated successfully',
      section
    });

  } catch (error) {
    console.error('Madinah section update error:', error);
    res.status(400).json({
      success: false,
      message: 'Error updating Madinah section',
      error: error.message
    });
  }
});

// PUT /api/hotelinmadina/:id - Update specific section
router.put('/:id', async (req, res) => {
  try {
    const section = await HotelSection.findOneAndUpdate(
      { id: req.params.id, city: 'madinah' },
      req.body,
      { new: true, runValidators: true }
    );

    if (!section) {
      return res.status(404).json({
        success: false,
        message: 'Madinah section not found'
      });
    }

    res.json({
      success: true,
      message: 'Madinah section updated successfully',
      section
    });

  } catch (error) {
    console.error('Madinah section update error:', error);
    res.status(400).json({
      success: false,
      message: 'Error updating Madinah section',
      error: error.message
    });
  }
});

module.exports = router;