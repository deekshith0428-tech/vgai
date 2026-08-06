const mongoose = require('mongoose');
const dns = require('dns');
const bcrypt = require('bcryptjs');
const env = require('./env');

// Override default Node.js DNS servers to Google & Cloudflare Public DNS
// This resolves the Windows / ISP "querySrv ECONNREFUSED _mongodb._tcp" error for MongoDB Atlas SRV URIs
try {
  dns.setServers(['8.8.8.8', '8.8.4.4', '1.1.1.1']);
} catch (dnsErr) {
  console.warn('⚠️ Custom DNS setServers failed, attempting standard resolution:', dnsErr.message);
}

const seedInitialAdmin = async () => {
  try {
    const User = require('../models/User');
    const adminExists = await User.findOne({ role: 'admin' });
    if (!adminExists) {
      const salt = await bcrypt.genSalt(12);
      const hashedPassword = await bcrypt.hash('Admin@123', salt);
      await User.create({
        name: 'Sentinel Admin',
        email: 'admin@visionguard.ai',
        password: hashedPassword,
        role: 'admin',
        notificationPreferences: { emailAlerts: true, highRiskAlerts: true },
      });
      console.log('✅ [Database Seed] Initial EHS Admin user created (admin@visionguard.ai / Admin@123)');
    }
  } catch (seedErr) {
    console.error('⚠️ Admin seeding warning:', seedErr.message);
  }
};

const connectDB = async () => {
  try {
    if (!env.mongoUri) {
      throw new Error('MONGODB_URI is not defined in server/.env file.');
    }

    console.log('[Database] Connecting to MongoDB Atlas cluster...');

    const conn = await mongoose.connect(env.mongoUri, {
      serverSelectionTimeoutMS: 15000,
    });

    console.log(`✅ [Database] MongoDB Atlas Connected: ${conn.connection.host} [Database: ${conn.connection.name}]`);

    // Auto-seed initial admin if database is empty
    await seedInitialAdmin();

    return conn;
  } catch (error) {
    console.error(`❌ [Database Fatal Error] MongoDB Connection failed: ${error.message}`);
    console.error('Please verify your MONGODB_URI in server/.env, MongoDB Atlas IP Whitelist (0.0.0.0/0), and database credentials.');
    process.exit(1);
  }
};

module.exports = connectDB;
