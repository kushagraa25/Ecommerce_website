const mongoose = require('mongoose');
const dotenv = require('dotenv');
const bcrypt = require('bcryptjs');
const User = require('./models/User');
const Product = require('./models/Product');
const connectDB = require('./config/db');

dotenv.config();
connectDB();

const importData = async () => {
  try {
    await User.deleteMany();
    await Product.deleteMany();

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash('password123', salt);

    await User.create({
      name: 'Admin User',
      email: 'admin@shopnest.com',
      password: hashedPassword,
      role: 'admin'
    });

    const products = [
      // ─── Electronics ──────────────────────────────────────────────────────────
      {
        name: 'Wireless Noise-Cancelling Headphones',
        description: 'Premium ANC headphones with 30-hour battery life, spatial audio, and foldable design. Perfect for travel and deep work.',
        price: 12999,
        category: 'Electronics',
        stock: 15,
        imageUrl: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
        ratings: 4.8,
        numReviews: 124
      },
      {
        name: 'Professional DSLR Camera',
        description: '24.2MP APS-C sensor, 4K video recording, dual card slot and weather-sealed body. Built for pros, loved by enthusiasts.',
        price: 74999,
        category: 'Electronics',
        stock: 8,
        imageUrl: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
        ratings: 4.9,
        numReviews: 50
      },
      {
        name: 'Smart Watch Pro',
        description: 'Health monitoring, GPS, AMOLED display, and 7-day battery. Tracks your workouts, sleep, and heart rate seamlessly.',
        price: 8499,
        category: 'Electronics',
        stock: 30,
        imageUrl: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
        ratings: 4.6,
        numReviews: 89
      },
      {
        name: 'Portable Bluetooth Speaker',
        description: 'Waterproof 360° sound, 20-hour playtime, built-in mic, and a compact form factor ready for any adventure.',
        price: 3299,
        category: 'Electronics',
        stock: 25,
        imageUrl: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
        ratings: 4.5,
        numReviews: 67
      },

      // ─── Fashion ──────────────────────────────────────────────────────────────
      {
        name: 'Classic White Sneakers',
        description: 'Timeless minimalist design with premium leather upper and memory foam insole. Pairs with anything, looks great everywhere.',
        price: 4299,
        category: 'Fashion',
        stock: 50,
        imageUrl: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
        ratings: 4.5,
        numReviews: 89
      },
      {
        name: 'Oversized Graphic Hoodie',
        description: 'Drop-shoulder cut, 100% organic cotton fleece with vintage washed finish. Warm, cozy, and streetwear-ready.',
        price: 1899,
        category: 'Fashion',
        stock: 60,
        imageUrl: 'https://images.unsplash.com/photo-1556821840-3a63f15732ce?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
        ratings: 4.3,
        numReviews: 43
      },
      {
        name: 'Slim Fit Chinos',
        description: 'Versatile stretch-twill chinos in a modern slim silhouette. Comfortable enough for all-day wear, sharp enough for meetings.',
        price: 2199,
        category: 'Fashion',
        stock: 40,
        imageUrl: 'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
        ratings: 4.4,
        numReviews: 31
      },
      {
        name: 'Genuine Leather Tote Bag',
        description: 'Full-grain leather with suede interior, magnetic clasp, and spacious enough for a 15" laptop. Elegance meets function.',
        price: 5799,
        category: 'Fashion',
        stock: 20,
        imageUrl: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
        ratings: 4.7,
        numReviews: 28
      },

      // ─── Home & Living ─────────────────────────────────────────────────────────
      {
        name: 'Minimalist Modern Chair',
        description: 'Solid ashwood frame with breathable woven seat. A sculptural centerpiece for any contemporary living or dining room.',
        price: 9499,
        category: 'Home & Living',
        stock: 18,
        imageUrl: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
        ratings: 4.2,
        numReviews: 12
      },
      {
        name: 'Ceramic Pour-Over Coffee Set',
        description: 'Hand-thrown ceramic dripper, carafe, and two cups. Slow brewing perfected — for those who respect their morning ritual.',
        price: 1849,
        category: 'Home & Living',
        stock: 35,
        imageUrl: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
        ratings: 4.6,
        numReviews: 57
      },
      {
        name: 'Nordic LED Desk Lamp',
        description: 'Touch-dimming, 5 color temperatures, USB-C charging port built in, and a rotating head for perfect task lighting.',
        price: 2599,
        category: 'Home & Living',
        stock: 22,
        imageUrl: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
        ratings: 4.5,
        numReviews: 41
      },
      {
        name: 'Scented Soy Candle Set',
        description: 'Set of 4 hand-poured soy candles: Cedarwood, Lavender, Sandalwood & Vanilla. 40-hour burn time each.',
        price: 1199,
        category: 'Home & Living',
        stock: 55,
        imageUrl: 'https://images.unsplash.com/photo-1602523961358-f9f03dd557db?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
        ratings: 4.8,
        numReviews: 92
      },

      // ─── Sports ───────────────────────────────────────────────────────────────
      {
        name: 'Premium Yoga Mat',
        description: 'Extra-thick 6mm natural rubber mat with alignment guides, anti-slip texture, and carrying strap. Studio quality, home price.',
        price: 1599,
        category: 'Sports',
        stock: 40,
        imageUrl: 'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
        ratings: 4.7,
        numReviews: 115
      },
      {
        name: 'Adjustable Dumbbell Set',
        description: 'Quick-adjust dial system, 2–32 kg per dumbbell, compact storage tray. Replace an entire rack with one set.',
        price: 18999,
        category: 'Sports',
        stock: 12,
        imageUrl: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
        ratings: 4.9,
        numReviews: 73
      },
      {
        name: 'Trail Running Shoes',
        description: 'Aggressive multi-directional lugs, rock plate protection, and breathable mesh upper. Engineered for mountain terrain.',
        price: 6799,
        category: 'Sports',
        stock: 28,
        imageUrl: 'https://images.unsplash.com/photo-1460353581641-37baddab0fa2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
        ratings: 4.6,
        numReviews: 48
      },
      {
        name: 'Insulated Steel Water Bottle',
        description: '32oz vacuum-insulated stainless steel. Keeps drinks cold 48h / hot 24h. Leak-proof lid, fits most cup holders.',
        price: 1299,
        category: 'Sports',
        stock: 70,
        imageUrl: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
        ratings: 4.8,
        numReviews: 201
      },

      // ─── Beauty ───────────────────────────────────────────────────────────────
      {
        name: 'Vitamin C Brightening Serum',
        description: '15% L-Ascorbic Acid + Hyaluronic Acid + Ferulic Acid. Visibly reduces dark spots and boosts collagen in 4 weeks.',
        price: 1499,
        category: 'Beauty',
        stock: 45,
        imageUrl: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
        ratings: 4.7,
        numReviews: 183
      },
      {
        name: 'Precision Eyebrow Kit',
        description: 'Micro-pen, stencil set, tinted wax, and setting gel. Define, fill, and perfect your brows with zero guesswork.',
        price: 799,
        category: 'Beauty',
        stock: 60,
        imageUrl: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
        ratings: 4.4,
        numReviews: 65
      },
      {
        name: 'Argan Oil Hair Mask',
        description: 'Deep-conditioning treatment with Moroccan Argan Oil, Keratin & Biotin. Repairs damage and adds mirror-shine in one use.',
        price: 1099,
        category: 'Beauty',
        stock: 38,
        imageUrl: 'https://images.unsplash.com/photo-1556228852-6d35a585d566?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
        ratings: 4.6,
        numReviews: 77
      },
      {
        name: 'Matte Lipstick Collection',
        description: 'Set of 6 long-wearing matte shades — from nude to bold. Cruelty-free, vegan formula with moisturising vitamin E.',
        price: 1299,
        category: 'Beauty',
        stock: 50,
        imageUrl: 'https://images.unsplash.com/photo-1586495777744-4e6232bf2263?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
        ratings: 4.5,
        numReviews: 94
      },

      // ─── Books ────────────────────────────────────────────────────────────────
      {
        name: 'Atomic Habits — Deluxe Edition',
        description: 'James Clear\'s #1 NYT bestseller in a hardcover gift edition with annotations, habit trackers, and exclusive foreword.',
        price: 699,
        category: 'Books',
        stock: 80,
        imageUrl: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
        ratings: 4.9,
        numReviews: 432
      },
      {
        name: 'The Design of Everyday Things',
        description: 'Don Norman\'s seminal guide to human-centred design. Required reading for every product designer, engineer, and creator.',
        price: 549,
        category: 'Books',
        stock: 35,
        imageUrl: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
        ratings: 4.8,
        numReviews: 218
      },
      {
        name: 'Deep Work by Cal Newport',
        description: 'Rules for focused success in a distracted world. Practical strategies to train your brain for concentration and output.',
        price: 479,
        category: 'Books',
        stock: 42,
        imageUrl: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
        ratings: 4.7,
        numReviews: 156
      },
      {
        name: 'Sapiens: A Brief History of Humankind',
        description: 'Yuval Noah Harari\'s landmark narrative of human evolution — from the stone age to the age of algorithms. Illustrated edition.',
        price: 599,
        category: 'Books',
        stock: 55,
        imageUrl: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
        ratings: 4.8,
        numReviews: 389
      }
    ];

    await Product.insertMany(products);

    console.log('✅ 24 products seeded across 6 categories!');
    console.log('📧 Admin: admin@shopnest.com | 🔑 Password: password123');
    process.exit();
  } catch (error) {
    console.error(`❌ Seeder failed: ${error.message}`);
    process.exit(1);
  }
};

importData();
