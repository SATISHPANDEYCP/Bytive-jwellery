const express = require('express');
const router = express.Router();
const { body, param, validationResult } = require('express-validator');
const Product = require('../models/Product');
const Metal = require('../models/Metal');
const Diamond = require('../models/Diamond');
const Inventory = require('../models/Inventory');
const PricingService = require('../services/pricingService');

router.get('/:sku', async (req, res) => {
  try {
    const product = await Product.findOne({ sku: req.params.sku, isActive: true })
      .populate('availableMetals')
      .populate('availableDiamonds');

    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found',
      });
    }

    res.json({
      success: true,
      data: product,
    });
  } catch (error) {
    console.error('Error fetching product:', error);
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message,
    });
  }
});

router.post(
  '/:sku/calculate-price',
  [
    param('sku').notEmpty().withMessage('Product SKU is required'),
    body('metalId').notEmpty().withMessage('Metal selection is required'),
    body('diamondId').notEmpty().withMessage('Diamond selection is required'),
    body('ringSize').optional().isNumeric().withMessage('Ring size must be a number'),
  ],
  async (req, res) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({
          success: false,
          errors: errors.array(),
        });
      }

      const { metalId, diamondId } = req.body;

      const product = await Product.findOne({ sku: req.params.sku, isActive: true });
      if (!product) {
        return res.status(404).json({
          success: false,
          message: 'Product not found',
        });
      }

      const metal = await Metal.findById(metalId);
      if (!metal || !metal.isActive) {
        return res.status(400).json({
          success: false,
          message: 'Invalid or unavailable metal selection',
        });
      }

      const diamond = await Diamond.findById(diamondId);
      if (!diamond || !diamond.isActive) {
        return res.status(400).json({
          success: false,
          message: 'Invalid or unavailable diamond selection',
        });
      }

      const priceCalculation = PricingService.calculatePrice({
        basePrice: product.basePrice,
        metal,
        diamond,
        makingCharges: product.makingCharges,
        taxPercentage: product.taxPercentage,
        exchangeDiscount: product.exchangeDiscount,
      });

      if (!priceCalculation.success) {
        return res.status(400).json(priceCalculation);
      }

      res.json({
        success: true,
        data: priceCalculation,
      });
    } catch (error) {
      console.error('Error calculating price:', error);
      res.status(500).json({
        success: false,
        message: 'Server error',
        error: error.message,
      });
    }
  }
);

router.post(
  '/:sku/check-availability',
  [
    param('sku').notEmpty().withMessage('Product SKU is required'),
    body('metalId').notEmpty().withMessage('Metal selection is required'),
    body('diamondId').notEmpty().withMessage('Diamond selection is required'),
    body('ringSize').notEmpty().isNumeric().withMessage('Ring size is required and must be a number'),
  ],
  async (req, res) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({
          success: false,
          errors: errors.array(),
        });
      }

      const { metalId, diamondId, ringSize } = req.body;

      const product = await Product.findOne({ sku: req.params.sku, isActive: true });
      if (!product) {
        return res.status(404).json({
          success: false,
          message: 'Product not found',
        });
      }

      if (!product.availableRingSizes.includes(Number(ringSize))) {
        return res.status(400).json({
          success: false,
          message: 'Selected ring size is not available for this product',
        });
      }

      const inventory = await Inventory.findOne({
        product: product._id,
        metal: metalId,
        diamond: diamondId,
        ringSize: Number(ringSize),
      });

      const availability = await PricingService.validateAvailability(inventory);

      res.json({
        success: true,
        data: availability,
      });
    } catch (error) {
      console.error('Error checking availability:', error);
      res.status(500).json({
        success: false,
        message: 'Server error',
        error: error.message,
      });
    }
  }
);

router.post(
  '/check-delivery',
  [body('pincode').notEmpty().isLength({ min: 6, max: 6 }).withMessage('Valid 6-digit pincode is required')],
  async (req, res) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({
          success: false,
          errors: errors.array(),
        });
      }

      const { pincode } = req.body;

      const pincodeNumber = parseInt(pincode);
      const isEven = pincodeNumber % 2 === 0;

      if (!isEven) {
        return res.status(404).json({
          success: false,
          message: 'Not deliverable',
        });
      }

      res.json({
        success: true,
        data: {
          pincode: pincode,
          estimatedDelivery: '21 Jan 2026',
          isServiceable: true,
          isFreeShipping: true,
        },
      });
    } catch (error) {
      console.error('Error checking delivery:', error);
      res.status(500).json({
        success: false,
        message: 'Server error',
        error: error.message,
      });
    }
  }
);

router.get('/', async (req, res) => {
  try {
    const products = await Product.find({ isActive: true })
      .populate('availableMetals')
      .populate('availableDiamonds')
      .select('-__v');

    res.json({
      success: true,
      count: products.length,
      data: products,
    });
  } catch (error) {
    console.error('Error fetching products:', error);
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message,
    });
  }
});

module.exports = router;
