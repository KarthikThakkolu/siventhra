
import React, { useState } from "react";
import "./Partition.css";

const products = [
  {
    id: 1,
    category: "pvc-folding",
    number: "01",
    name: "PVC Folding Partition",
    subtitle: "Flexible spaces, beautifully separated",
    description:
      "Create separate functional spaces with practical PVC folding partitions. A convenient solution for homes, shops and other interiors.",
    image:
      "https://image.makewebeasy.net/makeweb/m_1200x600/YsGdiTiFJ/DefaultData/%E0%B8%89%E0%B8%B2%E0%B8%81%E0%B8%97%E0%B8%B6%E0%B8%9A_1.jpg",
    features: [
      "Space-saving folding arrangement",
      "Customizable measurements",
      "Convenient opening and closing",
      "Multiple design options",
    ],
    tag: "Flexible Collection",
  },
  {
    id: 2,
    category: "acrylic",
    number: "02",
    name: "Acrylic Folding Partition",
    subtitle: "A modern expression of privacy",
    description:
      "Bring a contemporary look to your interiors with decorative acrylic folding partitions. An attractive way to divide spaces while maintaining a sense of openness.",
    image:
      "https://shop2.daumcdn.net/shophow/p/Z36083682309.jpg?opt=R500x500.q90&type=thumb&ut=20260413062016",
    features: [
      "Contemporary translucent appearance",
      "Elegant folding configuration",
      "Decorative panel options",
      "Customized design possibilities",
    ],
    tag: "Designer Collection",
  },
  {
    id: 3,
    category: "fixed-pvc",
    number: "03",
    name: "Fixed PVC Partition",
    subtitle: "A defined space with a clean finish",
    description:
      "Create dedicated spaces with fixed PVC partition arrangements. A practical solution for dividing selected areas according to your interior requirements.",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQRJjqZmD0hUFyG5WgVCfuXexescp06sNTuqSvIZl5h3A&s=10",
    features: [
      "Fixed space division",
      "Custom dimensions",
      "Clean and coordinated finish",
      "Suitable for selected interiors",
    ],
    tag: "Essential Collection",
  },
];

const benefits = [
  {
    icon: "◇",
    title: "Custom Dimensions",
    description: "Solutions planned around your available space.",
  },
  {
    icon: "✧",
    title: "Beautiful Finishes",
    description: "Designs that complement your interior.",
  },
  {
    icon: "⌂",
    title: "Space Management",
    description: "Create functional areas within your space.",
  },
  {
    icon: "✓",
    title: "Professional Fitting",
    description: "Careful measurements and installation.",
  },
];

const applications = [
  {
    title: "Living Spaces",
    description: "Create separate areas within open-plan homes.",
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=850&q=85",
  },
  {
    title: "Bedrooms",
    description: "Introduce practical separation and privacy.",
    image:
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=850&q=85",
  },
  {
    title: "Commercial Spaces",
    description: "Organize functional areas in shops and offices.",
    image:
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=850&q=85",
  },
];

const steps = [
  {
    number: "01",
    title: "Share Your Requirement",
    description: "Tell us where you need a partition and which design you prefer.",
  },
  {
    number: "02",
    title: "Site Measurement",
    description: "We assess the opening, available dimensions and installation requirements.",
  },
  {
    number: "03",
    title: "Design & Installation",
    description: "We help finalize your selection and arrange professional fitting.",
  },
];

