const dotenv = require("dotenv");

dotenv.config();

const env = {
  PORT: Number(process.env.PORT || 4000),
  NODE_ENV: process.env.NODE_ENV || "development",
  MONGODB_URI: process.env.MONGODB_URI || ""
};

if (!env.MONGODB_URI) {
  console.warn("Warning: MONGODB_URI is not set.");
}

module.exports = { env };
