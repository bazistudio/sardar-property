import mongoose from 'mongoose';
import User from '../models/User';
import Property from '../models/Property';

// Load environment variables
import dotenv from 'dotenv';
dotenv.config({ path: '.env.local' });

const MONGODB_URI = process.env.MONGODB_URI as string;

if (!MONGODB_URI) {
  console.error('❌ ERROR: MONGODB_URI is not defined in .env.local');
  console.error('\n📋 Please create .env.local file with:');
  console.error('MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/sardar_property');
  console.error('\n💡 Get MongoDB URI from: https://cloud.mongodb.com');
  console.error('1. Create free cluster');
  console.error('2. Create database user');
  console.error('3. Whitelist IP (0.0.0.0/0 for all)');
  console.error('4. Get connection string');
  process.exit(1);
}

async function seedDatabase() {
  try {
    console.log('🔗 Connecting to MongoDB...');
    await mongoose.connect(MONGODB_URI);
    console.log('✅ Connected to MongoDB');

    // Create admin users
    const adminUsers = [
      {
        name: 'Super Admin',
        email: 'admin@sardar.com',
        password: 'admin123',
        role: 'admin',
        phone: '+91 9876543210',
        isVerified: true,
      },
      {
        name: 'Property Manager',
        email: 'manager@sardar.com',
        password: 'manager123',
        role: 'admin',
        phone: '+91 9876543211',
        isVerified: true,
      },
      {
        name: 'Senior Agent',
        email: 'agent@sardar.com',
        password: 'agent123',
        role: 'admin',
        phone: '+91 9876543212',
        isVerified: true,
      },
      {
        name: 'Demo User',
        email: 'demo@example.com',
        password: 'demo123',
        role: 'user',
        phone: '+91 9876543213',
        isVerified: true,
      },
    ];

    console.log('👤 Creating users...');
    for (const userData of adminUsers) {
      const existingUser = await User.findOne({ email: userData.email });
      if (!existingUser) {
        await User.create(userData);
        console.log(`  ✅ Created user: ${userData.email} (${userData.role})`);
      } else {
        console.log(`  ⚠️  User exists: ${userData.email}`);
      }
    }

    // Get admin user for property ownership
    const adminUser = await User.findOne({ email: 'admin@sardar.com' });

    if (adminUser) {
      // Create sample properties
      const sampleProperties = [
        {
          title: 'Luxury Villa with Pool in Mumbai',
          description: 'Beautiful 4 BHK luxury villa with swimming pool, garden, and modern amenities.',
          price: 25000000,
          location: {
            address: '123 Luxury Lane, Bandra West',
            city: 'Mumbai',
            state: 'Maharashtra',
            country: 'India',
          },
          type: 'villa',
          category: 'sale',
          details: {
            bedrooms: 4,
            bathrooms: 3,
            area: 3500,
            yearBuilt: 2020,
            floors: 3,
            parking: 3,
          },
          amenities: ['Swimming Pool', 'Garden', 'Gym', 'Parking', 'Security'],
          images: [
            {
              url: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&auto=format&fit=crop',
              publicId: 'villa_1',
              isPrimary: true,
            },
          ],
          status: 'available',
          owner: adminUser._id,
          views: 1250,
          featured: true,
        },
        {
          title: 'Modern 3BHK Apartment in Delhi',
          description: 'Spacious 3 bedroom apartment in central Delhi with all modern amenities.',
          price: 18000000,
          location: {
            address: '456 Central Avenue, Connaught Place',
            city: 'Delhi',
            state: 'Delhi',
            country: 'India',
          },
          type: 'apartment',
          category: 'sale',
          details: {
            bedrooms: 3,
            bathrooms: 2,
            area: 2200,
            yearBuilt: 2019,
            floors: 12,
            parking: 2,
          },
          amenities: ['Club House', 'Gym', 'Swimming Pool', 'Parking'],
          images: [
            {
              url: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&auto=format&fit=crop',
              publicId: 'apartment_1',
              isPrimary: true,
            },
          ],
          status: 'available',
          owner: adminUser._id,
          views: 980,
          featured: true,
        },
      ];

      console.log('🏠 Creating properties...');
      for (const propertyData of sampleProperties) {
        const existingProperty = await Property.findOne({ title: propertyData.title });
        if (!existingProperty) {
          await Property.create(propertyData);
          console.log(`  ✅ Created: ${propertyData.title} (₹${propertyData.price.toLocaleString()})`);
        } else {
          console.log(`  ⚠️  Property exists: ${propertyData.title}`);
        }
      }
    }

    console.log('\n🎉 DATABASE SEEDING COMPLETED!');
    console.log('\n📋 TEST ACCOUNTS:');
    console.log('   Admin:     admin@sardar.com / admin123');
    console.log('   Manager:   manager@sardar.com / manager123');
    console.log('   Agent:     agent@sardar.com / agent123');
    console.log('   User:      demo@example.com / demo123');
    console.log('\n🚀 Start the app: npm run dev');
    console.log('🌐 Open: http://localhost:3000');
    
    process.exit(0);
  } catch (error) {
    const err = error instanceof Error ? error : new Error(String(error));
    console.error('❌ ERROR:', err.message);
    console.error('\n💡 TROUBLESHOOTING:');
    console.error('1. Check MONGODB_URI in .env.local');
    console.error('2. Make sure MongoDB Atlas IP is whitelisted');
    console.error('3. Check your username/password in connection string');
    process.exit(1);
  }
}

seedDatabase();