
import React, { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./MosquitoMesh.css";

const products = [
  {
    id: 1,
    slug: "metal",
    name: "Metal Security Mosquito Mesh",
    category: "security",
    price: "₹750 / sq.ft.",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSSG5fkElEBvIHrbeGfNf7TI7zhN84yYtBnB_8cgK732Q&s=10",
    description:
      "Premium metal mesh designed for durability, safety, ventilation and long-lasting protection.",
    features: [
      "Strong metal construction",
      "Durable design",
      "Enhanced protection",
    ],
  },
  {
    id: 2,
    slug: "sliding",
    name: "Sliding Mosquito Mesh",
    category: "sliding",
    price: "₹260 / sq.ft.",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRZUiSW6L0ou0wN6_GcODtaoaikIQchE6S9eSaynkgLgA&s=10",
    description:
      "Smooth sliding mesh solutions for windows and doors with convenient everyday operation.",
    features: [
      "Smooth sliding system",
      "Easy operation",
      "Space-saving design",
    ],
  },
  {
    id: 3,
    slug: "openable",
    name: "Openable Door Mosquito Mesh",
    category: "openable",
    price: "₹260 / sq.ft.",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTNOkwx4xQzegqVeVm6EbL69i8Q9Sf8LnoBrBISMkBk2Q&s=10",
    description:
      "Convenient hinged mesh doors designed for easy access and effective insect protection.",
    features: [
      "Hinged opening system",
      "Convenient access",
      "Custom measurements",
    ],
  },
];

const benefits = [
  {
    icon: "fa-shield-halved",
    title: "Reliable Protection",
    description:
      "Helps keep mosquitoes and insects outside your living spaces.",
  },
  {
    icon: "fa-wind",
    title: "Fresh Air",
    description:
      "Enjoy natural ventilation while maintaining insect protection.",
  },
  {
    icon: "fa-screwdriver-wrench",
    title: "Custom Installation",
    description:
      "Made to suit your window and door measurements.",
  },
  {
    icon: "fa-house",
    title: "For Every Space",
    description:
      "Solutions for homes, apartments, offices and commercial spaces.",
  },
];

const galleryImages = [
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSujcdPajEYR3zvx7EI9Iydo85DRq-jcEKIkXk-4N87sRMsH1SL0pkwzwg&s=10",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRHgG3HTSrSKCnkbIRQos91Q0yPLj8U2SPie6SdBj3Ztg&s=10",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR2Pu_qQ1ufxLrLu676zFob2H2UE2AHZ-ap0TruVbGxWw&s=10",
];

const filters = [
  { label: "All Products", value: "all" },
  { label: "Metal Security Mesh", value: "security" },
  { label: "Sliding Mesh", value: "sliding" },
  { label: "Openable Door Mesh", value: "openable" },
];

function MosquitoMesh() {
  const navigate = useNavigate();

  const [activeFilter, setActiveFilter] = useState("all");

  const filteredProducts = useMemo(() => {
    if (activeFilter === "all") return products;

    return products.filter(
      (product) => product.category === activeFilter
    );
  }, [activeFilter]);

  const openProduct = (slug) => {
    navigate(`/Subpages/MosquitoMeshpage/${slug}`);
  };

  const scrollToProducts = () => {
    document
      .getElementById("mosquito-products")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  const openWhatsApp = () => {
    const message =
      "Hello Siventhra, I need mosquito mesh details.";

    window.open(
      `https://wa.me/916383431936?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <main className="mosquito-page">

      {/* HERO SECTION */}

      <section className="mosquito-listing-hero">
        <div className="mosquito-listing-hero-overlay"></div>

        <div className="mosquito-listing-hero-content">
          <div className="mosquito-eyebrow">
            SIVENTHRA INTERIOR & DECORS
          </div>

          <h1 className="mosquito-hero-title">
            Comfortable Spaces.
            <br />
            Protected Living.
          </h1>

          <p className="mosquito-hero-description">
            Discover thoughtfully selected mosquito mesh solutions
            for your windows and doors. Enjoy fresh air, natural
            light and reliable insect protection.
          </p>

          <button
            type="button"
            className="mosquito-primary-btn"
            onClick={scrollToProducts}
          >
            Explore Products
            <span className="mosquito-btn-arrow">↗</span>
          </button>
        </div>
      </section>

      {/* BENEFITS SECTION */}

      <section className="mosquito-benefits-section">
        <div className="mosquito-section-heading">
          <div className="mosquito-eyebrow">
            WHY CHOOSE US
          </div>

          <h2 className="mosquito-section-title">
            Protection Meets Everyday Comfort
          </h2>

          <p className="mosquito-section-description">
            Practical mosquito mesh solutions designed for
            comfortable and protected modern living.
          </p>
        </div>

        <div className="mosquito-benefits-grid">
          {benefits.map((benefit, index) => (
            <article
              className="mosquito-benefit-card"
              key={benefit.title}
              style={{ animationDelay: `${index * 0.12}s` }}
            >
              <div className="mosquito-benefit-icon">
                <i
                  className={`fa-solid ${benefit.icon} mosquito-icon-element`}
                ></i>
              </div>

              <h3 className="mosquito-benefit-title">
                {benefit.title}
              </h3>

              <p className="mosquito-benefit-description">
                {benefit.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* PRODUCTS SECTION */}

      <section
        className="mosquito-products-section"
        id="mosquito-products"
      >
        <div className="mosquito-section-heading">
          <div className="mosquito-eyebrow">
            OUR COLLECTION
          </div>

          <h2 className="mosquito-section-title">
            Explore Mosquito Mesh Products
          </h2>

          <p className="mosquito-section-description">
            Choose your preferred mesh solution and explore
            product details with customized estimates.
          </p>
        </div>

        <div className="mosquito-filter-list">
          {filters.map((filter) => (
            <button
              type="button"
              key={filter.value}
              className={`mosquito-filter-btn ${
                activeFilter === filter.value ? "active" : ""
              }`}
              onClick={() => setActiveFilter(filter.value)}
            >
              {filter.label}
            </button>
          ))}
        </div>

        <div className="mosquito-products-grid">
          {filteredProducts.map((product) => (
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

                <div className="mosquito-product-price">
                  {product.price}
                </div>
              </div>

              <div className="mosquito-product-content">
                <h3 className="mosquito-product-title">
                  {product.name}
                </h3>

                <p className="mosquito-product-description">
                  {product.description}
                </p>

                <div className="mosquito-product-features">
                  {product.features.map((feature) => (
                    <div
                      className="mosquito-feature-item"
                      key={feature}
                    >
                      <i className="fa-solid fa-check mosquito-check-icon"></i>

                      <span className="mosquito-feature-text">
                        {feature}
                      </span>
                    </div>
                  ))}
                </div>

                <button
                  type="button"
                  className="mosquito-product-btn"
                  onClick={() => openProduct(product.slug)}
                >
                  View Details & Calculate
                  <span className="mosquito-btn-arrow">↗</span>
                </button>
              </div>
            </article>
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="mosquito-empty-state">
            No products available in this category.
          </div>
        )}
      </section>

      {/* METAL MESH FEATURE */}

      <section className="mosquito-feature-section">
        <div className="mosquito-feature-image-wrap">
          <img
            className="mosquito-feature-image"
            src={galleryImages[0]}
            alt="Metal security mosquito mesh"
            loading="lazy"
          />
        </div>

        <div className="mosquito-feature-content">
          <div className="mosquito-eyebrow">
            PREMIUM SOLUTION
          </div>

          <h2 className="mosquito-feature-title">
            Metal Security Mosquito Mesh
          </h2>

          <p className="mosquito-feature-description">
            Choose a robust metal mesh solution for your home.
            Get a customized estimate based on your actual
            measurements and installation requirements.
          </p>

          <button
            type="button"
            className="mosquito-primary-btn"
            onClick={() => openProduct("metal")}
          >
            Explore Metal Mesh
            <span className="mosquito-btn-arrow">↗</span>
          </button>
        </div>
      </section>

      {/* SLIDING MESH FEATURE */}

      <section className="mosquito-feature-section mosquito-feature-reverse">
        <div className="mosquito-feature-image-wrap">
          <img
            className="mosquito-feature-image"
            src={galleryImages[1]}
            alt="Sliding mosquito mesh"
            loading="lazy"
          />
        </div>

        <div className="mosquito-feature-content">
          <div className="mosquito-eyebrow">
            SMART & PRACTICAL
          </div>

          <h2 className="mosquito-feature-title">
            Sliding Mosquito Mesh
          </h2>

          <p className="mosquito-feature-description">
            A convenient choice for modern windows and doors,
            with a practical sliding mechanism and custom-fit
            installation for everyday comfort.
          </p>

          <button
            type="button"
            className="mosquito-primary-btn"
            onClick={() => openProduct("sliding")}
          >
            Explore Sliding Mesh
            <span className="mosquito-btn-arrow">↗</span>
          </button>
        </div>
      </section>

      {/* GALLERY SECTION */}

      <section className="mosquito-gallery-section">
        <div className="mosquito-section-heading">
          <div className="mosquito-eyebrow">
            OUR WORK & INSPIRATION
          </div>

          <h2 className="mosquito-section-title">
            Designed Around Your Space
          </h2>

          <p className="mosquito-section-description">
            Explore mosquito mesh inspiration for different
            residential and commercial spaces.
          </p>
        </div>

        <div className="mosquito-gallery-grid">
          {galleryImages.map((image, index) => (
            <div
              className="mosquito-gallery-item"
              key={image}
            >
              <img
                className="mosquito-gallery-image"
                src={image}
                alt={`Mosquito mesh inspiration ${index + 1}`}
                loading="lazy"
              />

              <div className="mosquito-gallery-overlay">
                <span className="mosquito-gallery-label">
                  Siventhra Mesh Solutions
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA SECTION */}

      <section className="mosquito-cta-section">
        <div className="mosquito-cta-content">
          <div className="mosquito-eyebrow">
            LET'S GET STARTED
          </div>

          <h2 className="mosquito-cta-title">
            Find the Right Mesh for Your Home
          </h2>

          <p className="mosquito-cta-description">
            Share your requirements with Siventhra Interior &
            Decors. Our team will help you choose a suitable
            mosquito mesh solution.
          </p>

          <button
            type="button"
            className="mosquito-primary-btn"
            onClick={openWhatsApp}
          >
            Enquire on WhatsApp
            <span className="mosquito-btn-arrow">↗</span>
          </button>
        </div>
      </section>

    </main>
  );
}

export default MosquitoMesh;
