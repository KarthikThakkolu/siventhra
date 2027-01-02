
const express = require("express");
const multer = require("multer");
const path = require("path");
const fs = require("fs");

const Feedback = require("../models/feedback");

const router = express.Router();

const uploadDirectory = path.join(
  __dirname,
  "..",
  "uploads",
  "feedback"
);

if (!fs.existsSync(uploadDirectory)) {
  fs.mkdirSync(uploadDirectory, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDirectory);
  },

  filename: (req, file, cb) => {
    const extension = path.extname(file.originalname);

    const fileName =
      "feedback-" +
      Date.now() +
      "-" +
      Math.round(Math.random() * 1e9) +
      extension;

    cb(null, fileName);
  }
});

const fileFilter = (req, file, cb) => {
  const allowedTypes = [
    "image/jpeg",
    "image/png",
    "image/webp"
  ];

  if (allowedTypes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error("Only JPG, PNG and WEBP images are allowed."));
  }
};

const upload = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: 5 * 1024 * 1024,
    files: 5
  }
});

// GET: Check feedback API
router.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Siventhra Feedback API is working."
  });
});

// POST: Submit feedback
router.post("/", upload.array("images", 5), async (req, res) => {
  try {
    console.log("Feedback request received:", req.body);

    const {
      name,
      phone,
      email,
      city,
      service,
      date,
      feedback,
      recommend,
      rating
    } = req.body;

    if (
      !name?.trim() ||
      !phone?.trim() ||
      !email?.trim() ||
      !city?.trim() ||
      !service?.trim() ||
      !feedback?.trim()
    ) {
      return res.status(400).json({
        success: false,
        message: "Please fill in all required fields."
      });
    }

    if (!/^[0-9+\-\s]{10,15}$/.test(phone.trim())) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid phone number."
      });
    }

    const numericRating = Number(rating);

    if (
      !Number.isInteger(numericRating) ||
      numericRating < 1 ||
      numericRating > 5
    ) {
      return res.status(400).json({
        success: false,
        message: "Rating must be between 1 and 5."
      });
    }

    const imagePaths = (req.files || []).map(
      (file) => `/uploads/feedback/${file.filename}`
    );

    const newFeedback = new Feedback({
      name: name.trim(),
      phone: phone.trim(),
      email: email.trim().toLowerCase(),
      city: city.trim(),
      service: service.trim(),
      date: date || "",
      feedback: feedback.trim(),

      recommend:
        String(recommend).toLowerCase() === "true",

      rating: numericRating,
      images: imagePaths
    });

    const savedFeedback = await newFeedback.save();

    console.log("Feedback saved successfully:", savedFeedback._id);

    return res.status(201).json({
      success: true,
      message: "Thank you! Your feedback has been submitted successfully.",
      feedback: {
        id: savedFeedback._id,
        name: savedFeedback.name,
        rating: savedFeedback.rating
      }
    });

  } catch (error) {
    console.error("Feedback submission error:", error);

    return res.status(500).json({
      success: false,
      message: error.message || "Unable to submit feedback."
    });
  }
});

// Upload error handler
router.use((error, req, res, next) => {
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

  if (error) {
    return res.status(400).json({
      success: false,
      message: error.message
    });
  }

  next();
});

module.exports = router;
