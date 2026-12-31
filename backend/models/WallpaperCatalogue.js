const mongoose = require("mongoose");

const wallpaperCatalogueSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },
    category: {
      type: String,
      required: true,
      trim: true,
      default: "Other"
    },
    description: {
      type: String,
      default: ""
    },
    pdfFile: {
      type: String,
      required: true
    },
    originalFileName: {
      type: String,
      required: true
    },

    // New pricing field
    pricePerRoll: {
      type: Number,
      min: 0,
      default: null
    },

    // Kept for compatibility with old catalogue records
    ratePerSqFt: {
      type: Number,
      min: 0,
      default: null
    },

    active: {
      type: Boolean,
      default: true
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model(
  "WallpaperCatalogue",
  wallpaperCatalogueSchema
);