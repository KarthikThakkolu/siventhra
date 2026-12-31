
const dns = require("dns");
const mongoose = require("mongoose");

// Use Google DNS locally to resolve MongoDB Atlas SRV records.
// Render will use its own DNS configuration in production.
if (process.env.NODE_ENV !== "production") {
  dns.setServers([
    "2001:4860:4860::8888",
    "2001:4860:4860::8844"
  ]);
}

const connectDB = async () => {
  try {
    const mongoURI = process.env.MONGO_URI;

    if (!mongoURI) {
      throw new Error("MONGO_URI is missing from environment variables");
    }

    await mongoose.connect(mongoURI);

    console.log("MongoDB Atlas connected successfully");
  } catch (error) {
    console.error("MongoDB connection failed:", error.message);
    throw error;
  }
};

module.exports = connectDB;
