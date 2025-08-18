const mongoose = require('mongoose');

const termsSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true },
  title_en: { type: String, required: true },
  title_ar: { type: String, required: true },
  content_en: { type: String, required: true },
  content_ar: { type: String, required: true },
  type: { 
    type: String,
    enum: ['terms', 'privacy', 'cancellation', 'refund'],
    required: true
  },
  version: { type: String, default: '1.0' },
  effectiveDate: { type: Date, default: Date.now },
  isActive: { type: Boolean, default: true }
}, {
  timestamps: true
});

// Index
termsSchema.index({ type: 1, isActive: 1 });

module.exports = mongoose.model('Terms', termsSchema);