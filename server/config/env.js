const path = require('path');
const dotenv = require('dotenv');

// Explicitly load .env file from server root directory
dotenv.config({ path: path.join(__dirname, '../.env') });

const requiredEnvVars = ['MONGODB_URI', 'JWT_SECRET'];

for (const envVar of requiredEnvVars) {
  if (!process.env[envVar]) {
    console.error(`❌ CRITICAL CONFIGURATION ERROR: Missing required environment variable: ${envVar}`);
    console.error(`Please check your server/.env file.`);
    process.exit(1);
  }
}

module.exports = {
  port: parseInt(process.env.PORT || '5000', 10),
  nodeEnv: process.env.NODE_ENV || 'development',
  clientUrl: process.env.CLIENT_URL || 'http://localhost:5173',
  mongoUri: process.env.MONGODB_URI,
  jwtSecret: process.env.JWT_SECRET,
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || '7d',
  geminiApiKey: process.env.GEMINI_API_KEY,
};
