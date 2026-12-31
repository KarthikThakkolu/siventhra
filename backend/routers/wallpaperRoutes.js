const express = require("express");
const router = express.Router();

const {
  getCatalogues,
  uploadCatalogue,
  deleteCatalogue
} = require("../Controller/wallpaperController");

const adminAuth = require("../middleware/adminAuth");
const upload = require("../middleware/uploadMiddleware");

router.get("/", getCatalogues);

router.post(
  "/upload",
  adminAuth,
  upload.single("pdf"),
  uploadCatalogue
);

router.delete(
  "/:id",
  adminAuth,
  deleteCatalogue
);

module.exports = router;