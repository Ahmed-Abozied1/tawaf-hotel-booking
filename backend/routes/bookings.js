const express = require('express');
const router = express.Router();
const Booking = require('../models/Booking');
const Hotel = require('../models/Hotel');
const RamadanOffer = require('../models/RamadanOffer');

// POST /api/booknows - Create new booking
router.post('/', async (req, res) => {
  try {
    console.log('📥 Received booking request:', req.body);
    
    const {
      fullname,
      phonenumber,
      specialrequest,
      check_in_ar,
      check_in_en,
      check_out_ar,
      check_out_en,
      numberofadult,
      numberofchild,
      numberofroom,
      age_child,
      room_id,
      offer_id,
      totalprice,
      hotel_id: bodyHotelId
    } = req.body;

    console.log('🔍 Extracted data:', {
      fullname,
      phonenumber,
      room_id,
      offer_id,
      bodyHotelId,
      totalprice
    });

    // Basic validation
    if (!fullname || !phonenumber || !check_in_en || !check_out_en || 
        !numberofadult || !numberofroom || !totalprice) {
      console.log('❌ Missing required fields');
      return res.status(400).json({
        success: false,
        message: 'Missing required booking information'
      });
    }

    let hotel_id = null;
    let bookingType = null;

    // Determine booking type and get hotel_id
    if (room_id) {
      console.log('🔍 Room booking detected, looking for hotel with room_id:', room_id);
      // Room booking
      const hotel = await Hotel.findOne({
        'rooms.id': room_id,
        isActive: true
      });

      console.log('🔍 Hotel found for room:', hotel ? 'Yes' : 'No');
      if (hotel) {
        console.log('🔍 Hotel details:', {
          id: hotel.id,
          name_en: hotel.name_en,
          name_ar: hotel.name_ar,
          roomsCount: hotel.rooms?.length || 0
        });
      }

      if (!hotel) {
        // fallback: accept direct hotel_id if provided
        if (bodyHotelId) {
          console.log('🔍 Using fallback hotel_id:', bodyHotelId);
          hotel_id = bodyHotelId;
          bookingType = 'room';
        } else {
          console.log('❌ Room not found and no fallback hotel_id');
          return res.status(404).json({
            success: false,
            message: 'Room not found'
          });
        }
      } else {
        hotel_id = hotel.id;
        bookingType = 'room';
        console.log('✅ Using hotel_id from room lookup:', hotel_id);
      }

    } else if (offer_id) {
      console.log('🔍 Offer booking detected, looking for offer:', offer_id);
      // Offer booking
      const offer = await RamadanOffer.findOne({ 
        id: offer_id,
        isActive: true,
        startDate: { $lte: new Date() },
        endDate: { $gte: new Date() }
      });
      
      if (!offer) {
        console.log('❌ Offer not found or expired');
        return res.status(404).json({
          success: false,
          message: 'Offer not found or expired'
        });
      }
      
      hotel_id = offer.hotel_id;
      bookingType = 'offer';
      console.log('✅ Using hotel_id from offer:', hotel_id);
      
      // Update offer booking count
      await RamadanOffer.findOneAndUpdate(
        { id: offer_id },
        { $inc: { bookedCount: 1 } }
      );
      
    } else if (bodyHotelId) {
      console.log('🔍 Direct hotel booking detected, using hotel_id:', bodyHotelId);
      // Direct hotel booking without specific room/offer
      hotel_id = bodyHotelId;
      bookingType = 'direct';
    } else {
      console.log('❌ No room_id, offer_id, or hotel_id provided');
      return res.status(400).json({
        success: false,
        message: 'Either room_id, offer_id, or hotel_id is required'
      });
    }

    console.log('✅ Final booking details:', {
      hotel_id,
      bookingType,
      room_id: room_id || 'None',
      offer_id: offer_id || 'None'
    });

    // Validate children ages if children are specified
    if ((Number(numberofchild) || 0) > 0) {
      if (!age_child || age_child.length !== numberofchild) {
        return res.status(400).json({
          success: false,
          message: 'Children ages must be provided for all children'
        });
      }
    }

    // Create booking
    const bookingData = {
      fullname: fullname.trim(),
      phonenumber: phonenumber.trim(),
      specialrequest: specialrequest ? specialrequest.trim() : '',
      check_in_ar,
      check_in_en,
      check_out_ar,
      check_out_en,
      numberofadult: parseInt(numberofadult),
      numberofchild: parseInt(numberofchild) || 0,
      numberofroom: parseInt(numberofroom),
      age_child: age_child || [],
      hotel_id,
      totalprice: parseFloat(totalprice),
      status: 'pending'
    };

    if (room_id) {
      bookingData.room_id = room_id;
    }
    if (offer_id) {
      bookingData.offer_id = offer_id;
    }

    const booking = new Booking(bookingData);
    console.log('💾 Saving booking to database:', bookingData);
    await booking.save();
    console.log('✅ Booking saved successfully with ID:', booking.bookingId);

    // Get hotel details for response
    const hotel = await Hotel.findOne({ id: hotel_id })
      .select('name_en name_ar city address_en address_ar contact');

    console.log('🏨 Hotel details for response:', hotel);

    res.status(201).json({
      success: true,
      message: 'Booking created successfully',
      booking: {
        bookingId: booking.bookingId,
        confirmationCode: booking.confirmationCode,
        status: booking.status,
        fullname: booking.fullname,
        phonenumber: booking.phonenumber,
        check_in_en: booking.check_in_en,
        check_out_en: booking.check_out_en,
        numberofadult: booking.numberofadult,
        numberofchild: booking.numberofchild,
        numberofroom: booking.numberofroom,
        totalprice: booking.totalprice,
        hotel: hotel,
        bookingType,
        createdAt: booking.createdAt
      }
    });

  } catch (error) {
    console.error('Booking creation error:', error);
    res.status(400).json({
      success: false,
      message: 'Error creating booking',
      error: error.message
    });
  }
});

