const mongoose = require('mongoose');

const deliverySchema = new mongoose.Schema({
  pincode: {
    type: String,
    required: true,
    unique: true,
  },
  city: {
    type: String,
    required: true,
  },
  state: {
    type: String,
    required: true,
  },
  deliveryDays: {
    type: Number,
    required: true,
    default: 7,
  },
  isServiceable: {
    type: Boolean,
    default: true,
  },
}, {
  timestamps: true,
});

module.exports = mongoose.model('Delivery', deliverySchema);
