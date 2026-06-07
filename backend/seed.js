require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/User');

const seedAdmin = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    const adminEmail = 'shalinicse236@gmail.com';
    const existingAdmin = await User.findOne({ email: adminEmail });

    if (existingAdmin) {
      console.log('✓ Admin user already exists');
      await mongoose.connection.close();
      return;
    }

    const admin = new User({
      name: 'Shalini',
      email: adminEmail,
      password: 'Shalini@123',
      role: 'admin',
    });

    await admin.save();
    console.log('✓ Admin user created successfully!');
    console.log(`Email: ${adminEmail}`);
    console.log(`Password: Shalini@123`);

    await mongoose.connection.close();
  } catch (error) {
    console.error('Error:', error.message);
    process.exit(1);
  }
};

seedAdmin();
