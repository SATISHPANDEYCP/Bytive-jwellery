const mongoose = require('mongoose');

const diamondSchema = new mongoose.Schema({
  carat: {
    type: Number,
    required: true,
  },
  displayName: {
    type: String,
    required: true,
  },
  clarity: {
    type: String,
    enum: ['IF', 'VVS1', 'VVS2', 'VS1', 'VS2', 'SI1', 'SI2'],
    default: 'VS1',
  },
  color: {
    type: String,
    enum: ['D', 'E', 'F', 'G', 'H', 'I', 'J'],
    default: 'G',
  },
  cut: {
    type: String,
    enum: ['Excellent', 'Very Good', 'Good'],
    default: 'Excellent',
  },
  pricePerCarat: {
    type: Number,
    required: true,
  },
  isActive: {
    type: Boolean,
    default: true,
  },
}, {
  timestamps: true,
});

module.exports = mongoose.model('Diamond', diamondSchema);
