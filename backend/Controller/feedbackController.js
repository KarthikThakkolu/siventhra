const Feedback = require("../models/feedback");

// GET: Check feedback API
const getFeedbackStatus = (req, res) => {
  return res.status(200).json({
    success: true,
    message: "Siventhra Feedback API is working."
  });
};

// POST: Save customer feedback
const createFeedback = async (req, res) => {
  try {
    console.log("Feedback POST request received");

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

    // Required field validation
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

    // Phone validation
    if (!/^[0-9+\-\s]{10,15}$/.test(phone.trim())) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid phone number."
      });
    }

    // Email validation
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email.trim())) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid email address."
      });
    }

    // Rating validation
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

    // Image paths
    const imagePaths = (req.files || []).map(
      (file) => `/uploads/feedback/${file.filename}`
    );

    // Create feedback document
    const newFeedback = new Feedback({
      name: name.trim(),
      phone: phone.trim(),
      email: email.trim().toLowerCase(),
      city: city.trim(),
      service: service.trim(),
      date: date || "",
      feedback: feedback.trim(),
      recommend: String(recommend).toLowerCase() === "true",
      rating: numericRating,
      images: imagePaths
    });

    // Save to MongoDB Atlas
    const savedFeedback = await newFeedback.save();

    console.log(
      "Feedback saved successfully:",
      savedFeedback._id
    );

    return res.status(201).json({
      success: true,
      message: "Thank you! Your feedback has been submitted successfully.",
      feedback: {
        id: savedFeedback._id,
        name: savedFeedback.name,
        rating: savedFeedback.rating,
        city: savedFeedback.city
      }
    });

  } catch (error) {
    console.error("Feedback controller error:", error);

    return res.status(500).json({
      success: false,
      message: error.message || "Unable to save feedback."
    });
  }
};

module.exports = {
  getFeedbackStatus,
  createFeedback
};