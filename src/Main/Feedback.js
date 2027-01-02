import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  FaStar,
  FaQuoteLeft,
  FaThumbsUp,
  FaHome,
  FaMapMarkerAlt,
  FaCalendarAlt,
  FaUpload,
  FaCheckCircle,
  FaAward,
  FaUsers,
  FaClipboardCheck,
  FaArrowRight,
  FaTimes,
  FaRegCommentDots
} from "react-icons/fa";

import "./Feedback.css";

// Render backend URL
const API_URL = (
  process.env.REACT_APP_API_URL ||
  "https://siventhra-izsh.onrender.com"
).replace(/\/+$/, "");

const initialForm = {
  name: "",
  phone: "",
  email: "",
  city: "",
  service: "",
  date: "",
  feedback: "",
  recommend: true
};

const feedbackData = [
  {
    id: 1,
    image: "https://i.pravatar.cc/300?img=12",
    name: "Ramesh Kumar",
    location: "Nellore",
    service: "Premium Curtains",
    rating: 5,
    date: "March 2026",
    review:
      "Outstanding workmanship. The curtains completely transformed our living room. Installation was neat, professional and completed before the promised date."
  },
  {
    id: 2,
    image: "https://i.pravatar.cc/300?img=15",
    name: "Priya Reddy",
    location: "Kavali",
    service: "Wallpaper Design",
    rating: 5,
    date: "April 2026",
    review:
      "Very creative designs with premium finishing. Every visitor appreciates our wallpaper. Highly recommended."
  },
  {
    id: 3,
    image: "https://i.pravatar.cc/300?img=22",
    name: "Srinivas Rao",
    location: "Gudur",
    service: "False Ceiling",
    rating: 5,
    date: "January 2026",
    review:
      "Excellent quality materials and very skilled workers. The ceiling lighting gives a luxurious feel to our home."
  },
  {
    id: 4,
    image: "https://i.pravatar.cc/300?img=33",
    name: "Anitha Devi",
    location: "Nellore",
    service: "Mosquito Mesh",
    rating: 5,
    date: "May 2026",
    review:
      "Installation was clean and quick. The mesh quality is excellent and looks elegant."
  },
  {
    id: 5,
    image: "https://i.pravatar.cc/300?img=45",
    name: "Sai Krishna",
    location: "Atmakur",
    service: "PVC Partition",
    rating: 5,
    date: "February 2026",
    review:
      "Affordable pricing with premium finish. Very happy with the professionalism of the entire team."
  },
  {
    id: 6,
    image: "https://i.pravatar.cc/300?img=55",
    name: "Harika",
    location: "Naidupeta",
    service: "Blinds",
    rating: 5,
    date: "June 2026",
    review:
      "Amazing experience from consultation to installation. Siventhra exceeded our expectations."
  }
];

