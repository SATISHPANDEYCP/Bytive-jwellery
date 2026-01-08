const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  sku: {
    type: String,
    required: true,
    unique: true,
  },
  category: {
    type: String,
    enum: ['ring', 'necklace', 'earring', 'bracelet'],
    required: true,
  },
  images: [{
    url: String,
    alt: String,
  }],
  certifications: [{
    name: String,
    description: String,
  }],
  basePrice: {
    type: Number,
    required: true,
  },
  makingCharges: {
    type: Number,
    required: true,
  },
  taxPercentage: {
    type: Number,
    default: 3,
  },
  exchangeDiscount: {
    percentage: {
      type: Number,
      default: 0,
    },
    applicableOn: {
      type: String,
      enum: ['making', 'total', 'none'],
      default: 'none',
    },
  },
  features: [{
    icon: String,
    title: String,
    description: String,
  }],
  availableMetals: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Metal',
  }],
  availableDiamonds: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Diamond',
  }],
  availableRingSizes: [{
    type: Number,
  }],
  isActive: {
    type: Boolean,
    default: true,
  },
}, {
  timestamps: true,
});

module.exports = mongoose.model('Product', productSchema);
