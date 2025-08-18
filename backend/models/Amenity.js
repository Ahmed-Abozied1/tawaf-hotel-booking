const mongoose = require('mongoose');

const amenitySchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true },
  name_en: { type: String, required: true },
  name_ar: { type: String, required: true },
  description_en: { type: String },
  description_ar: { type: String },
  icon: { type: String }, // Icon name or URL
  category: { 
    type: String,
    enum: ['room', 'hotel', 'service', 'facility', 'dining', 'wellness', 'business', 'transport'],
    required: true
  },
  isPopular: { type: Boolean, default: false },
  sortOrder: { type: Number, default: 0 }
}, {
  timestamps: true
});

// Index for better performance
amenitySchema.index({ category: 1, sortOrder: 1 });
amenitySchema.index({ isPopular: -1 });

module.exports = mongoose.model('Amenity', amenitySchema);