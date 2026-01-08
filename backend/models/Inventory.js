const mongoose = require('mongoose');

const inventorySchema = new mongoose.Schema({
  product: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Product',
    required: true,
  },
  metal: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Metal',
    required: true,
  },
  diamond: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Diamond',
    required: true,
  },
  ringSize: {
    type: Number,
    required: true,
  },
  quantity: {
    type: Number,
    required: true,
    default: 0,
  },
  reserved: {
    type: Number,
    default: 0,
  },
  isAvailable: {
    type: Boolean,
    default: true,
  },
}, {
  timestamps: true,
});

inventorySchema.index({ product: 1, metal: 1, diamond: 1, ringSize: 1 });

module.exports = mongoose.model('Inventory', inventorySchema);
