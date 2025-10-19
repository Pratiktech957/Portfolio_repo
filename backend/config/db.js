const mongoose = require('mongoose');

const connectDB = async () => {
  const MONGO_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/portfolio';
  try {
    await mongoose.connect(MONGO_URI);
    console.log('✅ MongoDB Connected');
  } catch (err) {
    console.error('❌ MongoDB Connection Failed:', err.message);
    process.exit(1);
  }
};

module.exports = connectDB;