// Test route to check booking data
router.get('/test', async (req, res) => {
  try {
    console.log('🧪 Testing booking creation...');
    
    // Check if we have hotels in database
    const hotels = await Hotel.find({}).limit(3);
    console.log('🏨 Hotels found:', hotels.length);
    
    if (hotels.length > 0) {
      const firstHotel = hotels[0];
      console.log('🏨 First hotel:', {
        id: firstHotel.id,
        name_en: firstHotel.name_en,
        name_ar: firstHotel.name_ar,
        roomsCount: firstHotel.rooms?.length || 0
      });
      
      if (firstHotel.rooms && firstHotel.rooms.length > 0) {
        const firstRoom = firstHotel.rooms[0];
        console.log('🛏️ First room:', {
          id: firstRoom.id,
          name_en: firstRoom.name_en,
          name_ar: firstRoom.name_ar
        });
      }
    }
    
    // Check existing bookings
    const bookings = await Booking.find({}).limit(3);
    console.log('📊 Existing bookings:', bookings.length);
    
    if (bookings.length > 0) {
      const firstBooking = bookings[0];
      console.log('🔍 First booking:', {
        bookingId: firstBooking.bookingId,
        hotel_id: firstBooking.hotel_id,
        room_id: firstBooking.room_id,
        fullname: firstBooking.fullname
      });
    }
    
    res.json({
      success: true,
      message: 'Test completed. Check console for details.',
      hotelsCount: hotels.length,
      bookingsCount: bookings.length
    });
    
  } catch (error) {
    console.error('❌ Test route error:', error);
    res.status(500).json({
      success: false,
      message: 'Test failed',
      error: error.message
    });
  }
});

