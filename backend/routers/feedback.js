const express = require("express");
const multer = require("multer");
const path = require("path");
const fs = require("fs");

const {
  getFeedbackStatus,
  createFeedback
} = require("../Controller/feedbackController");

const router = express.Router();

// Feedback image directory
const uploadDirectory = path.join(
  __dirname,
  "..",
  "uploads",
  "feedback"
);

if (!fs.existsSync(uploadDirectory)) {
  fs.mkdirSync(uploadDirectory, {
    recursive: true
  });
}

// Image storage
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDirectory);
  },

  filename: (req, file, cb) => {
    const extension = path.extname(file.originalname).toLowerCase();

    const fileName =
      "feedback-" +
      Date.now() +
      "-" +
      Math.round(Math.random() * 1e9) +
      extension;

    cb(null, fileName);
  }
});

// Allowed image types
const fileFilter = (req, file, cb) => {
  const allowedTypes = [
    "image/jpeg",
    "image/png",
    "image/webp"
  ];

  if (allowedTypes.includes(file.mimetype)) {
    return cb(null, true);
  }

  return cb(
    new Error("Only JPG, PNG and WEBP images are allowed.")
  );
};

// Multer configuration
const upload = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: 5 * 1024 * 1024,
    files: 5
  }
});

// GET /api/feedback
router.get("/", getFeedbackStatus);

// POST /api/feedback
router.post(
  "/",
  upload.array("images", 5),
  createFeedback
);

// Upload error handler
router.use((error, req, res, next) => {
  console.error("Feedback upload error:", error);

  if (error instanceof multer.MulterError) {
    if (error.code === "LIMIT_FILE_SIZE") {
      return res.status(400).json({
        success: false,
        message: "Each image must be 5MB or smaller."
      });
    }

    if (error.code === "LIMIT_FILE_COUNT") {
      return res.status(400).json({
        success: false,
        message: "You can upload a maximum of 5 images."
      });
    }
  }

  return res.status(400).json({
    success: false,
    message: error.message || "Image upload failed."
  });
});

module.exports = router;