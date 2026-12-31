const mongoose = require("mongoose");

const quotationItemSchema = new mongoose.Schema(
  {
    catalogueId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "WallpaperCatalogue",
      required: true
    },
    catalogueName: String,
    category: String,
    pageNumber: {
      type: Number,
      required: true,
      min: 1
    },
    width: {
      type: Number,
      required: true,
      min: 0.01
    },
    height: {
      type: Number,
      required: true,
      min: 0.01
    },
    area: Number,
    rollsRequired: Number,
    pricePerRoll: Number,
    amount: Number,

    // Retained for old quotation records
    ratePerSqFt: Number
  },
  { _id: false }
);

const wallpaperQuotationSchema = new mongoose.Schema(
  {
    customerName: {
      type: String,
      required: true,
      trim: true
    },
    phone: {
      type: String,
      required: true
    },
    items: {
      type: [quotationItemSchema],
      required: true
    },
    totalArea: Number,
    totalRolls: Number,
    grandTotal: Number,
    status: {
      type: String,
      enum: ["Pending", "Contacted", "Completed"],
      default: "Pending"
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model(
  "WallpaperQuotation",
  wallpaperQuotationSchema
);