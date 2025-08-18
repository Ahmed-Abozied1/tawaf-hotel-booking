const mongoose = require('mongoose');

const promoCodeSchema = new mongoose.Schema({
  code: { type: String, required: true, unique: true, uppercase: true },
  name_en: { type: String, required: true },
  name_ar: { type: String, required: true },
  description_en: { type: String },
  description_ar: { type: String },
  
  // Discount details
  discountType: { 
    type: String,
    enum: ['percentage', 'fixed'],
    required: true
  },
  discountValue: { type: Number, required: true },
  maxDiscount: { type: Number }, // For percentage discounts
  minOrderValue: { type: Number, default: 0 },
  
  // Validity
  startDate: { type: Date, required: true },
  endDate: { type: Date, required: true },
  
  // Usage limits
  maxUses: { type: Number }, // Total uses allowed
  maxUsesPerUser: { type: Number, default: 1 },
  currentUses: { type: Number, default: 0 },
  
  // Applicable conditions
  applicableHotels: [{ type: String }], // Hotel IDs, empty means all
  applicableCities: [{ 
    type: String,
    enum: ['makkah', 'madinah']
  }], // Empty means all cities
  minStayNights: { type: Number, default: 1 },
  
  // Status
  isActive: { type: Boolean, default: true },
  
  // Usage tracking
  usageHistory: [{
    userId: { type: String },
    bookingId: { type: String },
    discountApplied: { type: Number },
    usedAt: { type: Date, default: Date.now }
  }]
}, {
  timestamps: true
});

// Indexes
promoCodeSchema.index({ code: 1 });
promoCodeSchema.index({ startDate: 1, endDate: 1 });
promoCodeSchema.index({ isActive: 1 });

module.exports = mongoose.model('PromoCode', promoCodeSchema);