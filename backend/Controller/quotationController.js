const WallpaperCatalogue = require("../models/WallpaperCatalogue");
const WallpaperQuotation = require("../models/WallpaperQuotation");

const ROLL_COVERAGE = 50;

const createQuotation = async (req, res) => {
  try {
    const { customerName, phone, items } = req.body;

    if (
      !customerName ||
      !customerName.trim() ||
      !/^[0-9]{10}$/.test(phone || "") ||
      !Array.isArray(items) ||
      items.length === 0
    ) {
      return res.status(400).json({
        success: false,
        message: "Valid customer details and selected designs are required"
      });
    }

    if (items.length > 100) {
      return res.status(400).json({
        success: false,
        message: "Too many designs selected"
      });
    }

    const calculatedItems = [];

    let totalArea = 0;
    let totalRolls = 0;
    let grandTotal = 0;

    for (const item of items) {
      const width = Number(item.width);
      const height = Number(item.height);
      const pageNumber = Number(item.pageNumber);

      if (
        !item.catalogueId ||
        !Number.isInteger(pageNumber) ||
        pageNumber < 1 ||
        !Number.isFinite(width) ||
        !Number.isFinite(height) ||
        width <= 0 ||
        height <= 0 ||
        width > 1000 ||
        height > 1000
      ) {
        return res.status(400).json({
          success: false,
          message: "Invalid design measurements"
        });
      }

      const catalogue = await WallpaperCatalogue.findOne({
        _id: item.catalogueId,
        active: true
      });

      if (!catalogue) {
        return res.status(404).json({
          success: false,
          message: "Selected catalogue not found"
        });
      }

      // Use the new roll price.
      // Legacy catalogues use their old rate converted to a 50 sq.ft. roll.
      const pricePerRoll =
        catalogue.pricePerRoll !== null &&
        catalogue.pricePerRoll !== undefined
          ? Number(catalogue.pricePerRoll)
          : Number(catalogue.ratePerSqFt || 0) * ROLL_COVERAGE;

      if (!Number.isFinite(pricePerRoll) || pricePerRoll < 0) {
        return res.status(400).json({
          success: false,
          message: "Invalid catalogue price"
        });
      }

      const area = width * height;
      const rollsRequired = Math.ceil(area / ROLL_COVERAGE);
      const amount = rollsRequired * pricePerRoll;

      totalArea += area;
      totalRolls += rollsRequired;
      grandTotal += amount;

      calculatedItems.push({
        catalogueId: catalogue._id,
        catalogueName: catalogue.name,
        category: catalogue.category,
        pageNumber,
        width,
        height,
        area,
        rollsRequired,
        pricePerRoll,
        amount
      });
    }

    const quotation = await WallpaperQuotation.create({
      customerName: customerName.trim(),
      phone,
      items: calculatedItems,
      totalArea,
      totalRolls,
      grandTotal
    });

    res.status(201).json({
      success: true,
      message: "Wallpaper quotation created successfully",
      quotation
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

const getQuotations = async (req, res) => {
  try {
    const quotations = await WallpaperQuotation.find()
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      quotations
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

module.exports = {
  createQuotation,
  getQuotations
};