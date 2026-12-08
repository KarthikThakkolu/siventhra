
import React, { useState } from "react";
import "./MosquitoMesh.css";

const products = [
  {
    id: 1,
    name: "Metal Security Mesh",
    category: "security",
    subtitle: "Strength with elegant protection",
    description:
      "A refined metal mesh solution with an integrated lockset for doors and windows.",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSSG5fkElEBvIHrbeGfNf7TI7zhN84yYtBnB_8cgK732Q&s=10",
    tag: "Security Series",
    features: ["Metal mesh construction", "Integrated lockset", "Custom measurements"],
  },
  {
    id: 2,
    name: "Sliding Mosquito Mesh",
    category: "sliding",
    subtitle: "Smooth operation, everyday comfort",
    description:
      "A sliding mesh system designed for convenient access and ventilation.",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRZUiSW6L0ou0wN6_GcODtaoaikIQchE6S9eSaynkgLgA&s=10",
    tag: "Sliding Series",
    features: ["Sliding frame system", "Convenient operation", "Custom measurements"],
  },
  {
    id: 3,
    name: "Custom Mesh Solutions",
    category: "custom",
    subtitle: "Made to suit your openings",
    description:
      "Explore custom mosquito mesh configurations for different doors and windows.",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTNOkwx4xQzegqVeVm6EbL69i8Q9Sf8LnoBrBISMkBk2Q&s=10",
    tag: "Custom Series",
    features: ["Made-to-measure options", "Multiple opening styles", "Professional fitting"],
  },
];

const benefits = [
  {
    icon: "✧",
    title: "Quality Materials",
    description: "Carefully selected mesh and frame options.",
  },
  {
    icon: "◇",
    title: "Custom Sizing",
    description: "Measurements suited to your doors and windows.",
  },
  {
    icon: "⌂",
    title: "Better Ventilation",
    description: "Enjoy fresh air while keeping insects out.",
  },
  {
    icon: "✓",
    title: "Professional Fitting",
    description: "Careful installation and finishing.",
  },
];

const process = [
  {
    number: "01",
    title: "Choose Your Mesh",
    description: "Explore the available mesh systems and select your preferred design.",
  },
  {
    number: "02",
    title: "Get Measurements",
    description: "We assess your openings and take accurate measurements.",
  },
  {
    number: "03",
    title: "Professional Installation",
    description: "Our team installs and checks the finished mesh system.",
  },
];

const gallery = [
  {
    name: "Security Mesh Door",
    category: "Metal Mesh",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSujcdPajEYR3zvx7EI9Iydo85DRq-jcEKIkXk-4N87sRMsH1SL0pkwzwg&s=10",
  },
  {
    name: "Sliding Window Mesh",
    category: "Sliding System",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRHgG3HTSrSKCnkbIRQos91Q0yPLj8U2SPie6SdBj3Ztg&s=10",
  },
  {
    name: "Custom Mesh Design",
    category: "Custom Solutions",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR2Pu_qQ1ufxLrLu676zFob2H2UE2AHZ-ap0TruVbGxWw&s=10",
  },
];

