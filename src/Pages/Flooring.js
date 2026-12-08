
import React, { useState } from "react";
import "./Flooring.css";

const flooringCollections = [
  {
    name: "SPC Flooring",
    category: "SPC",
    number: "01",
    tag: "POPULAR CHOICE",
    description: "Modern stone-plastic composite flooring with elegant natural finishes.",
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Vinyl Plank Flooring",
    category: "Vinyl",
    number: "02",
    tag: "MODERN LIVING",
    description: "Beautiful wood-inspired flooring for comfortable everyday spaces.",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Wood Finish Flooring",
    category: "Wood Finish",
    number: "03",
    tag: "TIMELESS STYLE",
    description: "Bring the warmth and natural character of wood into your interiors.",
    image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Stone Finish Flooring",
    category: "Stone Finish",
    number: "04",
    tag: "CONTEMPORARY",
    description: "Sophisticated stone-inspired designs for elegant interiors.",
    image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Herringbone Flooring",
    category: "Design Flooring",
    number: "05",
    tag: "DESIGN COLLECTION",
    description: "Distinctive patterns that bring character and visual movement to floors.",
    image: "https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Commercial Flooring",
    category: "Commercial",
    number: "06",
    tag: "PROFESSIONAL SPACES",
    description: "Practical flooring options for offices, showrooms and workspaces.",
    image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=900&q=85",
  },
];

const flooringRooms = [
  {
    name: "Living Room",
    description: "Create a welcoming foundation for everyday living.",
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=85",
  },
  {
    name: "Bedroom",
    description: "Bring warmth and comfort into your personal space.",
    image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1000&q=85",
  },
  {
    name: "Office",
    description: "Give your workspace a polished and professional finish.",
    image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1000&q=85",
  },
];

const flooringGallery = [
  {
    name: "Natural Oak",
    category: "Wood Inspired",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=850&q=85",
  },
  {
    name: "Warm Minimalism",
    category: "Contemporary",
    image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=850&q=85",
  },
  {
    name: "Elegant Stone",
    category: "Stone Inspired",
    image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=850&q=85",
  },
];

const flooringReviews = [
  {
    name: "Priya Sharma",
    role: "Homeowner",
    initial: "P",
    text: "The flooring selection was beautiful. The team helped us choose a finish that matched our interiors perfectly. The overall experience was wonderful.",
  },
  {
    name: "Arjun Reddy",
    role: "Business Owner",
    initial: "A",
    text: "Excellent guidance and professional installation. We loved the finish and the attention given to every detail of our flooring project.",
  },
  {
    name: "Sneha Rao",
    role: "Homeowner",
    initial: "S",
    text: "The collection and design suggestions made our home look elegant. The team explained the options clearly and helped us make a good choice.",
  },
];

const flooringBenefits = [
  {
    icon: "◇",
    title: "Quality Materials",
    description: "Carefully selected flooring options for beautiful interiors.",
  },
  {
    icon: "⌂",
    title: "Custom Solutions",
    description: "Flooring choices for different spaces and design preferences.",
  },
  {
    icon: "✧",
    title: "Expert Guidance",
    description: "Thoughtful assistance in selecting the right finish.",
  },
  {
    icon: "◉",
    title: "Professional Fitting",
    description: "Installation support with attention to every detail.",
  },
];

