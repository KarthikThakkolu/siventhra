
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./BlindsPage.css";

const products = [
  {
    name: "Wooden Blinds",
    description: "Bring natural warmth, elegance and timeless beauty to your windows.",
    image:
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=900&q=85",
    tag: "Natural Elegance",
  },
  {
    name: "Zebra Blinds",
    description: "Control light and privacy with stylish alternating fabric layers.",
    image:
      "https://images.unsplash.com/photo-1616486029423-aaa4789e8c9a?auto=format&fit=crop&w=900&q=85",
    tag: "Modern Living",
  },
  {
    name: "Roller Blinds",
    description: "Simple, practical and elegant window solutions for every room.",
    image:
      "https://images.unsplash.com/photo-1615874694520-474822394e73?auto=format&fit=crop&w=900&q=85",
    tag: "Minimal Style",
  },
  {
    name: "Roman Blinds",
    description: "Soft fabric folds that add a luxurious touch to your interiors.",
    image:
      "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=900&q=85",
    tag: "Soft Luxury",
  },
  {
    name: "Venetian Blinds",
    description: "Adjustable slats for precise light control and everyday comfort.",
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=85",
    tag: "Smart Control",
  },
  {
    name: "Honeycomb Blinds",
    description: "A beautiful insulating solution for comfortable indoor spaces.",
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=85",
    tag: "Everyday Comfort",
  },
];

const showcases = [
  {
    name: "Living Room",
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=85",
  },
  {
    name: "Bedroom",
    image:
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1000&q=85",
  },
  {
    name: "Office Space",
    image:
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1000&q=85",
  },
];

const reviews = [
  {
    name: "Priya Sharma",
    role: "Homeowner",
    initial: "P",
    review:
      "Beautiful blinds and excellent finishing. The team helped us select the perfect design for our living room.",
  },
  {
    name: "Arjun Reddy",
    role: "Business Owner",
    initial: "A",
    review:
      "Great collection, professional installation and excellent guidance. The entire experience was smooth.",
  },
  {
    name: "Sneha Kumar",
    role: "Homeowner",
    initial: "S",
    review:
      "The quality and appearance exceeded our expectations. Our windows look completely transformed.",
  },
];

function BlindsPage() {
  const navigate = useNavigate();

  const [reviewIndex, setReviewIndex] = useState(0);

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    product: "",
  });

  const [formMessage, setFormMessage] = useState("");

  // PRODUCT PAGE NAVIGATION
