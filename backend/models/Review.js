const mongoose = require('mongoose');

const reviewSchema = new mongoose.Schema({
  hotel_id: { 
    type: String, 
    required: true,
    ref: 'Hotel'
  },
  name: { type: String, required: true },
  rate: { 
    type: Number, 
    required: true,
    min: 0,
    max: 5
  },
  description: { type: String, required: true },
  image: { type: String }, // Customer photo
  isVerified: { type: Boolean, default: false },
  isApproved: { type: Boolean, default: true },
  helpfulVotes: { type: Number, default: 0 },
  reportCount: { type: Number, default: 0 }
}, {
  timestamps: true
});

// Index for better performance
reviewSchema.index({ hotel_id: 1, createdAt: -1 });
reviewSchema.index({ rate: -1 });
reviewSchema.index({ isApproved: 1 });

module.exports = mongoose.model('Review', reviewSchema);