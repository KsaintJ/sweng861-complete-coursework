import mongoose from 'mongoose';
import User from './server/models/User.js';
import dotenv from 'dotenv';

dotenv.config();

const seedUser = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    // Check if user already exists
    const existingUser = await User.findOne({ email: 'test@example.com' });
    if (existingUser) {
      console.log('Test user already exists');
      mongoose.connection.close();
      return;
    }

    // Create new user
    const user = new User({
      email: 'test@example.com',
      password: 'TestPassword123!'
    });

    await user.save();
    console.log('Test user created successfully');
    mongoose.connection.close();
  } catch (error) {
    console.error('Error seeding user:', error);
    mongoose.connection.close();
  }
};

seedUser();