const handleProductClick = (product) => {
  if (product.name === "Roman Blinds") {
    navigate("/Pages/RomanBlinds");
  } else if (product.name === "Roller Blinds") {
    navigate("/Subpages/RollerBlinds");
  } else if (product.name === "Zebra Blinds") {
    navigate("/Subpages/ZebraBlinds");
  } else if (product.name === "Wooden Blinds") {
    navigate("/Subpages/WoodenBlinds");
  } else  if (product.name === "Venetian Blinds") {
    navigate("/Subpages/VenetianBlinds");
  } else  if (product.name === "Honeycomb Blinds") {
    navigate("/Subpages/HoneycombBlinds");
  }
};


  const updateField = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleEnquiry = (e) => {
    e.preventDefault();

    if (
      !formData.name.trim() ||
      !formData.phone.trim() ||
      !formData.product
    ) {
      setFormMessage("Please complete all fields.");
      return;
    }

    if (!/^[0-9]{10}$/.test(formData.phone)) {
      setFormMessage("Please enter a valid 10-digit phone number.");
      return;
    }

    const message = `Hello Siventhra!

I would like to enquire about blinds.

Name: ${formData.name}
Phone: ${formData.phone}
Product: ${formData.product}

Please contact me regarding designs and pricing.`;

    const whatsappURL = `https://wa.me/6383431936?text=${encodeURIComponent(
      message
    )}`;

    window.open(whatsappURL, "_blank", "noopener,noreferrer");

    setFormMessage("Your WhatsApp enquiry is ready.");

    setFormData({
      name: "",
      phone: "",
      product: "",
    });
  };

  const scrollToContact = () => {
    document.getElementById("blinds-contact")?.scrollIntoView({
      behavior: "smooth",
    });
  };

  const scrollToProducts = () => {
    document.getElementById("blinds-products")?.scrollIntoView({
      behavior: "smooth",
    });
  };

  const previousReview = () => {
    setReviewIndex((prev) =>
      prev === 0 ? reviews.length - 1 : prev - 1
    );
  };

  const nextReview = () => {
    setReviewIndex((prev) =>
      prev === reviews.length - 1 ? 0 : prev + 1
    );
  };

  return (
    <div className="blinds-page">

      {/* HERO SECTION */}

      <div className="blinds-hero">
        <div className="blinds-hero-overlay"></div>

        <div className="blinds-hero-content">
          <div className="blinds-eyebrow">
            ELEGANCE FOR EVERY WINDOW
          </div>

          <div className="blinds-hero-title">
            Transform Your Windows
            <br />
            with Beautiful Blinds.
          </div>

          <div className="blinds-hero-description">
            Discover thoughtfully designed blinds that bring
            beauty, privacy and perfect light control to your space.
          </div>

          <div className="blinds-hero-actions">
            <div
              className="blinds-primary-btn"
              onClick={scrollToProducts}
              role="button"
              tabIndex={0}
              onKeyDown={(e) =>
                e.key === "Enter" && scrollToProducts()
              }
            >
              Explore Collections <span>↗</span>
            </div>

            <div
              className="blinds-secondary-btn"
              onClick={scrollToContact}
              role="button"
              tabIndex={0}
              onKeyDown={(e) =>
                e.key === "Enter" && scrollToContact()
              }
            >
              Book a Free Consultation
            </div>
          </div>
        </div>

        <div className="blinds-hero-bottom">
          <div className="blinds-hero-bottom-item">
            <span>01</span> Premium Designs
          </div>

          <div className="blinds-hero-bottom-item">
            <span>02</span> Custom Measurements
          </div>

          <div className="blinds-hero-bottom-item">
            <span>03</span> Expert Installation
          </div>
        </div>
      </div>

      {/* PRODUCT COLLECTIONS */}

      <section
        className="blinds-section blinds-products"
        id="blinds-products"
      >
        <div className="blinds-section-heading">
          <div className="blinds-label">
            OUR BLINDS COLLECTION
          </div>

          <div className="blinds-section-title">
            Explore Our Collections
          </div>

          <div className="blinds-section-subtitle">
            Discover the perfect window treatment for every room,
            style and lifestyle.
          </div>
        </div>

        <div className="blinds-product-grid">
          {products.map((product, index) => (
            <div
              className="blinds-product-card"
              key={product.name}
            >
              <div
                className="blinds-product-image"
                style={{
                  backgroundImage: `url("${product.image}")`,
                }}
              >
                <div className="blinds-product-tag">
                  {product.tag}
                </div>

                <div className="blinds-product-number">
                  0{index + 1}
                </div>
              </div>

              <div className="blinds-product-info">
                <div className="blinds-product-name">
                  {product.name}
                </div>

                <div className="blinds-product-description">
                  {product.description}
                </div>

                <div
                  className="blinds-product-link"
                  onClick={() => handleProductClick(product)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      handleProductClick(product);
                    }
                  }}
                >
                  Explore Collection <span>→</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* HOW IT WORKS */}

      <section className="blinds-process">
        <div className="blinds-process-heading">
          <div className="blinds-label">HOW IT WORKS</div>

          <div className="blinds-process-title">
            Beautiful Windows,
            <br />
            Made Simple
          </div>

          <div className="blinds-process-description">
            From selecting your favourite design to final installation,
            we make the entire process effortless.
          </div>
        </div>

        <div className="blinds-process-steps">
          <div className="blinds-process-step">
            <div className="blinds-process-icon">▧</div>
            <div className="blinds-step-name">
              Choose Your Design
            </div>
            <div className="blinds-step-description">
              Explore our collections and select your perfect style.
            </div>
          </div>

          <div className="blinds-process-arrow">→</div>

          <div className="blinds-process-step">
            <div className="blinds-process-icon">⌗</div>
            <div className="blinds-step-name">
              Get Your Measurements
            </div>
            <div className="blinds-step-description">
              Our team takes accurate measurements for a perfect fit.
            </div>
          </div>

          <div className="blinds-process-arrow">→</div>

          <div className="blinds-process-step">
            <div className="blinds-process-icon">♙</div>
            <div className="blinds-step-name">
              Professional Installation
            </div>
            <div className="blinds-step-description">
              Sit back while our experts transform your windows.
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES STRIP */}

      <section className="blinds-features">
        <div className="blinds-feature">
          <div className="blinds-feature-icon">◇</div>
          <div className="blinds-feature-title">
            Quality Materials
          </div>
          <div className="blinds-feature-text">
            Durable, long-lasting and beautiful.
          </div>
        </div>

        <div className="blinds-feature">
          <div className="blinds-feature-icon">▤</div>
          <div className="blinds-feature-title">
            Custom Sizes
          </div>
          <div className="blinds-feature-text">
            Perfect fit for every space and style.
          </div>
        </div>

        <div className="blinds-feature">
          <div className="blinds-feature-icon">♙</div>
          <div className="blinds-feature-title">
            Expert Guidance
          </div>
          <div className="blinds-feature-text">
            Thoughtful advice for your unique needs.
          </div>
        </div>

        <div className="blinds-feature">
          <div className="blinds-feature-icon">⚙</div>
          <div className="blinds-feature-title">
            Expert Installation
          </div>
          <div className="blinds-feature-text">
            Flawless finish, every time.
          </div>
        </div>
      </section>

      {/* SHOWCASE */}

      <section className="blinds-section blinds-showcase">
        <div className="blinds-section-heading">
          <div className="blinds-label">OUR SHOWCASE</div>

          <div className="blinds-section-title">
            Spaces We've Transformed
          </div>

          <div className="blinds-section-subtitle">
            A little inspiration for your next beautiful space.
          </div>
        </div>

        <div className="blinds-showcase-grid">
          {showcases.map((item) => (
            <div
              className="blinds-showcase-card"
              key={item.name}
            >
              <div
                className="blinds-showcase-image"
                style={{
                  backgroundImage: `url("${item.image}")`,
                }}
              ></div>

              <div className="blinds-showcase-overlay"></div>

              <div className="blinds-showcase-caption">
                {item.name}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* REVIEWS */}

      <section className="blinds-section blinds-reviews">
        <div className="blinds-section-heading">
          <div className="blinds-label">
            WHAT OUR CLIENTS SAY
          </div>

          <div className="blinds-section-title">
            Customer Experiences
          </div>
        </div>

        <div className="blinds-review-carousel">
          <div className="blinds-review-grid">
            {[0, 1].map((offset) => {
              const review =
                reviews[(reviewIndex + offset) % reviews.length];

              return (
                <div
                  className="blinds-review-card"
                  key={review.name}
                >
                  <div className="blinds-review-header">
                    <div className="blinds-review-avatar">
                      {review.initial}
                    </div>

                    <div className="blinds-review-person">
                      <div className="blinds-review-name">
                        {review.name}
                      </div>

                      <div className="blinds-review-role">
                        {review.role}
                      </div>
                    </div>

                    <div className="blinds-review-stars">
                      ★★★★★
                    </div>
                  </div>

                  <div className="blinds-review-text">
                    "{review.review}"
                  </div>
                </div>
              );
            })}
          </div>

          <div className="blinds-review-controls">
            <div
              className="blinds-review-arrow"
              onClick={previousReview}
              role="button"
              tabIndex={0}
              onKeyDown={(e) =>
                e.key === "Enter" && previousReview()
              }
            >
              ←
            </div>

            <div className="blinds-review-indicators">
              {reviews.map((review, index) => (
                <div
                  key={review.name}
                  className={`blinds-review-dot ${
                    reviewIndex === index ? "active" : ""
                  }`}
                  onClick={() => setReviewIndex(index)}
                  role="button"
                  tabIndex={0}
                  aria-label={`Show review ${index + 1}`}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setReviewIndex(index);
                    }
                  }}
                ></div>
              ))}
            </div>

            <div
              className="blinds-review-arrow"
              onClick={nextReview}
              role="button"
              tabIndex={0}
              onKeyDown={(e) =>
                e.key === "Enter" && nextReview()
              }
            >
              →
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}

      <section
        className="blinds-contact"
        id="blinds-contact"
      >
        <div className="blinds-contact-left">
          <div className="blinds-contact-decoration">❧</div>

          <div className="blinds-label blinds-contact-label">
            LET'S CREATE SOMETHING BEAUTIFUL
          </div>

          <div className="blinds-contact-title">
            Let's Make Your Space
            <br />
            Feel Like Home
          </div>

          <div className="blinds-contact-description">
            Book a free design consultation and discover the
            perfect blinds for your home.
          </div>

          <div className="blinds-contact-note">
            Creative Spaces, Happy Faces.
          </div>
        </div>

        <div className="blinds-contact-right">
          <div className="blinds-form-heading">
            Request a Free Consultation
          </div>

          <div className="blinds-form-description">
            Share your details. Our team will get in touch with you.
          </div>

          <form
            className="blinds-form"
            onSubmit={handleEnquiry}
          >
            <div className="blinds-form-row">
              <div className="blinds-form-field">
                <label className="blinds-form-label">
                  Name
                </label>

                <input
                  className="blinds-form-input"
                  type="text"
                  name="name"
                  placeholder="Your name"
                  value={formData.name}
                  onChange={updateField}
                  required
                />
              </div>

              <div className="blinds-form-field">
                <label className="blinds-form-label">
                  Phone Number
                </label>

                <input
                  className="blinds-form-input"
                  type="tel"
                  name="phone"
                  placeholder="10-digit phone number"
                  value={formData.phone}
                  onChange={updateField}
                  maxLength="10"
                  required
                />
              </div>
            </div>

            <div className="blinds-form-field">
              <label className="blinds-form-label">
                Product of Interest
              </label>

              <select
                className="blinds-form-input blinds-form-select"
                name="product"
                value={formData.product}
                onChange={updateField}
                required
              >
                <option value="">Select product</option>

                {products.map((product) => (
                  <option
                    key={product.name}
                    value={product.name}
                  >
                    {product.name}
                  </option>
                ))}

                <option value="Other Blinds">
                  Other Blinds
                </option>
              </select>
            </div>

            {formMessage && (
              <div className="blinds-form-message">
                {formMessage}
              </div>
            )}

            <button
              className="blinds-submit-btn"
              type="submit"
            >
              Request a Call Back <span>→</span>
            </button>
          </form>
        </div>
      </section>

    </div>
  );
}

export default BlindsPage;