// GET /api/booknows - Get all bookings (Admin)
router.get('/', async (req, res) => {
  try {
    const { 
      page = 1, 
      limit = 20, 
      status, 
      hotel_id, 
      search,
      start_date,
      end_date
    } = req.query;

    let query = {};
    
    if (status) query.status = status;
    if (hotel_id) query.hotel_id = hotel_id;
    
    if (search) {
      query.$or = [
        { fullname: { $regex: search, $options: 'i' } },
        { phonenumber: { $regex: search, $options: 'i' } },
        { bookingId: { $regex: search, $options: 'i' } },
        { confirmationCode: { $regex: search, $options: 'i' } }
      ];
    }

    if (start_date || end_date) {
      query.createdAt = {};
      if (start_date) query.createdAt.$gte = new Date(start_date);
      if (end_date) query.createdAt.$lte = new Date(end_date);
    }

    const skip = (parseInt(page) - 1) * parseInt(limit);
    
    const bookings = await Booking.find(query)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    // Add hotel details to each booking
    const bookingsWithHotels = await Promise.all(bookings.map(async (booking) => {
      const hotel = await Hotel.findOne({ id: booking.hotel_id })
        .select('name_en name_ar city');
      return {
        ...booking.toObject(),
        hotel: hotel || null
      };
    }));

    const total = await Booking.countDocuments(query);

    res.json({
      success: true,
      bookings: bookingsWithHotels,
      total,
      page: parseInt(page),
      pages: Math.ceil(total / parseInt(limit))
    });

  } catch (error) {
    console.error('Bookings fetch error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching bookings',
      error: error.message
    });
  }
});

// GET /api/booknows/:bookingId - Get single booking
router.get('/:bookingId', async (req, res) => {
  try {
    const booking = await Booking.findOne({ 
      bookingId: req.params.bookingId 
    });

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: 'Booking not found'
      });
    }

    // Get hotel details
    const hotel = await Hotel.findOne({ id: booking.hotel_id });
    
    // Get room/offer details
    let roomOrOffer = null;
    if (booking.room_id) {
      const hotelWithRoom = await Hotel.findOne({ 
        id: booking.hotel_id,
        'rooms.id': booking.room_id 
      });
      roomOrOffer = hotelWithRoom?.rooms.find(room => room.id === booking.room_id);
    } else if (booking.offer_id) {
      roomOrOffer = await RamadanOffer.findOne({ id: booking.offer_id });
    }

    res.json({
      success: true,
      booking: {
        ...booking.toObject(),
        hotel: hotel || null,
        roomOrOffer: roomOrOffer || null
      }
    });

  } catch (error) {
    console.error('Booking fetch error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching booking',
      error: error.message
    });
  }
});

// PUT /api/booknows/:bookingId/status - Update booking status
router.put('/:bookingId/status', async (req, res) => {
  try {
    const { status, adminNotes, cancellationReason } = req.body;

    if (!['pending', 'confirmed', 'cancelled', 'completed'].includes(status)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid status'
      });
    }

    const updateData = { status };
    if (adminNotes) updateData.adminNotes = adminNotes;
    if (status === 'cancelled' && cancellationReason) {
      updateData.cancellationReason = cancellationReason;
    }

    const booking = await Booking.findOneAndUpdate(
      { bookingId: req.params.bookingId },
      updateData,
      { new: true }
    );

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: 'Booking not found'
      });
    }

    res.json({
      success: true,
      message: 'Booking status updated successfully',
      booking
    });

  } catch (error) {
    console.error('Booking status update error:', error);
    res.status(400).json({
      success: false,
      message: 'Error updating booking status',
      error: error.message
    });
  }
});

// GET /api/booknows/search/:phone - Search bookings by phone
router.get('/search/:phone', async (req, res) => {
  try {
    const { phone } = req.params;
    
    const bookings = await Booking.find({ 
      phonenumber: { $regex: phone, $options: 'i' }
    }).sort({ createdAt: -1 });

    // Add hotel details
    const bookingsWithHotels = await Promise.all(bookings.map(async (booking) => {
      const hotel = await Hotel.findOne({ id: booking.hotel_id })
        .select('name_en name_ar city');
      return {
        ...booking.toObject(),
        hotel: hotel || null
      };
    }));

    res.json({
      success: true,
      bookings: bookingsWithHotels,
      total: bookings.length
    });

  } catch (error) {
    console.error('Booking search error:', error);
    res.status(500).json({
      success: false,
      message: 'Error searching bookings',
      error: error.message
    });
  }
});

module.exports = router;