const MosquitoMesh = () => {
  const [activeFilter, setActiveFilter] = useState("all");
//   const [selectedProduct, setSelectedProduct] = useState("");
const [ setSelectedProduct] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    location: "",
    product: "",
    message: "",
  });

  const filters = [
    { label: "All Products", value: "all" },
    { label: "Metal Security Mesh", value: "security" },
    { label: "Sliding Mesh", value: "sliding" },
    { label: "Custom Solutions", value: "custom" },
  ];

  const filteredProducts =
    activeFilter === "all"
      ? products
      : products.filter((product) => product.category === activeFilter);

  const handleProductEnquiry = (productName) => {
    setSelectedProduct(productName);
    setFormData((previous) => ({
      ...previous,
      product: productName,
    }));

    document.getElementById("mosquito-enquiry")?.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });
  };

  const handleInputChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const message = `
Hello Siventhra Interior & Decors,

I would like to enquire about mosquito mesh installation.

Name: ${formData.name}
Phone: ${formData.phone}
Location: ${formData.location}
Product: ${formData.product}
Message: ${formData.message}

Please contact me with further details.
    `;

    const whatsappURL = `https://wa.me/916383431936?text=${encodeURIComponent(
      message
    )}`;

    window.open(whatsappURL, "_blank", "noopener,noreferrer");
  };

  return (
    <main className="mosquito-page">

      {/* HERO SECTION */}

      <section className="mosquito-hero">
        <div className="mosquito-hero-image"></div>
        <div className="mosquito-hero-overlay"></div>

        <div className="mosquito-hero-content">
          <div className="mosquito-eyebrow">
            COMFORT • PROTECTION • DESIGN
          </div>

          <h1 className="mosquito-hero-title">
            Fresh Air.
            <br />
            Beautiful Views.
            <br />
            Better Protection.
          </h1>

          <p className="mosquito-hero-description">
            Discover thoughtfully designed mosquito mesh systems
            for your doors and windows. Enjoy fresh air, natural
            light and comfortable living with Siventhra.
          </p>

          <div className="mosquito-hero-actions">
            <button
              className="mosquito-primary-button"
              onClick={() =>
                document.getElementById("mosquito-products")?.scrollIntoView({
                  behavior: "smooth",
                })
              }
            >
              Explore Mesh Systems <span className="mosquito-arrow">→</span>
            </button>

            <button
              className="mosquito-secondary-button"
              onClick={() =>
                document.getElementById("mosquito-enquiry")?.scrollIntoView({
                  behavior: "smooth",
                })
              }
            >
              Book a Free Consultation
            </button>
          </div>

          <div className="mosquito-hero-caption">
            THOUGHTFULLY DESIGNED FOR EVERYDAY LIVING
          </div>
        </div>

        <div className="mosquito-hero-counter">
          <span>01</span>
          <span className="mosquito-counter-line"></span>
          <span>03</span>
        </div>
      </section>

      {/* INTRODUCTION */}

      <section className="mosquito-intro">
        <div className="mosquito-intro-left">
          <div className="mosquito-section-label">
            A BETTER WAY TO PROTECT YOUR HOME
          </div>

          <h2 className="mosquito-intro-title">
            Protection that
            <br />
            feels like part of
            <br />
            your home.
          </h2>
        </div>

        <div className="mosquito-intro-right">
          <p className="mosquito-intro-description">
            Your home deserves protection without compromising
            its appearance. Siventhra offers carefully selected
            mosquito mesh solutions designed to complement modern
            doors, windows and living spaces.
          </p>

          <p className="mosquito-intro-description">
            From metal security mesh with locksets to convenient
            sliding systems, discover options that balance
            functionality, appearance and everyday comfort.
          </p>

          <div className="mosquito-intro-note">
            <span>✧</span> Designed around your space.
          </div>
        </div>
      </section>

      {/* PRODUCT COLLECTIONS */}

      <section
        className="mosquito-products"
        id="mosquito-products"
      >
        <div className="mosquito-section-header">
          <div>
            <div className="mosquito-section-label">
              OUR COLLECTION
            </div>

            <h2 className="mosquito-section-title">
              Explore Our Mesh Systems
            </h2>

            <p className="mosquito-section-description">
              Discover the right mosquito mesh solution for your
              doors, windows and everyday requirements.
            </p>
          </div>

          <div className="mosquito-collection-count">
            03 COLLECTIONS
          </div>
        </div>

        <div className="mosquito-filter-list">
          {filters.map((filter) => (
            <button
              key={filter.value}
              className={`mosquito-filter-button ${
                activeFilter === filter.value ? "active" : ""
              }`}
              onClick={() => setActiveFilter(filter.value)}
            >
              {filter.label}
            </button>
          ))}
        </div>

        <div className="mosquito-product-grid">
          {filteredProducts.map((product, index) => (
            <article
              className="mosquito-product-card"
              key={product.id}
            >
              <div className="mosquito-product-image-wrap">
                <img
                  className="mosquito-product-image"
                  src={product.image}
                  alt={product.name}
                  loading="lazy"
                />

                <div className="mosquito-product-tag">
                  {product.tag}
                </div>

                <div className="mosquito-product-number">
                  0{product.id}
                </div>
              </div>

              <div className="mosquito-product-info">
                <div className="mosquito-product-subtitle">
                  {product.subtitle}
                </div>

                <h3 className="mosquito-product-name">
                  {product.name}
                </h3>

                <p className="mosquito-product-description">
                  {product.description}
                </p>

                <div className="mosquito-product-features">
                  {product.features.map((feature) => (
                    <div
                      className="mosquito-product-feature"
                      key={feature}
                    >
                      <span>✓</span> {feature}
                    </div>
                  ))}
                </div>

                <button
                  className="mosquito-product-link"
                  onClick={() => handleProductEnquiry(product.name)}
                >
                  Enquire About This Product
                  <span>→</span>
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* PRODUCT ADVANTAGES */}

      <section className="mosquito-benefits">
        <div className="mosquito-benefits-heading">
          <div className="mosquito-section-label">
            WHY CHOOSE SIVENTHRA
          </div>

          <h2 className="mosquito-benefits-title">
            Everyday comfort.
            <br />
            Thoughtful protection.
          </h2>
        </div>

        <div className="mosquito-benefit-grid">
          {benefits.map((benefit) => (
            <div className="mosquito-benefit-card" key={benefit.title}>
              <div className="mosquito-benefit-icon">
                {benefit.icon}
              </div>

              <h3 className="mosquito-benefit-title">
                {benefit.title}
              </h3>

              <p className="mosquito-benefit-description">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* METAL MESH FEATURE */}

      <section className="mosquito-feature">
        <div className="mosquito-feature-image-wrap">
          <img
            className="mosquito-feature-image"
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSujcdPajEYR3zvx7EI9Iydo85DRq-jcEKIkXk-4N87sRMsH1SL0pkwzwg&s=10"
            alt="Metal mosquito mesh with lockset"
            loading="lazy"
          />

          <div className="mosquito-feature-image-label">
            METAL SECURITY MESH
          </div>
        </div>

        <div className="mosquito-feature-content">
          <div className="mosquito-section-label">
            SECURITY MEETS DESIGN
          </div>

          <h2 className="mosquito-feature-title">
            Metal Mesh.
            <br />
            Refined Protection.
          </h2>

          <p className="mosquito-feature-description">
            Give your openings an additional protective layer
            with metal mesh systems designed with a matching
            frame and lockset.
          </p>

          <div className="mosquito-feature-points">
            <div className="mosquito-feature-point">
              <span>01</span>
              <div>
                <h3>Metal Mesh Design</h3>
                <p>Explore suitable metal mesh options.</p>
              </div>
            </div>

            <div className="mosquito-feature-point">
              <span>02</span>
              <div>
                <h3>Integrated Lockset</h3>
                <p>Convenient locking arrangement.</p>
              </div>
            </div>

            <div className="mosquito-feature-point">
              <span>03</span>
              <div>
                <h3>Custom Installation</h3>
                <p>Designed to suit your opening measurements.</p>
              </div>
            </div>
          </div>

          <button
            className="mosquito-primary-button mosquito-feature-button"
            onClick={() => handleProductEnquiry("Metal Security Mesh")}
          >
            Request Product Details <span>→</span>
          </button>
        </div>
      </section>

      {/* SLIDING MESH FEATURE */}

      <section className="mosquito-sliding">
        <div className="mosquito-sliding-content">
          <div className="mosquito-section-label">
            SIMPLE. SMOOTH. PRACTICAL.
          </div>

          <h2 className="mosquito-sliding-title">
            Enjoy a smoother
            <br />
            way of living.
          </h2>

          <p className="mosquito-sliding-description">
            Sliding mosquito mesh systems provide a convenient
            solution for compatible doors and windows. A
            considered design that works naturally with
            your everyday routine.
          </p>

          <div className="mosquito-sliding-details">
            <div className="mosquito-sliding-detail">
              <span>✧</span>
              <p>Convenient sliding operation</p>
            </div>

            <div className="mosquito-sliding-detail">
              <span>✧</span>
              <p>Made-to-measure configurations</p>
            </div>

            <div className="mosquito-sliding-detail">
              <span>✧</span>
              <p>Designed for compatible openings</p>
            </div>
          </div>

          <button
            className="mosquito-primary-button"
            onClick={() => handleProductEnquiry("Sliding Mosquito Mesh")}
          >
            Explore Sliding Mesh <span>→</span>
          </button>
        </div>

        <div className="mosquito-sliding-image-wrap">
          <img
            className="mosquito-sliding-image"
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRHgG3HTSrSKCnkbIRQos91Q0yPLj8U2SPie6SdBj3Ztg&s=10"
            alt="Sliding mosquito mesh system"
            loading="lazy"
          />
        </div>
      </section>

      {/* HOW IT WORKS */}

      <section className="mosquito-process">
        <div className="mosquito-process-heading">
          <div className="mosquito-section-label">
            OUR SIMPLE PROCESS
          </div>

          <h2 className="mosquito-section-title">
            Protection,
            <br />
            made simple.
          </h2>
        </div>

        <div className="mosquito-process-grid">
          {process.map((step) => (
            <div className="mosquito-process-step" key={step.number}>
              <div className="mosquito-process-number">
                {step.number}
              </div>

              <h3 className="mosquito-process-name">
                {step.title}
              </h3>

              <p className="mosquito-process-description">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* GALLERY */}

      <section className="mosquito-gallery">
        <div className="mosquito-section-header">
          <div>
            <div className="mosquito-section-label">
              OUR PRODUCT SHOWCASE
            </div>

            <h2 className="mosquito-section-title">
              Designed for Your Space
            </h2>

            <p className="mosquito-section-description">
              Explore different mosquito mesh styles and
              configurations for your home.
            </p>
          </div>
        </div>

        <div className="mosquito-gallery-grid">
          {gallery.map((item, index) => (
            <div className="mosquito-gallery-card" key={item.name}>
              <div className="mosquito-gallery-image-wrap">
                <img
                  className="mosquito-gallery-image"
                  src={item.image}
                  alt={item.name}
                  loading="lazy"
                />
              </div>

              <div className="mosquito-gallery-info">
                <div className="mosquito-gallery-category">
                  {item.category}
                </div>

                <h3 className="mosquito-gallery-name">
                  {item.name}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FINAL ENQUIRY */}

      <section
        className="mosquito-enquiry"
        id="mosquito-enquiry"
      >
        <div className="mosquito-enquiry-left">
          <div className="mosquito-section-label">
            LET'S MAKE YOUR HOME MORE COMFORTABLE
          </div>

          <h2 className="mosquito-enquiry-title">
            Fresh Air.
            <br />
            Peaceful Living.
          </h2>

          <p className="mosquito-enquiry-description">
            Tell us about your doors and windows. Our team
            will help you explore suitable mosquito mesh
            solutions for your space.
          </p>

          <div className="mosquito-enquiry-tagline">
            SIVENTHRA INTERIOR & DECORS
          </div>
        </div>

        <div className="mosquito-enquiry-right">
          <h2 className="mosquito-form-title">
            Request a Consultation
          </h2>

          <p className="mosquito-form-description">
            Share your details. We will connect with you.
          </p>

          <form
            className="mosquito-form"
            onSubmit={handleSubmit}
          >
            <div className="mosquito-form-row">
              <div className="mosquito-form-field">
                <label className="mosquito-form-label">
                  Your Name
                </label>

                <input
                  className="mosquito-form-input"
                  type="text"
                  name="name"
                  placeholder="Enter your name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="mosquito-form-field">
                <label className="mosquito-form-label">
                  Phone Number
                </label>

                <input
                  className="mosquito-form-input"
                  type="tel"
                  name="phone"
                  placeholder="Enter phone number"
                  value={formData.phone}
                  onChange={handleInputChange}
                  pattern="[0-9]{10}"
                  maxLength="10"
                  required
                />
              </div>
            </div>

            <div className="mosquito-form-field">
              <label className="mosquito-form-label">
                Your Location
              </label>

              <input
                className="mosquito-form-input"
                type="text"
                name="location"
                placeholder="Enter your city or area"
                value={formData.location}
                onChange={handleInputChange}
                required
              />
            </div>

            <div className="mosquito-form-field">
              <label className="mosquito-form-label">
                Product Interest
              </label>

              <select
                className="mosquito-form-input"
                name="product"
                value={formData.product}
                onChange={handleInputChange}
                required
              >
                <option value="">Select a product</option>
                <option value="Metal Security Mesh">
                  Metal Security Mesh with Lockset
                </option>
                <option value="Sliding Mosquito Mesh">
                  Sliding Mosquito Mesh
                </option>
                <option value="Custom Mesh Solutions">
                  Custom Mesh Solutions
                </option>
              </select>
            </div>

            <div className="mosquito-form-field">
              <label className="mosquito-form-label">
                Additional Requirements
              </label>

              <textarea
                className="mosquito-form-input mosquito-form-textarea"
                name="message"
                placeholder="Tell us about your requirements..."
                value={formData.message}
                onChange={handleInputChange}
              />
            </div>

            <button
              className="mosquito-submit-button"
              type="submit"
            >
              Send Enquiry on WhatsApp <span>→</span>
            </button>
          </form>
        </div>
      </section>

    </main>
  );
};

export default MosquitoMesh;
