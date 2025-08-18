const express = require('express');
const router = express.Router();
const PromoCode = require('../models/PromoCode');

// POST /api/promocode/validate - Validate promo code
router.post('/validate', async (req, res) => {
  try {
    const { code, orderValue, hotel_id, city, stayNights } = req.body;

    if (!code || !orderValue) {
      return res.status(400).json({
        success: false,
        message: 'Code and order value are required'
      });
    }

    // Find promo code
    const promoCode = await PromoCode.findOne({
      code: code.toUpperCase(),
      isActive: true,
      startDate: { $lte: new Date() },
      endDate: { $gte: new Date() }
    });

    if (!promoCode) {
      return res.status(404).json({
        success: false,
        message: 'Invalid or expired promo code'
      });
    }

    // Check usage limits
    if (promoCode.maxUses && promoCode.currentUses >= promoCode.maxUses) {
      return res.status(400).json({
        success: false,
        message: 'Promo code usage limit exceeded'
      });
    }

    // Check minimum order value
    if (orderValue < promoCode.minOrderValue) {
      return res.status(400).json({
        success: false,
        message: `Minimum order value is ${promoCode.minOrderValue}`
      });
    }

    // Check hotel restrictions
    if (promoCode.applicableHotels.length > 0 && hotel_id) {
      if (!promoCode.applicableHotels.includes(hotel_id)) {
        return res.status(400).json({
          success: false,
          message: 'Promo code not applicable for this hotel'
        });
      }
    }

    // Check city restrictions
    if (promoCode.applicableCities.length > 0 && city) {
      if (!promoCode.applicableCities.includes(city)) {
        return res.status(400).json({
          success: false,
          message: 'Promo code not applicable for this city'
        });
      }
    }

    // Check minimum stay nights
    if (stayNights && stayNights < promoCode.minStayNights) {
      return res.status(400).json({
        success: false,
        message: `Minimum stay is ${promoCode.minStayNights} nights`
      });
    }

    // Calculate discount
    let discountAmount = 0;
    if (promoCode.discountType === 'percentage') {
      discountAmount = (orderValue * promoCode.discountValue) / 100;
      if (promoCode.maxDiscount && discountAmount > promoCode.maxDiscount) {
        discountAmount = promoCode.maxDiscount;
      }
    } else {
      discountAmount = promoCode.discountValue;
    }

    // Ensure discount doesn't exceed order value
    if (discountAmount > orderValue) {
      discountAmount = orderValue;
    }

    res.json({
      success: true,
      message: 'Promo code is valid',
      promoCode: {
        code: promoCode.code,
        name_en: promoCode.name_en,
        name_ar: promoCode.name_ar,
        description_en: promoCode.description_en,
        description_ar: promoCode.description_ar,
        discountType: promoCode.discountType,
        discountValue: promoCode.discountValue
      },
      discountAmount,
      finalAmount: orderValue - discountAmount
    });

  } catch (error) {
    console.error('Promo code validation error:', error);
    res.status(500).json({
      success: false,
      message: 'Error validating promo code',
      error: error.message
    });
  }
});

// POST /api/promocode/apply - Apply promo code to booking
router.post('/apply', async (req, res) => {
  try {
    const { code, bookingId, userId, discountApplied } = req.body;

    const promoCode = await PromoCode.findOne({
      code: code.toUpperCase(),
      isActive: true
    });

    if (!promoCode) {
      return res.status(404).json({
        success: false,
        message: 'Promo code not found'
      });
    }

    // Add to usage history
    promoCode.usageHistory.push({
      userId: userId || 'guest',
      bookingId,
      discountApplied,
      usedAt: new Date()
    });

    // Increment usage count
    promoCode.currentUses += 1;

    await promoCode.save();

    res.json({
      success: true,
      message: 'Promo code applied successfully'
    });

  } catch (error) {
    console.error('Promo code apply error:', error);
    res.status(500).json({
      success: false,
      message: 'Error applying promo code',
      error: error.message
    });
  }
});

// GET /api/promocode - Get all promo codes (Admin)
router.get('/', async (req, res) => {
  try {
    const { page = 1, limit = 20, isActive } = req.query;

    let query = {};
    if (isActive !== undefined) {
      query.isActive = isActive === 'true';
    }

    const skip = (parseInt(page) - 1) * parseInt(limit);
    
    const promoCodes = await PromoCode.find(query)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    const total = await PromoCode.countDocuments(query);

    res.json({
      success: true,
      promoCodes,
      total,
      page: parseInt(page),
      pages: Math.ceil(total / parseInt(limit))
    });

  } catch (error) {
    console.error('Promo codes fetch error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching promo codes',
      error: error.message
    });
  }
});

// POST /api/promocode - Create new promo code
router.post('/', async (req, res) => {
  try {
    const promoCodeData = req.body;
    
    // Ensure code is uppercase
    promoCodeData.code = promoCodeData.code.toUpperCase();

    const promoCode = new PromoCode(promoCodeData);
    await promoCode.save();

    res.status(201).json({
      success: true,
      message: 'Promo code created successfully',
      promoCode
    });

  } catch (error) {
    console.error('Promo code creation error:', error);
    res.status(400).json({
      success: false,
      message: 'Error creating promo code',
      error: error.message
    });
  }
});

// PUT /api/promocode/:code - Update promo code
router.put('/:code', async (req, res) => {
  try {
    const promoCode = await PromoCode.findOneAndUpdate(
      { code: req.params.code.toUpperCase() },
      req.body,
      { new: true, runValidators: true }
    );

    if (!promoCode) {
      return res.status(404).json({
        success: false,
        message: 'Promo code not found'
      });
    }

    res.json({
      success: true,
      message: 'Promo code updated successfully',
      promoCode
    });

  } catch (error) {
    console.error('Promo code update error:', error);
    res.status(400).json({
      success: false,
      message: 'Error updating promo code',
      error: error.message
    });
  }
});

// DELETE /api/promocode/:code - Delete promo code
router.delete('/:code', async (req, res) => {
  try {
    const promoCode = await PromoCode.findOneAndUpdate(
      { code: req.params.code.toUpperCase() },
      { isActive: false },
      { new: true }
    );

    if (!promoCode) {
      return res.status(404).json({
        success: false,
        message: 'Promo code not found'
      });
    }

    res.json({
      success: true,
      message: 'Promo code deactivated successfully'
    });

  } catch (error) {
    console.error('Promo code deletion error:', error);
    res.status(500).json({
      success: false,
      message: 'Error deleting promo code',
      error: error.message
    });
  }
});

// GET /api/promocode/stats - Get promo code usage statistics
router.get('/stats', async (req, res) => {
  try {
    const stats = await PromoCode.aggregate([
      {
        $group: {
          _id: null,
          totalCodes: { $sum: 1 },
          activeCodes: { 
            $sum: { $cond: [{ $eq: ['$isActive', true] }, 1, 0] } 
          },
          totalUsages: { $sum: '$currentUses' },
          totalDiscountGiven: {
            $sum: {
              $reduce: {
                input: '$usageHistory',
                initialValue: 0,
                in: { $add: ['$$value', '$$this.discountApplied'] }
              }
            }
          }
        }
      }
    ]);

    res.json({
      success: true,
      stats: stats.length > 0 ? stats[0] : {
        totalCodes: 0,
        activeCodes: 0,
        totalUsages: 0,
        totalDiscountGiven: 0
      }
    });

  } catch (error) {
    console.error('Promo code stats error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching promo code statistics',
      error: error.message
    });
  }
});

module.exports = router;