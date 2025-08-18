const mongoose = require('mongoose');

const ramadanOfferSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true },
  title_en: { type: String, required: true },
  title_ar: { type: String, required: true },
  description_en: { type: String, required: true },
  description_ar: { type: String, required: true },
  hotel_id: { type: String, required: true, ref: 'Hotel' },
  
  // Offer details
  originalPrice: { type: Number, required: true },
  offerPrice: { type: Number, required: true },
  discount: { type: Number, required: true }, // Percentage
  
  // Validity
  startDate: { type: Date, required: true },
  endDate: { type: Date, required: true },
  
  // Booking constraints
  minStayNights: { type: Number, default: 1 },
  maxStayNights: { type: Number },
  blackoutDates: [{ type: Date }],
  
  // Offer details
  includes: {
    en: [{ type: String }],
    ar: [{ type: String }]
  },
  terms: {
    en: [{ type: String }],
    ar: [{ type: String }]
  },
  
  // Room specifications
  roomType: { type: String },
  capacity: {
    adults: { type: Number, required: true },
    children: { type: Number, default: 0 }
  },
  
  // Images and media
  images: [{ type: String }],
  mainImage: { type: String },
  
  // Status
  isActive: { type: Boolean, default: true },
  isFeatured: { type: Boolean, default: false },
  availableRooms: { type: Number, default: 10 },
  bookedCount: { type: Number, default: 0 },
  
  // SEO
  slug_en: { type: String },
  slug_ar: { type: String }
}, {
  timestamps: true
});

// Indexes
ramadanOfferSchema.index({ hotel_id: 1 });
ramadanOfferSchema.index({ startDate: 1, endDate: 1 });
ramadanOfferSchema.index({ isActive: 1, isFeatured: -1 });
ramadanOfferSchema.index({ offerPrice: 1 });

module.exports = mongoose.model('RamadanOffer', ramadanOfferSchema);