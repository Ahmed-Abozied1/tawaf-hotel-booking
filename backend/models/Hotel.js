const mongoose = require('mongoose');

const roomSchema = new mongoose.Schema({
  id: { type: String, required: true },
  name_en: { type: String, required: true },
  name_ar: { type: String, required: true },
  description_en: { type: String, required: true },
  description_ar: { type: String, required: true },
  price: { type: Number },
  originalPrice: { type: Number },
  discountedPrice: { type: Number },
  discount: { type: Number, default: 0 },
  capacity: {
    adults: { type: Number, required: true },
    children: { type: Number, default: 0 }
  },
  amenities: [{ type: String }],
  images: [{ type: String }],
  isAvailable: { type: Boolean, default: true }
});

const hotelSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true },
  name_en: { type: String, required: true },
  name_ar: { type: String, required: true },
  description_en: { type: String, required: true },
  description_ar: { type: String, required: true },
  city: { 
    type: String, 
    required: true,
    enum: ['makkah', 'madinah']
  },
  address_en: { type: String, required: true },
  address_ar: { type: String, required: true },
  // location removed in favor of locationLink
  locationLink: { type: String },
  distanceFromHaram: { type: Number }, // in meters
  rating: { type: Number, min: 0, max: 5, default: 0 },
  reviewsCount: { type: Number, default: 0 },
  stars: { type: Number, min: 1, max: 5, required: true },
  images: [{ type: String }],
  mainImage: { type: String },
  amenities: [{ type: String }],
  amenitiesWithImages: [{
    name_ar: { type: String, required: true },
    name_en: { type: String, required: true },
    image: { type: String, required: true }
  }],
  rooms: [roomSchema],
  originalPrice: { type: Number },
  discountedPrice: { type: Number },
  discount: { type: Number, default: 0 },
  createdBy: { type: String, default: 'unknown' },
  priceRange: {
    min: { type: Number },
    max: { type: Number }
  },
  isActive: { type: Boolean, default: true },
  isFeatured: { type: Boolean, default: false },
  checkInTime: { type: String, default: '15:00' },
  checkOutTime: { type: String, default: '12:00' },
  policies_en: { type: String },
  policies_ar: { type: String },
  contact: {
    phone: { type: String },
    email: { type: String },
    website: { type: String }
  }
}, {
  timestamps: true
});

// Index for better search performance
hotelSchema.index({ city: 1, isActive: 1 });
hotelSchema.index({ rating: -1 });
hotelSchema.index({ 'priceRange.min': 1, 'priceRange.max': 1 });

module.exports = mongoose.model('Hotel', hotelSchema);