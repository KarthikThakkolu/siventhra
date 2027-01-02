
const dns = require("dns");
const mongoose = require("mongoose");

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
      throw new Error("MONGO_URI is missing");
    }

    await mongoose.connect(mongoURI);

    console.log("MongoDB connected successfully");
    console.log("DATABASE NAME:", mongoose.connection.name);
    console.log("DATABASE HOST:", mongoose.connection.host);

    const collections = await mongoose.connection.db
      .listCollections()
      .toArray();

    console.log(
      "AVAILABLE COLLECTIONS:",
      collections.map((collection) => collection.name)
    );

  } catch (error) {
    console.error("MongoDB connection failed:", error);
    throw error;
  }
};

module.exports = connectDB;
