const fs = require("fs");
const path = require("path");
const WallpaperCatalogue = require("../models/WallpaperCatalogue");

const getCatalogues = async (req, res) => {
  try {
    const catalogues = await WallpaperCatalogue.find({
      active: true
    }).select("-__v");

    const updatedCatalogues = catalogues.map((catalogue) => {
      const item = catalogue.toObject();

      // Compatibility for older catalogues:
      // old rate per sq.ft. is converted to an equivalent roll price.
      if (
        item.pricePerRoll === null ||
        item.pricePerRoll === undefined
      ) {
        item.pricePerRoll = Number(item.ratePerSqFt || 0) * 50;
      }

      return item;
    });

    res.json({
      success: true,
      count: updatedCatalogues.length,
      catalogues: updatedCatalogues
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

const uploadCatalogue = async (req, res) => {
  try {
    const {
      name,
      category,
      description,
      pricePerRoll
    } = req.body;

    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Please upload a PDF catalogue"
      });
    }

    const price = Number(pricePerRoll);

    if (
      !name ||
      !category ||
      pricePerRoll === undefined ||
      pricePerRoll === "" ||
      !Number.isFinite(price) ||
      price < 0
    ) {
      if (fs.existsSync(req.file.path)) {
        fs.unlinkSync(req.file.path);
      }

      return res.status(400).json({
        success: false,
        message: "Name, category and valid price per roll are required"
      });
    }

    const catalogue = await WallpaperCatalogue.create({
      name: name.trim(),
      category: category.trim(),
      description: description || "",
      pdfFile: `/uploads/wallpapers/${req.file.filename}`,
      originalFileName: req.file.originalname,
      pricePerRoll: price
    });

    res.status(201).json({
      success: true,
      message: "Wallpaper catalogue uploaded successfully",
      catalogue
    });
  } catch (error) {
    if (req.file && fs.existsSync(req.file.path)) {
      fs.unlinkSync(req.file.path);
    }

    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

const deleteCatalogue = async (req, res) => {
  try {
    const catalogue = await WallpaperCatalogue.findById(
      req.params.id
    );

    if (!catalogue) {
      return res.status(404).json({
        success: false,
        message: "Catalogue not found"
      });
    }

    const filePath = path.join(
      __dirname,
      "..",
      catalogue.pdfFile.replace(/^\//, "")
    );

    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
    }

    await catalogue.deleteOne();

    res.json({
      success: true,
      message: "Catalogue deleted successfully"
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

module.exports = {
  getCatalogues,
  uploadCatalogue,
  deleteCatalogue
};