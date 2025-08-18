const express = require('express');
const router = express.Router();
const RamadanOffer = require('../models/RamadanOffer');
const Hotel = require('../models/Hotel');

// GET /api/ramadanoffer - Get all active Ramadan offers
router.get('/', async (req, res) => {
  try {
    const { page = 1, limit = 10, city, hotel_id } = req.query;
    
    let query = { 
      isActive: true,
      startDate: { $lte: new Date() },
      endDate: { $gte: new Date() }
    };

    // Filter by city through hotel
    if (city || hotel_id) {
      let hotelQuery = { isActive: true };
      if (city) hotelQuery.city = city;
      if (hotel_id) hotelQuery.id = hotel_id;
      
      const hotels = await Hotel.find(hotelQuery).select('id');
      const hotelIds = hotels.map(hotel => hotel.id);
      query.hotel_id = { $in: hotelIds };
    }

    const skip = (parseInt(page) - 1) * parseInt(limit);
    
    const offers = await RamadanOffer.find(query)
      .sort({ isFeatured: -1, discount: -1, createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    // Populate hotel details for each offer
    const offersWithHotels = await Promise.all(offers.map(async (offer) => {
      const hotel = await Hotel.findOne({ id: offer.hotel_id }).select('name_en name_ar city location rating');
      return {
        ...offer.toObject(),
        hotel: hotel || null
      };
    }));

    const total = await RamadanOffer.countDocuments(query);

    res.json({
      success: true,
      ramadanoffers: offersWithHotels,
      total,
      page: parseInt(page),
      pages: Math.ceil(total / parseInt(limit))
    });

  } catch (error) {
    console.error('Ramadan offers fetch error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching Ramadan offers',
      error: error.message
    });
  }
});

// GET /api/ramadanoffer/:id - Get single offer
router.get('/:id', async (req, res) => {
  try {
    const offer = await RamadanOffer.findOne({ 
      id: req.params.id, 
      isActive: true 
    });

    if (!offer) {
      return res.status(404).json({
        success: false,
        message: 'Offer not found'
      });
    }

    // Get hotel details
    const hotel = await Hotel.findOne({ id: offer.hotel_id });
    
    res.json({
      success: true,
      offer: {
        ...offer.toObject(),
        hotel: hotel || null
      }
    });

  } catch (error) {
    console.error('Offer fetch error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching offer',
      error: error.message
    });
  }
});                    

// POST /api/ramadanoffer - Create new offer
router.post('/', async (req, res) => {
  try {
    const offerData = req.body;
    
    // Generate unique ID if not provided
    if (!offerData.id) {
      offerData.id = 'RO' + Date.now();
    }

    // Verify hotel existsl
    const hote = await Hotel.findOne({ id: offerData.hotel_id, isActive: true });
    if (!hotel) {
      return res.status(400).json({
        success: false,
        message: 'Hotel not found'
      });
    }

    const offer = new RamadanOffer(offerData);
    await offer.save();

    res.status(201).json({
      success: true,
      message: 'Ramadan offer created successfully',
      offer
    });

  } catch (error) {
    console.error('Offer creation error:', error);
    res.status(400).json({
      success: false,
      message: 'Error creating offer',
      error: error.message
    });
  }
});

// PUT /api/ramadanoffer/:id - Update offer
router.put('/:id', async (req, res) => {
  try {
    const offer = await RamadanOffer.findOneAndUpdate(
      { id: req.params.id },
      req.body,
      { new: true, runValidators: true }
    );

    if (!offer) {
      return res.status(404).json({
        success: false,
        message: 'Offer not found'
      });
    }

    res.json({
      success: true,
      message: 'Offer updated successfully',
      offer
    });

  } catch (error) {
    console.error('Offer update error:', error);
    res.status(400).json({
      success: false,
      message: 'Error updating offer',
      error: error.message
    });
  }
});

// DELETE /api/ramadanoffer/:id - Delete offer
router.delete('/:id', async (req, res) => {
  try {
    const offer = await RamadanOffer.findOneAndUpdate(
      { id: req.params.id },
      { isActive: false },
      { new: true }
    );

    if (!offer) {
      return res.status(404).json({
        success: false,
        message: 'Offer not found'
      });
    }

    res.json({
      success: true,
      message: 'Offer deleted successfully'
    });

  } catch (error) {
    console.error('Offer deletion error:', error);
    res.status(500).json({
      success: false,
      message: 'Error deleting offer',
      error: error.message
    });
  }
});

module.exports = router;