const Partition = () => {
  const [activeFilter, setActiveFilter] = useState("all");

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    location: "",
    product: "",
    width: "",
    height: "",
    message: "",
  });

  const filters = [
    { label: "All Collections", value: "all" },
    { label: "PVC Folding", value: "pvc-folding" },
    { label: "Acrylic Folding", value: "acrylic" },
    { label: "Fixed PVC", value: "fixed-pvc" },
  ];

  const filteredProducts =
    activeFilter === "all"
      ? products
      : products.filter((product) => product.category === activeFilter);

  const updateField = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const selectProduct = (productName) => {
    setFormData((previous) => ({
      ...previous,
      product: productName,
    }));

    document.getElementById("partition-enquiry")?.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });
  };

  const scrollToProducts = () => {
    document.getElementById("partition-collections")?.scrollIntoView({
      behavior: "smooth",
    });
  };

  const scrollToEnquiry = () => {
    document.getElementById("partition-enquiry")?.scrollIntoView({
      behavior: "smooth",
    });
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const message = `
Hello Siventhra Interior & Decors,

I am interested in your partition solutions.

Name: ${formData.name}
Phone: ${formData.phone}
Location: ${formData.location}
Product: ${formData.product}
Approximate Width: ${formData.width}
Approximate Height: ${formData.height}
Requirements: ${formData.message}

Please contact me with product details and quotation.

Thank you.
`;

    const url = `https://wa.me/916383431936?text=${encodeURIComponent(message)}`;

    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <main className="partition-page">

      {/* HERO */}

      <section className="partition-hero">
        <div className="partition-hero-image"></div>
        <div className="partition-hero-shade"></div>

        <div className="partition-hero-content">
          <div className="partition-eyebrow">
            THOUGHTFUL SPACES • BEAUTIFUL LIVING
          </div>

          <h1 className="partition-hero-title">
            Divide Spaces.
            <br />
            Define Beautiful Living.
          </h1>

          <p className="partition-hero-description">
            Discover elegant PVC and acrylic partition
            solutions designed to transform your interiors.
            Create functional spaces with style, flexibility
            and thoughtful design.
          </p>

          <div className="partition-hero-actions">
            <button
              className="partition-primary-button"
              onClick={scrollToProducts}
            >
              Explore Collections <span>→</span>
            </button>

            <button
              className="partition-outline-button"
              onClick={scrollToEnquiry}
            >
              Request a Consultation
            </button>
          </div>

          <div className="partition-hero-caption">
            CREATIVE SPACES, HAPPY FACES.
          </div>
        </div>

        <div className="partition-hero-index">
          <span>01</span>
          <span className="partition-index-line"></span>
          <span>03</span>
        </div>
      </section>

      {/* INTRODUCTION */}

      <section className="partition-intro">
        <div className="partition-intro-left">
          <div className="partition-label">
            THE ART OF SPACE DIVISION
          </div>

          <h2 className="partition-intro-title">
            More than a
            <br />
            partition.
            <br />
            A better way to live.
          </h2>
        </div>

        <div className="partition-intro-right">
          <p className="partition-intro-description">
            Every space has its own purpose. Sometimes,
            all it needs is a thoughtful partition to
            make it more functional and comfortable.
          </p>

          <p className="partition-intro-description">
            At Siventhra Interior & Decors, we bring
            together practical PVC solutions and
            contemporary acrylic folding designs to
            create interiors that work beautifully
            for your everyday life.
          </p>

          <div className="partition-intro-signature">
            <span className="partition-signature-mark">✧</span>
            Designed around your lifestyle.
          </div>
        </div>
      </section>

      {/* COLLECTIONS */}

      <section
        className="partition-collections"
        id="partition-collections"
      >
        <div className="partition-section-heading">
          <div>
            <div className="partition-label">
              OUR PARTITION COLLECTION
            </div>

            <h2 className="partition-section-title">
              Explore Our Solutions
            </h2>

            <p className="partition-section-description">
              Three thoughtful approaches to creating
              more functional and beautiful spaces.
            </p>
          </div>

          <div className="partition-collection-count">
            03 COLLECTIONS
          </div>
        </div>

        <div className="partition-filters">
          {filters.map((filter) => (
            <button
              key={filter.value}
              className={`partition-filter ${
                activeFilter === filter.value ? "active" : ""
              }`}
              onClick={() => setActiveFilter(filter.value)}
            >
              {filter.label}
            </button>
          ))}
        </div>

        <div className="partition-product-grid">
          {filteredProducts.map((product) => (
            <article
              className="partition-product-card"
              key={product.id}
            >
              <div className="partition-product-image-wrap">
                <img
                  className="partition-product-image"
                  src={product.image}
                  alt={product.name}
                  loading="lazy"
                />

                <div className="partition-product-tag">
                  {product.tag}
                </div>

                <div className="partition-product-number">
                  {product.number}
                </div>
              </div>

              <div className="partition-product-content">
                <div className="partition-product-subtitle">
                  {product.subtitle}
                </div>

                <h3 className="partition-product-name">
                  {product.name}
                </h3>

                <p className="partition-product-description">
                  {product.description}
                </p>

                <div className="partition-product-features">
                  {product.features.map((feature) => (
                    <div
                      className="partition-product-feature"
                      key={feature}
                    >
                      <span className="partition-check">✓</span>
                      {feature}
                    </div>
                  ))}
                </div>

                <button
                  className="partition-product-action"
                  onClick={() => selectProduct(product.name)}
                >
                  Enquire About This Design
                  <span>→</span>
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* FEATURE: PVC FOLDING */}

      <section className="partition-feature">
        <div className="partition-feature-visual">
          <img
            className="partition-feature-image"
            src="https://image.makewebeasy.net/makeweb/m_1200x600/YsGdiTiFJ/DefaultData/%E0%B8%89%E0%B8%B2%E0%B8%81%E0%B8%97%E0%B8%B6%E0%B8%9A_1.jpg"
            alt="PVC accordion folding partition"
            loading="lazy"
          />

          <div className="partition-image-caption">
            PVC FOLDING COLLECTION
          </div>
        </div>

        <div className="partition-feature-content">
          <div className="partition-label">
            FLEXIBILITY MEETS FUNCTIONALITY
          </div>

          <h2 className="partition-feature-title">
            Make room
            <br />
            for more possibilities.
          </h2>

          <p className="partition-feature-description">
            PVC folding partitions offer a convenient
            way to divide suitable interior spaces.
            Their folding arrangement allows the
            opening to be accessed when required.
          </p>

          <div className="partition-feature-list">
            <div className="partition-feature-item">
              <span className="partition-feature-number">01</span>
              <div>
                <h3 className="partition-feature-item-title">
                  Folding Configuration
                </h3>
                <p className="partition-feature-item-text">
                  Panels fold together to open up the space.
                </p>
              </div>
            </div>

            <div className="partition-feature-item">
              <span className="partition-feature-number">02</span>
              <div>
                <h3 className="partition-feature-item-title">
                  Custom Measurements
                </h3>
                <p className="partition-feature-item-text">
                  Planned according to your opening dimensions.
                </p>
              </div>
            </div>

            <div className="partition-feature-item">
              <span className="partition-feature-number">03</span>
              <div>
                <h3 className="partition-feature-item-title">
                  Practical Design
                </h3>
                <p className="partition-feature-item-text">
                  A useful solution for selected interior spaces.
                </p>
              </div>
            </div>
          </div>

          <button
            className="partition-primary-button partition-feature-button"
            onClick={() => selectProduct("PVC Folding Partition")}
          >
            Discover PVC Folding <span>→</span>
          </button>
        </div>
      </section>

      {/* ACRYLIC FEATURE */}

      <section className="partition-acrylic">
        <div className="partition-acrylic-content">
          <div className="partition-label">
            DESIGN WITH A DIFFERENCE
          </div>

          <h2 className="partition-acrylic-title">
            A little privacy.
            <br />
            A lot of style.
          </h2>

          <p className="partition-acrylic-description">
            Acrylic folding partitions add a decorative
            dimension to interior space division. Their
            contemporary appearance makes them an
            interesting choice for modern interiors.
          </p>

          <div className="partition-acrylic-points">
            <div className="partition-acrylic-point">
              <span>✧</span>
              <p>Contemporary panel appearance</p>
            </div>

            <div className="partition-acrylic-point">
              <span>✧</span>
              <p>Decorative folding arrangement</p>
            </div>

            <div className="partition-acrylic-point">
              <span>✧</span>
              <p>Design options to suit your interiors</p>
            </div>
          </div>

          <button
            className="partition-primary-button"
            onClick={() => selectProduct("Acrylic Folding Partition")}
          >
            Explore Acrylic Designs <span>→</span>
          </button>
        </div>

        <div className="partition-acrylic-visual">
          <img
            className="partition-acrylic-image"
            src="https://shop2.daumcdn.net/shophow/p/Z36083682309.jpg?opt=R500x500.q90&type=thumb&ut=20260413062016"
            alt="Acrylic folding room partition"
            loading="lazy"
          />

          <div className="partition-acrylic-caption">
            ACRYLIC FOLDING COLLECTION
          </div>
        </div>
      </section>

      {/* BENEFITS */}

      <section className="partition-benefits">
        <div className="partition-benefits-heading">
          <div className="partition-label">
            THE SIVENTHRA DIFFERENCE
          </div>

          <h2 className="partition-benefits-title">
            Thoughtful design.
            <br />
            Practical living.
          </h2>
        </div>

        <div className="partition-benefit-grid">
          {benefits.map((benefit) => (
            <div
              className="partition-benefit-card"
              key={benefit.title}
            >
              <div className="partition-benefit-icon">
                {benefit.icon}
              </div>

              <h3 className="partition-benefit-title">
                {benefit.title}
              </h3>

              <p className="partition-benefit-description">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* APPLICATIONS */}

      <section className="partition-applications">
        <div className="partition-section-heading">
          <div>
            <div className="partition-label">
              DESIGNED FOR DIFFERENT SPACES
            </div>

            <h2 className="partition-section-title">
              One Solution. Many Possibilities.
            </h2>

            <p className="partition-section-description">
              Explore how partitions can help organize
              different areas of your interior.
            </p>
          </div>
        </div>

        <div className="partition-application-grid">
          {applications.map((item) => (
            <div
              className="partition-application-card"
              key={item.title}
            >
              <div className="partition-application-image-wrap">
                <img
                  className="partition-application-image"
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                />
              </div>

              <div className="partition-application-content">
                <h3 className="partition-application-title">
                  {item.title}
                </h3>

                <p className="partition-application-description">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* PROCESS */}

      <section className="partition-process">
        <div className="partition-process-heading">
          <div className="partition-label">
            HOW IT WORKS
          </div>

          <h2 className="partition-process-title">
            Your new space,
            <br />
            made simple.
          </h2>
        </div>

        <div className="partition-process-grid">
          {steps.map((step) => (
            <div className="partition-process-card" key={step.number}>
              <div className="partition-process-number">
                {step.number}
              </div>

              <h3 className="partition-process-name">
                {step.title}
              </h3>

              <p className="partition-process-description">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* FINAL CTA */}

      <section className="partition-cta">
        <div className="partition-cta-content">
          <div className="partition-label">
            YOUR SPACE, YOUR WAY
          </div>

          <h2 className="partition-cta-title">
            Let's create
            <br />
            a space that works
            <br />
            beautifully.
          </h2>

          <p className="partition-cta-description">
            Tell us about your partition requirements.
            Our team will help you find a suitable
            solution for your interior.
          </p>

          <button
            className="partition-cta-button"
            onClick={scrollToEnquiry}
          >
            Start Your Project <span>→</span>
          </button>
        </div>

        <div className="partition-cta-decoration">
          S
        </div>
      </section>

      {/* ENQUIRY FORM */}

      <section
        className="partition-enquiry"
        id="partition-enquiry"
      >
        <div className="partition-enquiry-left">
          <div className="partition-label">
            LET'S TALK ABOUT YOUR SPACE
          </div>

          <h2 className="partition-enquiry-title">
            Every space
            <br />
            deserves a
            <br />
            better design.
          </h2>

          <p className="partition-enquiry-description">
            Share your requirements and let us help
            you plan the right partition solution.
          </p>

          <div className="partition-enquiry-contact">
            SIVENTHRA INTERIOR & DECORS
          </div>
        </div>

        <div className="partition-enquiry-right">
          <h2 className="partition-form-title">
            Request a Free Consultation
          </h2>

          <p className="partition-form-description">
            Complete the details below to connect with our team.
          </p>

          <form
            className="partition-form"
            onSubmit={handleSubmit}
          >
            <div className="partition-form-row">
              <div className="partition-form-field">
                <label className="partition-form-label">
                  Your Name
                </label>

                <input
                  className="partition-form-input"
                  type="text"
                  name="name"
                  placeholder="Enter your name"
                  value={formData.name}
                  onChange={updateField}
                  required
                />
              </div>

              <div className="partition-form-field">
                <label className="partition-form-label">
                  Phone Number
                </label>

                <input
                  className="partition-form-input"
                  type="tel"
                  name="phone"
                  placeholder="10-digit phone number"
                  pattern="[0-9]{10}"
                  maxLength="10"
                  value={formData.phone}
                  onChange={updateField}
                  required
                />
              </div>
            </div>

            <div className="partition-form-field">
              <label className="partition-form-label">
                Your Location
              </label>

              <input
                className="partition-form-input"
                type="text"
                name="location"
                placeholder="Enter your city or area"
                value={formData.location}
                onChange={updateField}
                required
              />
            </div>

            <div className="partition-form-field">
              <label className="partition-form-label">
                Partition Type
              </label>

              <select
                className="partition-form-input"
                name="product"
                value={formData.product}
                onChange={updateField}
                required
              >
                <option value="">Select your partition</option>
                <option value="PVC Folding Partition">
                  PVC Folding Partition
                </option>
                <option value="Acrylic Folding Partition">
                  Acrylic Folding Partition
                </option>
                <option value="Fixed PVC Partition">
                  Fixed PVC Partition
                </option>
                <option value="Need Guidance">
                  Need Guidance
                </option>
              </select>
            </div>

            <div className="partition-form-row">
              <div className="partition-form-field">
                <label className="partition-form-label">
                  Approx. Width
                </label>

                <input
                  className="partition-form-input"
                  type="text"
                  name="width"
                  placeholder="Example: 8 feet"
                  value={formData.width}
                  onChange={updateField}
                />
              </div>

              <div className="partition-form-field">
                <label className="partition-form-label">
                  Approx. Height
                </label>

                <input
                  className="partition-form-input"
                  type="text"
                  name="height"
                  placeholder="Example: 7 feet"
                  value={formData.height}
                  onChange={updateField}
                />
              </div>
            </div>

            <div className="partition-form-field">
              <label className="partition-form-label">
                Additional Requirements
              </label>

              <textarea
                className="partition-form-input partition-form-textarea"
                name="message"
                placeholder="Tell us about your project..."
                value={formData.message}
                onChange={updateField}
              />
            </div>

            <button
              className="partition-submit-button"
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

export default Partition;
