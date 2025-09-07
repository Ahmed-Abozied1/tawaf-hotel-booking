const express = require('express');
const jwt = require('jsonwebtoken');
const path = require('path');
const fs = require('fs');
const multer = require('multer');
const Booking = require('../models/Booking');
const Hotel = require('../models/Hotel');
const router = express.Router();

// Add CORS headers to all responses
router.use((req, res, next) => {
    // Set CORS headers for all responses
    res.header('Access-Control-Allow-Origin', '*');
    res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, PATCH, DELETE, OPTIONS');
    res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept, Authorization, Content-Length, Accept-Encoding, X-CSRF-Token');
    res.header('Access-Control-Allow-Credentials', 'true');
    res.header('Access-Control-Max-Age', '86400'); // 24 hours
    
    // Handle preflight requests
    if (req.method === 'OPTIONS') {
        res.status(200).end();
        return;
    }
    
    next();
});

// Middleware to verify admin token
const verifyAdminToken = async (req, res, next) => {
    try {
        const token = req.headers.authorization?.split(' ')[1];
        
        if (!token) {
            return res.status(401).json({
                success: false,
                message: 'No token provided'
            });
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        
        if (decoded.role !== 'admin') {
            return res.status(403).json({
                success: false,
                message: 'Access denied'
            });
        }

        req.admin = decoded;
        next();
    } catch (error) {
        console.error('Token verification error:', error);
        res.status(401).json({
            success: false,
            message: 'Invalid token'
        });
    }
};

// Apply middleware to all routes
router.use(verifyAdminToken);

// GET /api/admin/bookings - Get all bookings
router.get('/bookings', async (req, res) => {
    // Set CORS headers explicitly
    res.header('Access-Control-Allow-Origin', '*');
    res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, PATCH, DELETE, OPTIONS');
    res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept, Authorization, Content-Length, Accept-Encoding, X-CSRF-Token');
    res.header('Access-Control-Max-Age', '86400');
    
    try {
        const { 
            page = 1, 
            status, 
            search,
            start_date,
            end_date
        } = req.query;

        let query = {};
        
        if (status && status !== 'all') {
            query.status = status;
        }
        
        if (search) {
            query.$or = [
                { fullname: { $regex: search, $options: 'i' } },
                { phonenumber: { $regex: search, $options: 'i' } },
                { bookingId: { $regex: search, $options: 'i' } }
            ];
        }

        if (start_date || end_date) {
            query.createdAt = {};
            if (start_date) query.createdAt.$gte = new Date(start_date);
            if (end_date) query.createdAt.$lte = new Date(end_date);
        }

        // Always show all bookings without pagination - no limit
        console.log('🔍 Fetching ALL bookings without limit...');
        const bookings = await Booking.find(query).sort({ createdAt: -1 });
        console.log(`📊 Found ${bookings.length} total bookings`);

        // Add hotel and room information to each booking
        const bookingsWithDetails = await Promise.all(bookings.map(async (booking) => {
            let hotelInfo = null;
            let roomInfo = null;

            if (booking.hotel_id) {
                try {
                    const hotel = await Hotel.findOne({ id: booking.hotel_id });
                    
                    if (hotel) {
                        hotelInfo = {
                            name_en: hotel.name_en,
                            name_ar: hotel.name_ar,
                            city: hotel.city
                        };

                        // Find room information if room_id exists
                        if (booking.room_id) {
                            const room = hotel.rooms?.find(r => r.id === booking.room_id);
                            
                            if (room) {
                                roomInfo = {
                                    name_en: room.name_en,
                                    name_ar: room.name_ar,
                                    type: room.type || 'Standard'
                                };
                            }
                        }
                    }
                } catch (error) {
                    // Silent error handling
                }
            }

            return {
                ...booking.toObject(),
                hotel: hotelInfo,
                room: roomInfo
            };
        }));

        console.log(`📤 Sending ${bookingsWithDetails.length} bookings to admin panel`);
        res.json({
            success: true,
            bookings: bookingsWithDetails,
            total: bookingsWithDetails.length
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

// DELETE /api/admin/bookings/:bookingId - Delete booking
router.delete('/bookings/:bookingId', async (req, res) => {
    // Set CORS headers explicitly
    res.header('Access-Control-Allow-Origin', '*');
    res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, PATCH, DELETE, OPTIONS');
    res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept, Authorization, Content-Length, Accept-Encoding, X-CSRF-Token');
    res.header('Access-Control-Max-Age', '86400');
    
    try {
        const booking = await Booking.findOneAndDelete({ 
            bookingId: req.params.bookingId 
        });

        if (!booking) {
            return res.status(404).json({
                success: false,
                message: 'Booking not found'
            });
        }

        res.json({
            success: true,
            message: 'Booking deleted successfully'
        });

    } catch (error) {
        console.error('Booking deletion error:', error);
        res.status(500).json({
            success: false,
            message: 'Error deleting booking',
            error: error.message
        });
    }
});

// GET /api/admin/bookings/:bookingId - Get single booking
router.get('/bookings/:bookingId', async (req, res) => {
    // Set CORS headers explicitly
    res.header('Access-Control-Allow-Origin', '*');
    res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, PATCH, DELETE, OPTIONS');
    res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept, Authorization, Content-Length, Accept-Encoding, X-CSRF-Token');
    res.header('Access-Control-Max-Age', '86400');
    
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

        res.json({
            success: true,
            booking: booking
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

// PATCH /api/admin/bookings/:bookingId/status - Update booking status
router.patch('/bookings/:bookingId/status', async (req, res) => {
    // Set CORS headers explicitly
    res.header('Access-Control-Allow-Origin', '*');
    res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, PATCH, DELETE, OPTIONS');
    res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept, Authorization, Content-Length, Accept-Encoding, X-CSRF-Token');
    res.header('Access-Control-Max-Age', '86400');
    
    try {
        const { status, adminNotes } = req.body;

        if (!['pending', 'confirmed', 'cancelled', 'completed'].includes(status)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid status'
            });
        }

        const updateData = { status };
        if (adminNotes) updateData.adminNotes = adminNotes;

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
            booking: booking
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

// Test route to check database data
router.get('/test-data', async (req, res) => {
    // Set CORS headers explicitly
    res.header('Access-Control-Allow-Origin', '*');
    res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, PATCH, DELETE, OPTIONS');
    res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept, Authorization, Content-Length, Accept-Encoding, X-CSRF-Token');
    res.header('Access-Control-Max-Age', '86400');
    
    try {
        console.log('🧪 Testing database data...');
        
        // Get all bookings
        const allBookings = await Booking.find({}).limit(5);
        console.log('📊 Total bookings found:', allBookings.length);
        
        if (allBookings.length > 0) {
            const firstBooking = allBookings[0];
            console.log('🔍 First booking data:', {
                bookingId: firstBooking.bookingId,
                hotel_id: firstBooking.hotel_id,
                room_id: firstBooking.room_id,
                fullname: firstBooking.fullname,
                phonenumber: firstBooking.phonenumber
            });
            
                    // Try to find hotel
        if (firstBooking.hotel_id) {
            const hotel = await Hotel.findOne({ id: firstBooking.hotel_id });
            if (hotel) {
                // Try to find room
                if (firstBooking.room_id && hotel.rooms) {
                    const room = hotel.rooms.find(r => r.id === firstBooking.room_id);
                    if (!room) {
                        console.log(`⚠️ Room ${firstBooking.room_id} not found in hotel ${hotel.id}`);
                    }
                }
            }
        }
        }
        
        res.json({
            success: true,
            message: 'Test completed. Check console for details.',
            bookingsCount: allBookings.length,
            sampleBooking: allBookings.length > 0 ? {
                bookingId: allBookings[0].bookingId,
                hotel_id: allBookings[0].hotel_id,
                room_id: allBookings[0].room_id
            } : null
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

// Simple CORS test route
router.get('/cors-test', (req, res) => {
    res.header('Access-Control-Allow-Origin', '*');
    res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, PATCH, DELETE, OPTIONS');
    res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept, Authorization, Content-Length, Accept-Encoding, X-CSRF-Token');
    res.header('Access-Control-Max-Age', '86400');
    
    res.json({
        success: true,
        message: 'CORS is working!',
        timestamp: new Date().toISOString()
    });
});

// Test route to check if no-limit is working
router.get('/test-no-limit', async (req, res) => {
    res.header('Access-Control-Allow-Origin', '*');
    res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, PATCH, DELETE, OPTIONS');
    res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept, Authorization, Content-Length, Accept-Encoding, X-CSRF-Token');
    res.header('Access-Control-Max-Age', '86400');
    
    try {
        const totalBookings = await Booking.countDocuments({});
        res.json({
            success: true,
            message: 'No-limit test',
            totalBookings: totalBookings,
            timestamp: new Date().toISOString()
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Test failed',
            error: error.message
        });
    }
});

// Route to show all hotels
router.get('/hotels', async (req, res) => {
    res.header('Access-Control-Allow-Origin', '*');
    res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, PATCH, DELETE, OPTIONS');
    res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept, Authorization, Content-Length, Accept-Encoding, X-CSRF-Token');
    res.header('Access-Control-Max-Age', '86400');
    
    try {
        // Only active hotels should be listed for management by default
        const hotels = await Hotel.find({ isActive: true }).select('id name_en name_ar city rooms isActive mainImage images stars');
        
        const hotelsWithRoomCount = hotels.map(hotel => ({
            id: hotel.id,
            name_en: hotel.name_en,
            name_ar: hotel.name_ar,
            city: hotel.city,
            mainImage: hotel.mainImage,
            images: hotel.images,
            stars: hotel.stars,
            rooms_count: hotel.rooms?.length || 0,
            rooms: hotel.rooms?.map(room => ({
                id: room.id,
                name_en: room.name_en,
                name_ar: room.name_ar
            })) || []
        }));
        
        res.json({
            success: true,
            message: 'Hotels retrieved successfully',
            total_hotels: hotelsWithRoomCount.length,
            hotels: hotelsWithRoomCount
        });
        
    } catch (error) {
        console.error('Error fetching hotels:', error);
        res.status(500).json({
            success: false,
            message: 'Error fetching hotels',
            error: error.message
        });
    }
});

// Configure multer storage for hotel images
const uploadDir = path.join(process.cwd(), 'backend', 'uploads', 'hotels');
fs.mkdirSync(uploadDir, { recursive: true });
const storage = multer.diskStorage({
    destination: (req, file, cb) => cb(null, uploadDir),
    filename: (req, file, cb) => {
        const ext = path.extname(file.originalname);
        const base = path.basename(file.originalname, ext).replace(/[^a-zA-Z0-9-_]/g, '');
        cb(null, `${Date.now()}_${base}${ext}`);
    }
});
const upload = multer({ storage, limits: { files: 40, fileSize: 5 * 1024 * 1024 } });

// POST /api/admin/hotels - Create a new hotel (with up to 4 images)
router.post('/hotels', upload.any(), async (req, res) => {
    res.header('Access-Control-Allow-Origin', '*');
    res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, PATCH, DELETE, OPTIONS');
    res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept, Authorization, Content-Length, Accept-Encoding, X-CSRF-Token');
    res.header('Access-Control-Max-Age', '86400');

    try {
        const payload = req.body || {};

        // Basic required fields check
        const requiredFields = ['id', 'name_en', 'name_ar', 'description_en', 'description_ar', 'city', 'stars'];
        for (const field of requiredFields) {
            if (payload[field] === undefined || payload[field] === null || payload[field] === '') {
                return res.status(400).json({ success: false, message: `Missing required field: ${field}` });
            }
        }

        // Normalize optional structures
        // Separate uploaded images: hotel gallery (field 'images') and room images (fields 'roomImages_<idx>')
        const uploadedHotelImages = (req.files || [])
            .filter(f => f.fieldname === 'images')
            .map(f => `/uploads/hotels/${path.basename(f.path)}`);

        // Capture main image if provided as a file field 'mainImage'
        const uploadedMainImage = (req.files || [])
            .find(f => f.fieldname === 'mainImage');
        const uploadedMainImagePath = uploadedMainImage
            ? `/uploads/hotels/${path.basename(uploadedMainImage.path)}`
            : null;
        const uploadedRoomImages = {};
        (req.files || []).forEach(f => {
            const m = /^roomImages_(\d+)$/.exec(f.fieldname || '');
            if (m) {
                const idx = Number(m[1]);
                if (!uploadedRoomImages[idx]) uploadedRoomImages[idx] = [];
                uploadedRoomImages[idx].push(`/uploads/hotels/${path.basename(f.path)}`);
            }
        });

        // Normalize city input to 'makkah' or 'madinah'
        const normalizeCity = (val) => {
            if (!val) return 'makkah';
            const s = String(val).trim().toLowerCase();
            if (['makkah', 'mecca', 'makka', 'مكه', 'مكة', 'maka'].includes(s)) return 'makkah';
            if (['madinah', 'medina', 'al madinah', 'المدينه', 'المدينة'].includes(s)) return 'madinah';
            return s === 'madina' ? 'madinah' : 'makkah';
        };

        // Support Cloudinary URLs from form fields (sent as text in multipart)
        const cloudMainImage = (payload.mainImageUrl && String(payload.mainImageUrl).startsWith('http'))
            ? String(payload.mainImageUrl).trim()
            : null;
        // imagesUrls can be comma-separated or JSON array string
        let cloudImages = [];
        if (payload.imagesUrls) {
            try {
                if (typeof payload.imagesUrls === 'string' && payload.imagesUrls.trim().startsWith('[')) {
                    const arr = JSON.parse(payload.imagesUrls);
                    if (Array.isArray(arr)) cloudImages = arr.filter(u => typeof u === 'string' && u.startsWith('http'));
                } else if (typeof payload.imagesUrls === 'string') {
                    cloudImages = payload.imagesUrls.split(',').map(s => s.trim()).filter(u => u.startsWith('http'));
                }
            } catch {}
        }

        // Parse rooms field which can arrive as JSON string from multipart form
        let roomsParsed = [];
        try {
            if (payload.rooms) {
                const raw = typeof payload.rooms === 'string' ? JSON.parse(payload.rooms) : payload.rooms;
                if (Array.isArray(raw)) roomsParsed = raw;
            }
        } catch {}

        const normalizedHotel = {
            id: String(payload.id).trim(),
            name_en: payload.name_en,
            name_ar: payload.name_ar,
            description_en: payload.description_en,
            description_ar: payload.description_ar,
            city: normalizeCity(payload.city),
            // Accept either address; fallback if one is missing
            address_en: payload.address_en || payload.address_ar || '',
            address_ar: payload.address_ar || payload.address_en || '',
            locationLink: payload.locationLink,
            originalPrice: payload.originalPrice,
            discountedPrice: payload.discountedPrice,
            discount: payload.discount ?? 0,
            distanceFromHaram: payload.distanceFromHaram,
            rating: payload.rating ?? 0,
            reviewsCount: payload.reviewsCount ?? 0,
            stars: payload.stars,
            images: (cloudImages.length ? cloudImages : (uploadedHotelImages.length ? uploadedHotelImages : (Array.isArray(payload.images) ? payload.images : []))),
            mainImage: cloudMainImage || uploadedMainImagePath || payload.mainImage || ((cloudImages[0] || uploadedHotelImages[0]) || undefined),
            amenities: Array.isArray(payload.amenities) ? payload.amenities : [],
            amenitiesWithImages: (() => {
                try {
                    if (payload.amenitiesWithImages) {
                        const parsed = typeof payload.amenitiesWithImages === 'string' 
                            ? JSON.parse(payload.amenitiesWithImages) 
                            : payload.amenitiesWithImages;
                        return Array.isArray(parsed) ? parsed : [];
                    }
                } catch (e) {
                    console.error('Error parsing amenitiesWithImages:', e);
                }
                return [];
            })(),
            rooms: roomsParsed,
            priceRange: payload.priceRange || undefined,
            isActive: payload.isActive !== false,
            createdBy: 'admin',
            isFeatured: !!payload.isFeatured,
            checkInTime: payload.checkInTime || '15:00',
            checkOutTime: payload.checkOutTime || '12:00',
            policies_en: payload.policies_en,
            policies_ar: payload.policies_ar,
            contact: payload.contact || undefined
        };

        // Create or upsert by id to avoid duplicates
        // Apply uploaded room images to rooms by index
        if (Array.isArray(normalizedHotel.rooms)) {
            normalizedHotel.rooms = normalizedHotel.rooms.map((r, idx) => {
                // roomImagesUrls_idx can be provided as comma-separated or JSON array
                let roomCloudImages = [];
                const key = `roomImagesUrls_${idx}`;
                if (payload[key]) {
                    try {
                        if (typeof payload[key] === 'string' && payload[key].trim().startsWith('[')) {
                            const arr = JSON.parse(payload[key]);
                            if (Array.isArray(arr)) roomCloudImages = arr.filter(u => typeof u === 'string' && u.startsWith('http'));
                        } else if (typeof payload[key] === 'string') {
                            roomCloudImages = payload[key].split(',').map(s => s.trim()).filter(u => u.startsWith('http'));
                        }
                    } catch {}
                }

                const fileImages = (uploadedRoomImages[idx] && uploadedRoomImages[idx].length) ? uploadedRoomImages[idx] : [];
                const mergedImages = roomCloudImages.length ? roomCloudImages : (fileImages.length ? fileImages : (Array.isArray(r.images) ? r.images : []));
                return { ...r, images: mergedImages };
            });
        }

        const existing = await Hotel.findOne({ id: normalizedHotel.id });
        if (existing) {
            const updated = await Hotel.findOneAndUpdate(
                { id: normalizedHotel.id },
                { $set: normalizedHotel },
                { new: true }
            );
            return res.status(200).json({ success: true, message: 'Hotel updated successfully', hotel: updated });
        }

        const created = await Hotel.create(normalizedHotel);
        return res.status(201).json({ success: true, message: 'Hotel created successfully', hotel: created });
    } catch (error) {
        console.error('Error creating hotel:', error);
        return res.status(400).json({ success: false, message: 'Error creating hotel', error: error.message });
    }
});

// DELETE /api/admin/hotels/:id - Soft delete a hotel (set isActive=false)
router.delete('/hotels/:id', async (req, res) => {
    res.header('Access-Control-Allow-Origin', '*');
    res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, PATCH, DELETE, OPTIONS');
    res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept, Authorization, Content-Length, Accept-Encoding, X-CSRF-Token');
    res.header('Access-Control-Max-Age', '86400');

    try {
        // If hard delete requested, remove document entirely
        if ((req.query.hard || '').toString() === '1') {
            const result = await Hotel.deleteOne({ id: req.params.id });
            if (result.deletedCount === 0) {
                return res.status(404).json({ success: false, message: 'Hotel not found' });
            }
            return res.json({ success: true, message: 'Hotel permanently deleted' });
        }

        // Default: soft delete
        const hotel = await Hotel.findOneAndUpdate(
            { id: req.params.id },
            { $set: { isActive: false } },
            { new: true }
        );

        if (!hotel) {
            return res.status(404).json({ success: false, message: 'Hotel not found' });
        }

        return res.json({ success: true, message: 'Hotel deleted successfully' });
    } catch (error) {
        console.error('Error deleting hotel:', error);
        return res.status(500).json({ success: false, message: 'Error deleting hotel', error: error.message });
    }
});

module.exports = router;


