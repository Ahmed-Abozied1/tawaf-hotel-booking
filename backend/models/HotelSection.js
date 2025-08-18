const mongoose = require('mongoose');

const hotelSectionSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true },
  city: { 
    type: String, 
    required: true,
    enum: ['makkah', 'madinah']
  },
  title_en: { type: String, required: true },
  title_ar: { type: String, required: true },
  description_en: { type: String, required: true },
  description_ar: { type: String, required: true },
  hotels: [{ 
    type: String, 
    ref: 'Hotel' 
  }],
  sortOrder: { type: Number, default: 0 },
  isActive: { type: Boolean, default: true }
}, {
  timestamps: true
});

// Index for better performance
hotelSectionSchema.index({ city: 1, isActive: 1, sortOrder: 1 });

module.exports = mongoose.model('HotelSection', hotelSectionSchema);