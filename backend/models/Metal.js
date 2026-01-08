const mongoose = require('mongoose');

const metalSchema = new mongoose.Schema({
  type: {
    type: String,
    required: true,
    enum: ['yellow', 'white', 'rose'],
  },
  purity: {
    type: String,
    required: true,
    enum: ['14K', '18K', '22K', '24K'],
  },
  displayName: {
    type: String,
    required: true,
  },
  pricePerGram: {
    type: Number,
    required: true,
  },
  weight: {
    type: Number,
    required: true,
    default: 2.5,
  },
  isActive: {
    type: Boolean,
    default: true,
  },
}, {
  timestamps: true,
});

module.exports = mongoose.model('Metal', metalSchema);