const Feedback = () => {
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [images, setImages] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [activeReview, setActiveReview] = useState(0);
  const [formData, setFormData] = useState(initialForm);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value
    }));
  };

  // IMAGE UPLOAD
  const handleImageUpload = (e) => {
    const selectedFiles = Array.from(e.target.files || []);
    const remainingSlots = 5 - images.length;

    if (!selectedFiles.length) return;

    if (remainingSlots <= 0) {
      alert("You can upload a maximum of 5 images.");
      e.target.value = "";
      return;
    }

    const validFiles = selectedFiles
      .slice(0, remainingSlots)
      .filter((file) => {
        const allowedTypes = [
          "image/jpeg",
          "image/png",
          "image/webp"
        ];

        if (!allowedTypes.includes(file.type)) {
          alert(`${file.name} is not a valid JPG, PNG or WEBP image.`);
          return false;
        }

        if (file.size > 5 * 1024 * 1024) {
          alert(`${file.name} is larger than 5 MB.`);
          return false;
        }

        return true;
      });

    const newImages = validFiles.map((file) => ({
      file,
      preview: URL.createObjectURL(file)
    }));

    setImages((prev) => [...prev, ...newImages]);

    e.target.value = "";
  };

  // REMOVE IMAGE
  const removeImage = (index) => {
    setImages((prev) => {
      const selectedImage = prev[index];

      if (selectedImage?.preview) {
        URL.revokeObjectURL(selectedImage.preview);
      }

      return prev.filter((_, imageIndex) => imageIndex !== index);
    });
  };

  // SUBMIT FEEDBACK
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (isSubmitting) return;

    // FRONTEND VALIDATION
    if (!formData.name.trim()) {
      alert("Please enter your name.");
      return;
    }

    if (!formData.phone.trim()) {
      alert("Please enter your phone number.");
      return;
    }

    if (!/^[0-9+\-\s]{10,15}$/.test(formData.phone.trim())) {
      alert("Please enter a valid phone number.");
      return;
    }

    if (!formData.email.trim()) {
      alert("Please enter your email address.");
      return;
    }

    if (!formData.city.trim()) {
      alert("Please enter your city.");
      return;
    }

    if (!formData.service) {
      alert("Please select the service you used.");
      return;
    }

    if (!rating || rating < 1 || rating > 5) {
      alert("Please select your overall rating.");
      return;
    }

    if (!formData.feedback.trim()) {
      alert("Please enter your feedback.");
      return;
    }

    setIsSubmitting(true);

    try {
      // CHECK API URL
      if (!API_URL) {
        throw new Error("Backend API URL is missing.");
      }

      // CREATE FORMDATA
      const data = new FormData();

      data.append("name", formData.name.trim());
      data.append("phone", formData.phone.trim());
      data.append("email", formData.email.trim().toLowerCase());
      data.append("city", formData.city.trim());
      data.append("service", formData.service);
      data.append("date", formData.date || "");
      data.append("feedback", formData.feedback.trim());
      data.append("recommend", String(formData.recommend));
      data.append("rating", String(rating));

      // APPEND IMAGES
      images.forEach((image) => {
        data.append("images", image.file);
      });

      console.log("Submitting feedback to:", `${API_URL}/api/feedback`);

      // SEND REQUEST
      const response = await fetch(`${API_URL}/api/feedback`, {
        method: "POST",
        body: data
      });

      // READ SERVER RESPONSE
      const responseText = await response.text();

      let result = {};

      try {
        result = responseText ? JSON.parse(responseText) : {};
      } catch (parseError) {
        console.error("Invalid server response:", responseText);

        throw new Error(
          `Server returned an unexpected response. HTTP status: ${response.status}.`
        );
      }

      console.log("Feedback API response:", response.status, result);

      // HANDLE BACKEND ERRORS
      if (!response.ok || result.success === false) {
        throw new Error(
          result.message ||
          `Feedback submission failed. HTTP status: ${response.status}.`
        );
      }

      // SUCCESS
      alert(
        result.message ||
        "Thank you! Your feedback has been submitted successfully."
      );

      // CLEAR IMAGE PREVIEWS
      images.forEach((image) => {
        if (image.preview) {
          URL.revokeObjectURL(image.preview);
        }
      });

      // RESET FORM
      setFormData(initialForm);
      setRating(0);
      setHover(0);
      setImages([]);

    } catch (error) {
      console.error("Feedback submission error:", error);

      let errorMessage = error.message;

      if (
        error instanceof TypeError ||
        error.message === "Failed to fetch"
      ) {
        errorMessage =
          "Cannot connect to the Siventhra server. Please check the backend URL, Render server status and CORS settings.";
      }

      alert(`Failed to submit feedback: ${errorMessage}`);

    } finally {
      setIsSubmitting(false);
    }
  };

  // REVIEW CAROUSEL
  const currentReview = feedbackData[activeReview];

  const showPreviousReview = () => {
    setActiveReview((prev) =>
      prev === 0 ? feedbackData.length - 1 : prev - 1
    );
  };

  const showNextReview = () => {
    setActiveReview((prev) =>
      prev === feedbackData.length - 1 ? 0 : prev + 1
    );
  };

  return (
    <div className="feedback-page">

      {/* HERO */}
      <section className="feedback-hero-section">
        <div className="feedback-hero-overlay"></div>

        <div className="feedback-hero-content">
          <div className="feedback-hero-eyebrow">
            <span className="feedback-hero-line"></span>
            CUSTOMER EXPERIENCES
            <span className="feedback-hero-line"></span>
          </div>

          <h1 className="feedback-hero-main-title">
            Trusted by Hundreds of
            <span> Happy Families</span>
          </h1>

          <p className="feedback-hero-description">
            Every smile tells a story. Discover how Siventhra Interior
            &amp; Decors transforms homes with creativity, quality
            and thoughtful workmanship.
          </p>

          <a href="#feedback-form" className="feedback-hero-button">
            Share Your Experience
            <FaArrowRight />
          </a>
        </div>

        <div className="feedback-hero-bottom">
          <span>CREATIVE SPACES, HAPPY FACES.</span>
          <span>NELLORE · ANDHRA PRADESH</span>
        </div>
      </section>

      {/* STATS */}
      <section className="feedback-stats-section">
        <div className="feedback-stats-container">

          <div className="feedback-stat-card">
            <div className="feedback-stat-number">500+</div>
            <div className="feedback-stat-title">Happy Customers</div>
          </div>

          <div className="feedback-stat-divider"></div>

          <div className="feedback-stat-card">
            <div className="feedback-stat-number">4.9<span>★</span></div>
            <div className="feedback-stat-title">Average Rating</div>
          </div>

          <div className="feedback-stat-divider"></div>

          <div className="feedback-stat-card">
            <div className="feedback-stat-number">98%</div>
            <div className="feedback-stat-title">Customer Satisfaction</div>
          </div>

          <div className="feedback-stat-divider"></div>

          <div className="feedback-stat-card">
            <div className="feedback-stat-number">40+</div>
            <div className="feedback-stat-title">Interior Services</div>
          </div>

        </div>
      </section>

      {/* FORM SECTION */}
      <section className="feedback-form-section" id="feedback-form">
        <div className="feedback-form-container">

          {/* LEFT CONTENT */}
          <div className="feedback-form-left">

            <div className="feedback-section-eyebrow">
              <span className="feedback-eyebrow-line"></span>
              SHARE YOUR EXPERIENCE
            </div>

            <h2 className="feedback-form-main-title">
              Tell Us About Your
              <span> Dream Space Journey.</span>
            </h2>

            <p className="feedback-form-description">
              Your opinion inspires us to deliver even better interiors.
              Every review helps future customers make confident decisions
              while helping Siventhra improve every project.
            </p>

            <div className="feedback-form-feature-list">

              <div className="feedback-form-feature-card">
                <div className="feedback-form-feature-icon">
                  <FaUsers />
                </div>
                <div className="feedback-form-feature-content">
                  <div className="feedback-form-feature-title">
                    500+ Happy Customers
                  </div>
                  <div className="feedback-form-feature-text">
                    Trusted throughout Nellore.
                  </div>
                </div>
              </div>

              <div className="feedback-form-feature-card">
                <div className="feedback-form-feature-icon">
                  <FaAward />
                </div>
                <div className="feedback-form-feature-content">
                  <div className="feedback-form-feature-title">
                    Premium Quality
                  </div>
                  <div className="feedback-form-feature-text">
                    Professional finishing and quality materials.
                  </div>
                </div>
              </div>

              <div className="feedback-form-feature-card">
                <div className="feedback-form-feature-icon">
                  <FaClipboardCheck />
                </div>
                <div className="feedback-form-feature-content">
                  <div className="feedback-form-feature-title">
                    Honest Feedback
                  </div>
                  <div className="feedback-form-feature-text">
                    Every review matters to us.
                  </div>
                </div>
              </div>

            </div>

            <div className="feedback-form-note">
              <FaRegCommentDots />
              <span>Your words help us create better spaces.</span>
            </div>
          </div>

          {/* FORM */}
          <div className="feedback-form-right">
            <form className="feedback-main-form" onSubmit={handleSubmit}>

              <div className="feedback-form-heading">
                <div className="feedback-form-heading-icon">
                  <FaRegCommentDots />
                </div>
                <div className="feedback-form-heading-content">
                  <h3 className="feedback-form-heading-title">
                    Write a Review
                  </h3>
                  <p className="feedback-form-heading-description">
                    Fields marked with * are required.
                  </p>
                </div>
              </div>

              <div className="feedback-form-row">

                <div className="feedback-form-group">
                  <label className="feedback-form-label">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="feedback-form-input"
                    placeholder="Enter your name"
                    required
                  />
                </div>

                <div className="feedback-form-group">
                  <label className="feedback-form-label">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="feedback-form-input"
                    placeholder="9876543210"
                    required
                  />
                </div>

              </div>

              <div className="feedback-form-row">

                <div className="feedback-form-group">
                  <label className="feedback-form-label">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="feedback-form-input"
                    placeholder="example@email.com"
                    required
                  />
                </div>

                <div className="feedback-form-group">
                  <label className="feedback-form-label">
                    City *
                  </label>
                  <input
                    type="text"
                    name="city"
                    value={formData.city}
                    onChange={handleChange}
                    className="feedback-form-input"
                    placeholder="Your city"
                    required
                  />
                </div>

              </div>

              <div className="feedback-form-row">

                <div className="feedback-form-group">
                  <label className="feedback-form-label">
                    Service Used *
                  </label>
                  <select
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    className="feedback-form-select"
                    required
                  >
                    <option value="">Select Service</option>
                    <option value="Curtains">Curtains</option>
                    <option value="Blinds">Blinds</option>
                    <option value="Wallpapers">Wallpapers</option>
                    <option value="False Ceiling">False Ceiling</option>
                    <option value="Mosquito Mesh">Mosquito Mesh</option>
                    <option value="Wall Panels">Wall Panels</option>
                    <option value="Flooring">Flooring</option>
                    <option value="PVC Partition">PVC Partition</option>
                    <option value="Modular Interiors">Modular Interiors</option>
                    <option value="Home Automation">Home Automation</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div className="feedback-form-group">
                  <label className="feedback-form-label">
                    Project Completion Date
                  </label>
                  <input
                    type="date"
                    name="date"
                    value={formData.date}
                    onChange={handleChange}
                    className="feedback-form-input"
                  />
                </div>

              </div>

              {/* STAR RATING */}
              <div className="feedback-form-rating-container">
                <label className="feedback-form-label">
                  Overall Rating *
                </label>

                <div className="feedback-form-stars">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      type="button"
                      key={star}
                      aria-label={`Rate ${star} out of 5`}
                      className={`feedback-star-button ${
                        star <= (hover || rating)
                          ? "feedback-star-button-active"
                          : ""
                      }`}
                      onClick={() => setRating(star)}
                      onMouseEnter={() => setHover(star)}
                      onMouseLeave={() => setHover(0)}
                    >
                      <FaStar />
                    </button>
                  ))}
                </div>

                <div className="feedback-form-rating-text">
                  {!rating && "Click to rate your experience"}
                  {rating === 1 && "Poor"}
                  {rating === 2 && "Fair"}
                  {rating === 3 && "Good"}
                  {rating === 4 && "Very Good"}
                  {rating === 5 && "Excellent"}
                </div>
              </div>

              {/* FEEDBACK TEXT */}
              <div className="feedback-form-group feedback-form-message-group">
                <label className="feedback-form-label">
                  Your Feedback *
                </label>
                <textarea
                  rows="5"
                  name="feedback"
                  value={formData.feedback}
                  onChange={handleChange}
                  className="feedback-form-textarea"
                  placeholder="Tell us about your experience with Siventhra..."
                  required
                />
              </div>

              {/* IMAGE UPLOAD */}
              <div className="feedback-upload-section">
                <label className="feedback-form-label">
                  Add Project Images
                </label>

                <label className="feedback-upload-box">
                  <FaUpload className="feedback-upload-icon" />
                  <span className="feedback-upload-title">
                    Click to upload project photos
                  </span>
                  <span className="feedback-upload-subtitle">
                    JPG, PNG or WEBP · Maximum 5 images · 5 MB each
                  </span>
                  <input
                    type="file"
                    multiple
                    accept="image/jpeg,image/png,image/webp"
                    className="feedback-upload-input"
                    onChange={handleImageUpload}
                  />
                </label>

                {images.length > 0 && (
                  <div className="feedback-preview-container">
                    {images.map((image, index) => (
                      <div
                        className="feedback-preview-card"
                        key={`${image.file.name}-${index}`}
                      >
                        <img
                          src={image.preview}
                          alt="Project preview"
                          className="feedback-preview-image"
                        />
                        <button
                          type="button"
                          className="feedback-preview-remove"
                          onClick={() => removeImage(index)}
                          aria-label="Remove image"
                        >
                          <FaTimes />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* RECOMMEND */}
              <label className="feedback-checkbox">
                <input
                  type="checkbox"
                  className="feedback-checkbox-input"
                  checked={formData.recommend}
                  name="recommend"
                  onChange={handleChange}
                />
                <span className="feedback-checkbox-text">
                  I recommend Siventhra Interior &amp; Decors.
                </span>
              </label>

              {/* SUBMIT */}
              <button
                className="feedback-submit-button"
                type="submit"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <span className="feedback-submit-loading">
                    Submitting...
                  </span>
                ) : (
                  <>
                    <FaCheckCircle />
                    Submit Feedback
                    <FaArrowRight className="feedback-submit-arrow" />
                  </>
                )}
              </button>

              <p className="feedback-form-privacy">
                Thank you for taking the time to share your experience.
              </p>

            </form>
          </div>

        </div>
      </section>

      {/* CUSTOMER STORIES */}
      <section className="feedback-stories-section">

        <div className="feedback-heading-section">
          <div className="feedback-section-eyebrow feedback-section-eyebrow-center">
            <span className="feedback-eyebrow-line"></span>
            REAL CUSTOMER STORIES
            <span className="feedback-eyebrow-line"></span>
          </div>

          <h2 className="feedback-heading-main-title">
            Hear Directly From Our
            <span> Clients</span>
          </h2>

          <p className="feedback-heading-description">
            A glimpse into the experiences of customers who trusted
            Siventhra with their spaces.
          </p>
        </div>

        {/* REVIEW CAROUSEL */}
        <div className="feedback-carousel-container">

          <button
            type="button"
            className="feedback-carousel-arrow feedback-carousel-previous"
            onClick={showPreviousReview}
            aria-label="Previous review"
          >
            <FaArrowRight />
          </button>

          <div className="feedback-review-card feedback-review-featured-card">

            <div className="feedback-review-top">
              <FaQuoteLeft className="feedback-review-quote-icon" />

              <div className="feedback-review-verified">
                <FaCheckCircle />
                <span>Customer Story</span>
              </div>
            </div>

            <div className="feedback-review-profile">
              <img
                src={currentReview.image}
                alt={currentReview.name}
                className="feedback-review-image"
              />

              <div className="feedback-review-profile-content">
                <h3 className="feedback-review-name">
                  {currentReview.name}
                </h3>

                <div className="feedback-review-location">
                  <FaMapMarkerAlt />
                  <span>{currentReview.location}</span>
                </div>
              </div>
            </div>

            <div className="feedback-review-stars">
              {Array.from({ length: currentReview.rating }).map((_, index) => (
                <FaStar key={index} />
              ))}
            </div>

            <p className="feedback-review-text">
              “{currentReview.review}”
            </p>

            <div className="feedback-review-service">
              <FaHome />
              <span>{currentReview.service}</span>
            </div>

            <div className="feedback-review-footer">
              <div className="feedback-review-date">
                <FaCalendarAlt />
                <span>{currentReview.date}</span>
              </div>

              <div className="feedback-review-like">
                <FaThumbsUp />
                <span>Recommended</span>
              </div>
            </div>

          </div>

          <button
            type="button"
            className="feedback-carousel-arrow feedback-carousel-next"
            onClick={showNextReview}
            aria-label="Next review"
          >
            <FaArrowRight />
          </button>

        </div>

        <div className="feedback-carousel-dots">
          {feedbackData.map((review, index) => (
            <button
              type="button"
              key={review.id}
              aria-label={`Show review ${index + 1}`}
              className={`feedback-carousel-dot ${
                activeReview === index ? "feedback-carousel-dot-active" : ""
              }`}
              onClick={() => setActiveReview(index)}
            />
          ))}
        </div>

      </section>

      {/* WHY CUSTOMERS LOVE US */}
      <section className="feedback-bottom-section">

        <div className="feedback-heading-section">
          <div className="feedback-section-eyebrow feedback-section-eyebrow-center">
            <span className="feedback-eyebrow-line"></span>
            THE SIVENTHRA DIFFERENCE
            <span className="feedback-eyebrow-line"></span>
          </div>

          <h2 className="feedback-bottom-title">
            Why Customers Love Siventhra
          </h2>
        </div>

        <div className="feedback-bottom-grid">

          <div className="feedback-bottom-card">
            <div className="feedback-bottom-number">01</div>
            <div className="feedback-bottom-card-icon">
              <FaAward />
            </div>
            <h3 className="feedback-bottom-card-title">
              Premium Quality
            </h3>
            <p className="feedback-bottom-card-description">
              We use quality materials with excellent finishing
              for every project.
            </p>
          </div>

          <div className="feedback-bottom-card">
            <div className="feedback-bottom-number">02</div>
            <div className="feedback-bottom-card-icon">
              <FaCheckCircle />
            </div>
            <h3 className="feedback-bottom-card-title">
              On-Time Delivery
            </h3>
            <p className="feedback-bottom-card-description">
              Every project is planned carefully and completed
              with attention to timelines.
            </p>
          </div>

          <div className="feedback-bottom-card">
            <div className="feedback-bottom-number">03</div>
            <div className="feedback-bottom-card-icon">
              <FaUsers />
            </div>
            <h3 className="feedback-bottom-card-title">
              Professional Team
            </h3>
            <p className="feedback-bottom-card-description">
              Experienced professionals committed to customer
              satisfaction and workmanship.
            </p>
          </div>

        </div>
      </section>

      {/* CTA */}
      <section className="feedback-cta-section">
        <div className="feedback-cta-content">
          <div className="feedback-cta-eyebrow">
            LET'S CREATE SOMETHING BEAUTIFUL
          </div>

          <h2 className="feedback-cta-title">
            Ready To Transform Your Home?
          </h2>

          <p className="feedback-cta-description">
            Discover thoughtful interior solutions with Siventhra
            Interior &amp; Decors.
          </p>

          <Link to="/contact" className="feedback-cta-button">
            Book Free Consultation
            <FaArrowRight />
          </Link>
        </div>
      </section>

    </div>
  );
};

export default Feedback;