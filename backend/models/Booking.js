const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
  bookingId: { 
    type: String, 
    required: true, 
    unique: true,
    default: () => 'BK' + Date.now() + Math.floor(Math.random() * 1000)
  },
  fullname: { type: String, required: true },
  phonenumber: { type: String, required: true },
  specialrequest: { type: String, default: '' },
  
  // Stay details
  check_in_ar: { type: String, required: true },
  check_in_en: { type: String, required: true },
  check_out_ar: { type: String, required: true },
  check_out_en: { type: String, required: true },
  
  // Guest details
  numberofadult: { type: Number, required: true, min: 1 },
  numberofchild: { type: Number, default: 0 },
  numberofroom: { type: Number, required: true, min: 1 },
  age_child: [{ type: Number }], // Array of children ages
  
  // Booking details
  room_id: { type: String }, // Either room_id or offer_id
  offer_id: { type: String },
  hotel_id: { type: String, required: true },
  totalprice: { type: Number, required: true },
  
  // Status
  status: { 
    type: String, 
    enum: ['pending', 'confirmed', 'cancelled', 'completed'],
    default: 'pending'
  },
  
  // Payment details
  paymentStatus: {
    type: String,
    enum: ['pending', 'paid', 'refunded', 'failed'],
    default: 'pending'
  },
  paymentMethod: { type: String },
  transactionId: { type: String },
  
  // Admin notes
  adminNotes: { type: String },
  cancellationReason: { type: String },
  
  // Confirmation details
  confirmationCode: { 
    type: String,
    default: () => Math.random().toString(36).substr(2, 8).toUpperCase()
  }
}, {
  timestamps: true
});

// Indexes for better performance
bookingSchema.index({ bookingId: 1 });
bookingSchema.index({ hotel_id: 1, createdAt: -1 });
bookingSchema.index({ status: 1 });
bookingSchema.index({ phonenumber: 1 });

module.exports = mongoose.model('Booking', bookingSchema);