function Flooring() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [activeRoom, setActiveRoom] = useState("Living Room");
  const [activeReview, setActiveReview] = useState(0);

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    location: "",
    product: "",
    message: "",
  });

  const categories = [
    "All",
    "SPC",
    "Vinyl",
    "Wood Finish",
    "Stone Finish",
    "Design Flooring",
    "Commercial",
  ];

  const filteredCollections =
    activeCategory === "All"
      ? flooringCollections
      : flooringCollections.filter(
          (item) => item.category === activeCategory
        );

  const updateForm = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const submitEnquiry = (event) => {
    event.preventDefault();

    const message = `
Hello Siventhra Interior & Decors,

I would like to enquire about flooring.

Name: ${formData.name}
Phone: ${formData.phone}
Location: ${formData.location}
Product: ${formData.product}
Message: ${formData.message}

Please contact me regarding flooring options and pricing.
    `;

    const whatsappURL = `https://wa.me/916383431936?text=${encodeURIComponent(
      message
    )}`;

    window.open(whatsappURL, "_blank", "noopener,noreferrer");
  };

  const nextReview = () => {
    setActiveReview((previous) => (previous + 1) % flooringReviews.length);
  };

  const previousReview = () => {
    setActiveReview(
      (previous) =>
        (previous - 1 + flooringReviews.length) % flooringReviews.length
    );
  };

  const scrollToCollections = () => {
    document.getElementById("flooring-collections")?.scrollIntoView({
      behavior: "smooth",
    });
  };

  const scrollToEnquiry = () => {
    document.getElementById("flooring-enquiry")?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <div className="flooring-page">

      {/* HERO SECTION */}

      <section className="flooring-hero">
        <div className="flooring-hero-overlay"></div>

        <div className="flooring-hero-content">
          <div className="flooring-eyebrow">
            SIVENTHRA FLOORING COLLECTION
          </div>

          <h1 className="flooring-hero-title">
            Beautiful Floors.
            <br />
            Timeless Spaces.
            <br />
            Designed for Living.
          </h1>

          <div className="flooring-hero-description">
            Discover premium SPC and vinyl flooring solutions
            that bring warmth, elegance and character to every space.
          </div>

          <div className="flooring-hero-actions">
            <button
              className="flooring-primary-button"
              onClick={scrollToCollections}
            >
              Explore Flooring <span className="flooring-button-arrow">→</span>
            </button>

            <button
              className="flooring-secondary-button"
              onClick={scrollToEnquiry}
            >
              Book a Free Consultation
            </button>
          </div>

          <div className="flooring-hero-caption">
            CREATIVE SPACES, HAPPY FACES.
          </div>
        </div>

        <div className="flooring-hero-counter">
          <span>01</span>
          <span className="flooring-counter-line"></span>
          <span>FLOORING COLLECTION</span>
        </div>
      </section>

      {/* INTRODUCTION */}

      <section className="flooring-intro">
        <div className="flooring-intro-left">
          <div className="flooring-section-label">THE ART OF FLOORING</div>

          <h2 className="flooring-intro-title">
            A beautiful space
            <br />
            begins from the ground up.
          </h2>
        </div>

        <div className="flooring-intro-right">
          <div className="flooring-intro-description">
            The right flooring does more than complete a room.
            It creates atmosphere, adds character and brings your
            entire interior design together.

            At Siventhra, discover thoughtfully selected flooring
            designs for modern homes and professional spaces.
          </div>
        </div>
      </section>

      {/* FLOORING COLLECTIONS */}

      <section
        className="flooring-collections"
        id="flooring-collections"
      >
        <div className="flooring-section-header">
          <div>
            <div className="flooring-section-label">
              EXPLORE OUR COLLECTIONS
            </div>

            <h2 className="flooring-section-title">
              Find Your Perfect Floor
            </h2>

            <div className="flooring-section-description">
              Explore finishes, textures and flooring styles
              designed for different interiors.
            </div>
          </div>

          <div className="flooring-collection-count">
            {String(filteredCollections.length).padStart(2, "0")} COLLECTIONS
          </div>
        </div>

        <div className="flooring-filter-list">
          {categories.map((category) => (
            <button
              key={category}
              className={`flooring-filter-button ${
                activeCategory === category ? "active" : ""
              }`}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="flooring-collection-grid">
          {filteredCollections.map((item) => (
            <div className="flooring-collection-card" key={item.number}>
              <div
                className="flooring-collection-image"
                style={{ backgroundImage: `url("${item.image}")` }}
              >
                <div className="flooring-collection-tag">
                  {item.tag}
                </div>

                <div className="flooring-collection-number">
                  {item.number}
                </div>
              </div>

              <div className="flooring-collection-info">
                <div className="flooring-collection-name">
                  {item.name}
                </div>

                <div className="flooring-collection-description">
                  {item.description}
                </div>

                <button
                  className="flooring-collection-link"
                  onClick={() => {
                    setFormData((previous) => ({
                      ...previous,
                      product: item.name,
                    }));
                    scrollToEnquiry();
                  }}
                >
                  Enquire Collection <span>→</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* DESIGN STYLES */}

      <section className="flooring-design-section">
        <div className="flooring-section-header">
          <div>
            <div className="flooring-section-label">
              INSPIRED BY DESIGN
            </div>

            <h2 className="flooring-section-title">
              Explore Flooring Styles
            </h2>

            <div className="flooring-section-description">
              Discover finishes that reflect your personality and style.
            </div>
          </div>
        </div>

        <div className="flooring-design-grid">
          <div className="flooring-design-card flooring-design-large">
            <div
              className="flooring-design-image"
              style={{
                backgroundImage:
                  "url('https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85')",
              }}
            ></div>

            <div className="flooring-design-overlay"></div>

            <div className="flooring-design-content">
              <div className="flooring-design-number">01 / NATURAL</div>
              <div className="flooring-design-name">Wood Elegance</div>
              <div className="flooring-design-text">
                Warm tones and timeless natural inspiration.
              </div>
            </div>
          </div>

          <div className="flooring-design-card">
            <div
              className="flooring-design-image"
              style={{
                backgroundImage:
                  "url('https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1000&q=85')",
              }}
            ></div>

            <div className="flooring-design-overlay"></div>

            <div className="flooring-design-content">
              <div className="flooring-design-number">02 / MODERN</div>
              <div className="flooring-design-name">Stone Luxury</div>
              <div className="flooring-design-text">
                Refined textures and sophisticated finishes.
              </div>
            </div>
          </div>

          <div className="flooring-design-card">
            <div
              className="flooring-design-image"
              style={{
                backgroundImage:
                  "url('https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1000&q=85')",
              }}
            ></div>

            <div className="flooring-design-overlay"></div>

            <div className="flooring-design-content">
              <div className="flooring-design-number">03 / MINIMAL</div>
              <div className="flooring-design-name">Soft Neutrals</div>
              <div className="flooring-design-text">
                Calm shades for a beautifully balanced interior.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FLOORING BY ROOM */}

      <section className="flooring-rooms">
        <div className="flooring-section-header">
          <div>
            <div className="flooring-section-label">
              FLOORING FOR EVERY SPACE
            </div>

            <h2 className="flooring-section-title">
              Designed Around Your Lifestyle
            </h2>
          </div>
        </div>

        <div className="flooring-room-grid">
          {flooringRooms.map((room, index) => (
            <div
              className={`flooring-room-card ${
                activeRoom === room.name ? "active" : ""
              }`}
              key={room.name}
              onClick={() => setActiveRoom(room.name)}
            >
              <div
                className="flooring-room-image"
                style={{ backgroundImage: `url("${room.image}")` }}
              ></div>

              <div className="flooring-room-overlay"></div>

              <div className="flooring-room-content">
                <div className="flooring-room-number">
                  0{index + 1}
                </div>

                <div className="flooring-room-name">{room.name}</div>

                <div className="flooring-room-description">
                  {room.description}
                </div>

                <button
                  className="flooring-room-link"
                  onClick={(event) => {
                    event.stopPropagation();
                    setFormData((previous) => ({
                      ...previous,
                      message: `I am interested in flooring for my ${room.name}.`,
                    }));
                    scrollToEnquiry();
                  }}
                >
                  Explore This Space →
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* MATERIAL INFORMATION */}

      <section className="flooring-material">
        <div className="flooring-material-image"></div>

        <div className="flooring-material-content">
          <div className="flooring-section-label">
            KNOW YOUR FLOORING
          </div>

          <h2 className="flooring-material-title">
            The Perfect Balance
            <br />
            of Beauty & Performance
          </h2>

          <div className="flooring-material-description">
            Every flooring material has its own characteristics.
            Our team can help you understand the available options
            and select the right solution for your space.
          </div>

          <div className="flooring-material-list">
            <div className="flooring-material-item">
              <div className="flooring-material-item-name">
                SPC Flooring
              </div>
              <div className="flooring-material-item-text">
                Rigid-core flooring with contemporary wood and stone designs.
              </div>
            </div>

            <div className="flooring-material-item">
              <div className="flooring-material-item-name">
                Vinyl Flooring
              </div>
              <div className="flooring-material-item-text">
                Versatile flooring available in a variety of colours and finishes.
              </div>
            </div>

            <div className="flooring-material-item">
              <div className="flooring-material-item-name">
                Design & Decorative Flooring
              </div>
              <div className="flooring-material-item-text">
                Distinctive patterns and textures for individual interiors.
              </div>
            </div>
          </div>

          <button
            className="flooring-material-button"
            onClick={scrollToEnquiry}
          >
            Talk to Our Flooring Experts →
          </button>
        </div>
      </section>

      {/* PROCESS */}

      <section className="flooring-process">
        <div className="flooring-process-heading">
          <div className="flooring-section-label">
            HOW IT WORKS
          </div>

          <h2 className="flooring-section-title">
            Your Flooring Journey,
            <br />
            Made Simple
          </h2>

          <div className="flooring-section-description">
            From choosing your favourite design to the finishing touches,
            we make the process simple.
          </div>
        </div>

        <div className="flooring-process-grid">
          <div className="flooring-process-step">
            <div className="flooring-process-icon">01</div>

            <div className="flooring-process-name">
              Choose Your Design
            </div>

            <div className="flooring-process-text">
              Explore flooring styles, textures and finishes.
            </div>
          </div>

          <div className="flooring-process-step">
            <div className="flooring-process-icon">02</div>

            <div className="flooring-process-name">
              Site Measurement
            </div>

            <div className="flooring-process-text">
              Get accurate measurements and project guidance.
            </div>
          </div>

          <div className="flooring-process-step">
            <div className="flooring-process-icon">03</div>

            <div className="flooring-process-name">
              Professional Installation
            </div>

            <div className="flooring-process-text">
              Complete your space with careful installation.
            </div>
          </div>
        </div>
      </section>

      {/* BENEFITS */}

      <section className="flooring-benefits">
        {flooringBenefits.map((item) => (
          <div className="flooring-benefit" key={item.title}>
            <div className="flooring-benefit-icon">{item.icon}</div>

            <div className="flooring-benefit-title">{item.title}</div>

            <div className="flooring-benefit-text">
              {item.description}
            </div>
          </div>
        ))}
      </section>

      {/* INSPIRATION GALLERY */}

      <section className="flooring-gallery">
        <div className="flooring-section-header">
          <div>
            <div className="flooring-section-label">
              OUR DESIGN INSPIRATION
            </div>

            <h2 className="flooring-section-title">
              Spaces That Inspire
            </h2>

            <div className="flooring-section-description">
              Explore beautiful interiors and flooring combinations.
            </div>
          </div>
        </div>

        <div className="flooring-gallery-grid">
          {flooringGallery.map((item, index) => (
            <div className="flooring-gallery-card" key={item.name}>
              <div
                className="flooring-gallery-image"
                style={{ backgroundImage: `url("${item.image}")` }}
              ></div>

              <div className="flooring-gallery-info">
                <div className="flooring-gallery-category">
                  {item.category} / 0{index + 1}
                </div>

                <div className="flooring-gallery-name">{item.name}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CUSTOMER EXPERIENCES */}

      <section className="flooring-reviews">
        <div className="flooring-section-label">
          WHAT OUR CLIENTS SAY
        </div>

        <h2 className="flooring-section-title">
          Customer Experiences
        </h2>

        <div className="flooring-review-grid">
          {[0, 1].map((offset) => {
            const review =
              flooringReviews[
                (activeReview + offset) % flooringReviews.length
              ];

            return (
              <div className="flooring-review-card" key={review.name}>
                <div className="flooring-review-header">
                  <div className="flooring-review-avatar">
                    {review.initial}
                  </div>

                  <div className="flooring-review-person">
                    <div className="flooring-review-name">
                      {review.name}
                    </div>

                    <div className="flooring-review-role">
                      {review.role}
                    </div>
                  </div>

                  <div className="flooring-review-stars">
                    ★★★★★
                  </div>
                </div>

                <div className="flooring-review-text">
                  "{review.text}"
                </div>
              </div>
            );
          })}
        </div>

        <div className="flooring-review-controls">
          <button
            className="flooring-review-arrow"
            onClick={previousReview}
            aria-label="Previous review"
          >
            ←
          </button>

          <div className="flooring-review-dots">
            {flooringReviews.map((review, index) => (
              <button
                key={review.name}
                aria-label={`Show review ${index + 1}`}
                className={`flooring-review-dot ${
                  activeReview === index ? "active" : ""
                }`}
                onClick={() => setActiveReview(index)}
              ></button>
            ))}
          </div>

          <button
            className="flooring-review-arrow"
            onClick={nextReview}
            aria-label="Next review"
          >
            →
          </button>
        </div>
      </section>

      {/* ENQUIRY SECTION */}

      <section className="flooring-enquiry" id="flooring-enquiry">
        <div className="flooring-enquiry-left">
          <div className="flooring-section-label">
            LET'S CREATE SOMETHING BEAUTIFUL
          </div>

          <h2 className="flooring-enquiry-title">
            Let's Make Your Space
            <br />
            Feel Like Home.
          </h2>

          <div className="flooring-enquiry-description">
            Looking for the perfect flooring?
            Tell us about your project and let our team
            help you find the right design.
          </div>

          <div className="flooring-enquiry-tagline">
            CREATIVE SPACES, HAPPY FACES.
          </div>
        </div>

        <div className="flooring-enquiry-right">
          <div className="flooring-form-title">
            Request a Free Consultation
          </div>

          <div className="flooring-form-subtitle">
            Share your details. Our team will get in touch with you.
          </div>

          <form className="flooring-form" onSubmit={submitEnquiry}>
            <div className="flooring-form-row">
              <div className="flooring-form-field">
                <label className="flooring-form-label">
                  Your Name
                </label>

                <input
                  className="flooring-form-input"
                  type="text"
                  name="name"
                  placeholder="Enter your name"
                  value={formData.name}
                  onChange={updateForm}
                  required
                />
              </div>

              <div className="flooring-form-field">
                <label className="flooring-form-label">
                  Phone Number
                </label>

                <input
                  className="flooring-form-input"
                  type="tel"
                  name="phone"
                  placeholder="Enter phone number"
                  value={formData.phone}
                  onChange={updateForm}
                  pattern="[0-9]{10}"
                  maxLength="10"
                  required
                />
              </div>
            </div>

            <div className="flooring-form-field">
              <label className="flooring-form-label">
                Your Location
              </label>

              <input
                className="flooring-form-input"
                type="text"
                name="location"
                placeholder="Enter your city or area"
                value={formData.location}
                onChange={updateForm}
              />
            </div>

            <div className="flooring-form-field">
              <label className="flooring-form-label">
                Flooring Interest
              </label>

              <select
                className="flooring-form-input"
                name="product"
                value={formData.product}
                onChange={updateForm}
                required
              >
                <option value="">Select flooring type</option>
                {flooringCollections.map((item) => (
                  <option key={item.name} value={item.name}>
                    {item.name}
                  </option>
                ))}
                <option value="Need Guidance">Need Guidance</option>
              </select>
            </div>

            <div className="flooring-form-field">
              <label className="flooring-form-label">
                Project Details
              </label>

              <textarea
                className="flooring-form-input flooring-form-textarea"
                name="message"
                placeholder="Tell us about your flooring requirements..."
                value={formData.message}
                onChange={updateForm}
                rows="3"
              ></textarea>
            </div>

            <button className="flooring-submit-button" type="submit">
              Request a Call Back <span>→</span>
            </button>
          </form>
        </div>
      </section>

    </div>
  );
}

export default Flooring;
