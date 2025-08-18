const express = require('express');
const router = express.Router();
const Terms = require('../models/Terms');

// GET /api/terms - Get terms and conditions
router.get('/', async (req, res) => {
  try {
    const { type = 'terms' } = req.query;

    const terms = await Terms.findOne({ 
      type, 
      isActive: true 
    }).sort({ createdAt: -1 });

    if (!terms) {
      // Return default terms if none found
      const defaultTerms = {
        id: 'default_terms',
        title_en: 'Terms and Conditions',
        title_ar: 'الشروط والأحكام',
        content_en: `
          <h2>Terms and Conditions</h2>
          <p>Welcome to Tawaf Hotel Booking System. By using our services, you agree to the following terms:</p>
          
          <h3>1. Booking Policy</h3>
          <p>All bookings are subject to availability and confirmation.</p>
          
          <h3>2. Payment Terms</h3>
          <p>Payment is required at the time of booking confirmation.</p>
          
          <h3>3. Cancellation Policy</h3>
          <p>Cancellations must be made at least 24 hours before check-in.</p>
          
          <h3>4. Hotel Policies</h3>
          <p>Guests must comply with individual hotel policies and regulations.</p>
          
          <h3>5. Liability</h3>
          <p>Tawaf acts as a booking platform and is not liable for hotel services.</p>
          
          <h3>Contact Us</h3>
          <p>For any questions, please contact our customer service team.</p>
        `,
        content_ar: `
          <h2>الشروط والأحكام</h2>
          <p>مرحباً بكم في نظام حجز فنادق طواف. باستخدام خدماتنا، فإنكم توافقون على الشروط التالية:</p>
          
          <h3>1. سياسة الحجز</h3>
          <p>جميع الحجوزات تخضع للتوفر والتأكيد.</p>
          
          <h3>2. شروط الدفع</h3>
          <p>يتطلب الدفع في وقت تأكيد الحجز.</p>
          
          <h3>3. سياسة الإلغاء</h3>
          <p>يجب إجراء الإلغاءات قبل 24 ساعة على الأقل من تسجيل الوصول.</p>
          
          <h3>4. سياسات الفندق</h3>
          <p>يجب على الضيوف الامتثال لسياسات ولوائح الفندق الفردية.</p>
          
          <h3>5. المسؤولية</h3>
          <p>طواف يعمل كمنصة حجز وغير مسؤول عن خدمات الفندق.</p>
          
          <h3>اتصل بنا</h3>
          <p>لأي استفسارات، يرجى الاتصال بفريق خدمة العملاء لدينا.</p>
        `,
        type: 'terms',
        version: '1.0',
        effectiveDate: new Date(),
        isActive: true
      };

      return res.json({
        success: true,
        terms: defaultTerms
      });
    }

    res.json({
      success: true,
      terms
    });

  } catch (error) {
    console.error('Terms fetch error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching terms',
      error: error.message
    });
  }
});

// GET /api/terms/all - Get all terms types
router.get('/all', async (req, res) => {
  try {
    const terms = await Terms.find({ isActive: true })
      .sort({ type: 1, createdAt: -1 });

    const termsByType = {};
    terms.forEach(term => {
      if (!termsByType[term.type]) {
        termsByType[term.type] = term;
      }
    });

    res.json({
      success: true,
      terms: Object.values(termsByType)
    });

  } catch (error) {
    console.error('All terms fetch error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching all terms',
      error: error.message
    });
  }
});

// POST /api/terms - Create new terms
router.post('/', async (req, res) => {
  try {
    const termsData = req.body;
    
    if (!termsData.id) {
      termsData.id = termsData.type + '_' + Date.now();
    }

    // Deactivate previous terms of the same type
    await Terms.updateMany(
      { type: termsData.type },
      { isActive: false }
    );

    const terms = new Terms(termsData);
    await terms.save();

    res.status(201).json({
      success: true,
      message: 'Terms created successfully',
      terms
    });

  } catch (error) {
    console.error('Terms creation error:', error);
    res.status(400).json({
      success: false,
      message: 'Error creating terms',
      error: error.message
    });
  }
});

// PUT /api/terms/:id - Update terms
router.put('/:id', async (req, res) => {
  try {
    const terms = await Terms.findOneAndUpdate(
      { id: req.params.id },
      req.body,
      { new: true, runValidators: true }
    );

    if (!terms) {
      return res.status(404).json({
        success: false,
        message: 'Terms not found'
      });
    }

    res.json({
      success: true,
      message: 'Terms updated successfully',
      terms
    });

  } catch (error) {
    console.error('Terms update error:', error);
    res.status(400).json({
      success: false,
      message: 'Error updating terms',
      error: error.message
    });
  }
});

// DELETE /api/terms/:id - Delete terms (soft delete)
router.delete('/:id', async (req, res) => {
  try {
    const terms = await Terms.findOneAndUpdate(
      { id: req.params.id },
      { isActive: false },
      { new: true }
    );

    if (!terms) {
      return res.status(404).json({
        success: false,
        message: 'Terms not found'
      });
    }

    res.json({
      success: true,
      message: 'Terms deleted successfully'
    });

  } catch (error) {
    console.error('Terms deletion error:', error);
    res.status(500).json({
      success: false,
      message: 'Error deleting terms',
      error: error.message
    });
  }
});

module.exports = router;