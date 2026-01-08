require('dotenv').config();
const mongoose = require('mongoose');
const Product = require('../models/Product');
const Metal = require('../models/Metal');
const Diamond = require('../models/Diamond');
const Inventory = require('../models/Inventory');
const Delivery = require('../models/Delivery');

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('MongoDB Connected');
  } catch (error) {
    console.error('MongoDB Connection Error:', error.message);
    process.exit(1);
  }
};

const seedData = async () => {
  try {
    await Product.deleteMany({});
    await Metal.deleteMany({});
    await Diamond.deleteMany({});
    await Inventory.deleteMany({});
    await Delivery.deleteMany({});
    
    console.log('Cleared existing data');
    console.log('Seeding fresh data...');

    const metals = await Metal.insertMany([
      {
        type: 'yellow',
        purity: '18K',
        displayName: '18K Yellow',
        pricePerGram: 50,
        weight: 2.5,
      },
      {
        type: 'white',
        purity: '18K',
        displayName: '18K White',
        pricePerGram: 52,
        weight: 2.5,
      },
      {
        type: 'rose',
        purity: '18K',
        displayName: '18K Rose',
        pricePerGram: 51,
        weight: 2.5,
      },
      {
        type: 'yellow',
        purity: '14K',
        displayName: '14K Yellow',
        pricePerGram: 40,
        weight: 2.5,
      },
      {
        type: 'white',
        purity: '14K',
        displayName: '14K White',
        pricePerGram: 42,
        weight: 2.5,
      },
      {
        type: 'rose',
        purity: '14K',
        displayName: '14K Rose',
        pricePerGram: 41,
        weight: 2.5,
      },
    ]);

    console.log('Created metals');

    const diamonds = await Diamond.insertMany([
      {
        carat: 0.5,
        displayName: '0.5 Carat',
        clarity: 'VS1',
        color: 'G',
        cut: 'Excellent',
        pricePerCarat: 1500,
      },
      {
        carat: 0.75,
        displayName: '0.75 Carat',
        clarity: 'VS1',
        color: 'G',
        cut: 'Excellent',
        pricePerCarat: 1600,
      },
      {
        carat: 1.0,
        displayName: '1.0 Carat',
        clarity: 'VS1',
        color: 'G',
        cut: 'Excellent',
        pricePerCarat: 1800,
      },
      {
        carat: 1.5,
        displayName: '1.5 Carat',
        clarity: 'VVS2',
        color: 'F',
        cut: 'Excellent',
        pricePerCarat: 2000,
      },
    ]);

    console.log('Created diamonds');

    const product = await Product.create({
      name: 'Aurora Royale Diamond Ring',
      description: 'A timeless solitaire crafted for moments that last forever',
      sku: 'INSTOCK',
      category: 'ring',
      images: [
        {
          url: '/i0.jpg',
          alt: 'Aurora Royale Diamond Ring - Front View',
        },
        {
          url: '/i1.jpg',
          alt: 'Aurora Royale Diamond Ring - Side Angle',
        },
        {
          url: '/i2.jpg',
          alt: 'Aurora Royale Diamond Ring - Detail View',
        },
        {
          url: '/i3.jpg',
          alt: 'Aurora Royale Diamond Ring - Top View',
        },
        {
          url: '/i4.jpg',
          alt: 'Aurora Royale Diamond Ring - Close-up',
        },
      ],
      certifications: [
        {
          name: 'GIA Certified',
          description: 'Certified Diamonds',
        },
        {
          name: 'BIS Hallmarked',
          description: 'BIS Hallmarked',
        },
      ],
      basePrice: 500,
      makingCharges: 549,
      taxPercentage: 3,
      exchangeDiscount: {
        percentage: 15,
        applicableOn: 'making',
      },
      features: [
        {
          icon: '💎',
          title: 'Certified Diamonds',
          description: 'GIA certified diamonds',
        },
        {
          icon: '🔬',
          title: 'Ethically Sourced',
          description: 'Conflict-free diamonds',
        },
        {
          icon: '⚙️',
          title: 'Lifetime Maintenance',
          description: 'Free lifetime maintenance',
        },
      ],
      availableMetals: metals.map(m => m._id),
      availableDiamonds: diamonds.map(d => d._id),
      availableRingSizes: [5, 6, 7, 8, 9, 10, 11, 12],
    });

    console.log('Created product');

    const inventoryItems = [];
    for (const metal of metals) {
      for (const diamond of diamonds) {
        for (const size of product.availableRingSizes) {
          inventoryItems.push({
            product: product._id,
            metal: metal._id,
            diamond: diamond._id,
            ringSize: size,
            quantity: Math.floor(Math.random() * 10) + 5,
            reserved: 0,
            isAvailable: true,
          });
        }
      }
    }

    await Inventory.insertMany(inventoryItems);
    console.log('Created inventory');

    const deliveries = await Delivery.insertMany([
      {
        pincode: '500102',
        city: 'Hyderabad',
        state: 'Telangana',
        deliveryDays: 3,
        isServiceable: true,
      },
      {
        pincode: '110001',
        city: 'New Delhi',
        state: 'Delhi',
        deliveryDays: 4,
        isServiceable: true,
      },
      {
        pincode: '400001',
        city: 'Mumbai',
        state: 'Maharashtra',
        deliveryDays: 5,
        isServiceable: true,
      },
      {
        pincode: '560001',
        city: 'Bangalore',
        state: 'Karnataka',
        deliveryDays: 4,
        isServiceable: true,
      },
      {
        pincode: '600001',
        city: 'Chennai',
        state: 'Tamil Nadu',
        deliveryDays: 5,
        isServiceable: true,
      },
    ]);

    console.log('Created delivery data');

    console.log('\n Database seeded successfully!');
    console.log('\n Summary:');
    console.log(`   - Products: ${1}`);
    console.log(`   - Metals: ${metals.length}`);
    console.log(`   - Diamonds: ${diamonds.length}`);
    console.log(`   - Inventory Items: ${inventoryItems.length}`);
    console.log(`   - Delivery Locations: ${deliveries.length}`);

    process.exit(0);
  } catch (error) {
    console.error('Error seeding data:', error);
    process.exit(1);
  }
};

connectDB().then(() => seedData());
