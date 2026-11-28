
import React, { useState } from "react";
import "./BlindsPage.css";

const blindModels = [
  {
    id: 1,
    name: "Roller Blinds",
    subtitle: "Simplicity in every fold",
    category: "Roller",
    number: "01",
    image:
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1000&q=85",
    tag: "BEST SELLER",
    description:
      "Clean lines, beautiful fabrics and effortless light control for modern living."
  },
  {
    id: 2,
    name: "Zebra Blinds",
    subtitle: "Light, layered differently",
    category: "Zebra",
    number: "02",
    image:
      "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1000&q=85",
    tag: "MOST LOVED",
    description:
      "Alternating sheer and opaque bands create a beautiful balance of light and privacy."
  },
  {
    id: 3,
    name: "Roman Blinds",
    subtitle: "Softness meets sophistication",
    category: "Fabric",
    number: "03",
    image:
      "https://images.unsplash.com/photo-1615874694520-4748227b86b8?auto=format&fit=crop&w=1000&q=85",
    tag: "FABRIC COLLECTION",
    description:
      "Elegant fabric folds that bring warmth, softness and timeless character."
  },
  {
    id: 4,
    name: "Vertical Blinds",
    subtitle: "Designed for wider views",
    category: "Vertical",
    number: "04",
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=85",
    tag: "WIDE WINDOWS",
    description:
      "A refined solution for large windows, balcony doors and expansive spaces."
  },
  {
    id: 5,
    name: "Venetian Blinds",
    subtitle: "Every angle of daylight",
    category: "Venetian",
    number: "05",
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=85",
    tag: "TIMELESS DESIGN",
    description:
      "Adjustable slats let you guide sunlight while maintaining the privacy you need."
  },
  {
    id: 6,
    name: "Wooden Blinds",
    subtitle: "A touch of natural warmth",
    category: "Wood",
    number: "06",
    image:
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1000&q=85",
    tag: "PREMIUM",
    description:
      "Natural wood tones and beautiful slat details for elevated interiors."
  },
  {
    id: 7,
    name: "Blackout Blinds",
    subtitle: "Make room for restful moments",
    category: "Roller",
    number: "07",
    image:
      "https://images.unsplash.com/photo-1617104678098-de229db51175?auto=format&fit=crop&w=1000&q=85",
    tag: "REST & RELAX",
    description:
      "Designed to reduce incoming light and create a more comfortable private space."
  },
  {
    id: 8,
    name: "Motorized Blinds",
    subtitle: "Comfort at your command",
    category: "Motorized",
    number: "08",
    image:
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1000&q=85",
    tag: "SMART LIVING",
    description:
      "Enjoy effortless operation with motorized window coverings for modern homes."
  }
];

const categories = [
  "All Collections",
  "Roller",
  "Zebra",
  "Fabric",
  "Vertical",
  "Venetian",
  "Wood",
  "Motorized"
];

export default function BlindsPage({ onModelSelect }) {
  const [activeCategory, setActiveCategory] = useState("All Collections");
  const [selectedModel, setSelectedModel] = useState(null);

  const filteredModels =
    activeCategory === "All Collections"
      ? blindModels
      : blindModels.filter(
          (model) => model.category === activeCategory
        );

  const handleModelClick = (model) => {
  setSelectedModel(model);
};

  const closePreview = () => setSelectedModel(null);

  return (
    <div className="blinds-page">
      {/* HERO */}
      <section className="blinds-hero">
        <div className="blinds-hero-image">
          <img
            className="blinds-hero-photo"
            src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=2000&q=90"
            alt="Beautiful contemporary interior with window treatments"
          />
          <div className="blinds-hero-shade" />

          <div className="blinds-hero-content">
            <div className="blinds-hero-eyebrow">
              <span className="blinds-hero-line" />
              WINDOW COLLECTION — 2026
            </div>

            <div className="blinds-hero-title">
              <div>Windows,</div>
              <div className="blinds-hero-title-italic">
                dressed in
              </div>
              <div>beautiful light.</div>
            </div>

            <div className="blinds-hero-bottom">
              <div className="blinds-hero-description">
                More than a window covering.
                <br />
                A feeling that transforms your space.
              </div>

              <div
                className="blinds-hero-explore"
                role="button"
                tabIndex={0}
                onClick={() =>
                  document
                    .getElementById("blinds-collection")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
                onKeyDown={(event) => {
                  if (event.key === "Enter") {
                    document
                      .getElementById("blinds-collection")
                      ?.scrollIntoView({ behavior: "smooth" });
                  }
                }}
              >
                <div className="blinds-explore-circle">
                  <span>↓</span>
                </div>
                <div className="blinds-explore-text">
                  <span>EXPLORE</span>
                  <span>THE COLLECTION</span>
                </div>
              </div>
            </div>
          </div>

          <div className="blinds-hero-side-label">
            MADE FOR YOUR WINDOWS · MADE FOR YOUR LIFE
          </div>

          <div className="blinds-hero-counter">
            <span>01</span>
            <span className="blinds-counter-divider" />
            <span>08</span>
          </div>
        </div>
      </section>

      {/* COLLECTION INTRO */}
      <section className="blinds-collection-section" id="blinds-collection">
        <div className="blinds-collection-heading">
          <div className="blinds-section-label">
            <span className="blinds-section-dot" />
            OUR WINDOW COLLECTION
          </div>

          <div className="blinds-heading-row">
            <div className="blinds-collection-title">
              <div>Find the blind</div>
              <div className="blinds-title-second">
                that feels <span>like you.</span>
              </div>
            </div>

            <div className="blinds-collection-intro">
              From soft morning light to complete privacy,
              find the perfect balance for every room,
              every window, every moment.
            </div>
          </div>
        </div>

        {/* CATEGORY FILTERS */}
        <div className="blinds-filter-area">
          <div className="blinds-filter-list">
            {categories.map((category) => (
              <div
                key={category}
                className={`blinds-filter-item ${
                  activeCategory === category
                    ? "blinds-filter-active"
                    : ""
                }`}
                role="button"
                tabIndex={0}
                onClick={() => setActiveCategory(category)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    setActiveCategory(category);
                  }
                }}
              >
                {category}
              </div>
            ))}
          </div>

          <div className="blinds-filter-count">
            {filteredModels.length.toString().padStart(2, "0")} MODELS
          </div>
        </div>

        {/* PRODUCT GRID */}
        <div className="blinds-model-grid">
          {filteredModels.map((model, index) => (
            <div
              key={model.id}
              className={`blinds-model-card ${
                index % 3 === 1
                  ? "blinds-model-card-offset"
                  : ""
              }`}
              role="button"
              tabIndex={0}
              onClick={() => handleModelClick(model)}
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  handleModelClick(model);
                }
              }}
            >
              <div className="blinds-model-image-wrap">
                <img
                  className="blinds-model-image"
                  src={model.image}
                  alt={model.name}
                  loading="lazy"
                />

                <div className="blinds-model-image-overlay" />

                <div className="blinds-model-top">
                  <span className="blinds-model-tag">{model.tag}</span>
                  <span className="blinds-model-number">
                    {model.number}
                  </span>
                </div>

                <div className="blinds-model-discover">
                  <span>DISCOVER MODEL</span>
                  <span className="blinds-model-arrow">↗</span>
                </div>
              </div>

              <div className="blinds-model-info">
                <div className="blinds-model-name-row">
                  <div className="blinds-model-name">{model.name}</div>
                  <div className="blinds-model-small-arrow">↗</div>
                </div>
                <div className="blinds-model-subtitle">{model.subtitle}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* DESIGN PROMISE */}
      <section className="blinds-design-section">
        <div className="blinds-design-image-wrap">
          <img
            className="blinds-design-image"
            src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1500&q=85"
            alt="Sunlight in a warm modern interior"
            loading="lazy"
          />
          <div className="blinds-design-image-caption">
            A LITTLE MORE BEAUTY IN EVERYDAY LIVING
          </div>
        </div>

        <div className="blinds-design-content">
          <div className="blinds-section-label">
            <span className="blinds-section-dot" />
            THE WAY WE SEE IT
          </div>

          <div className="blinds-design-title">
            <div>Light is not</div>
            <div>just light.</div>
            <div className="blinds-design-title-italic">
              It changes everything.
            </div>
          </div>

          <div className="blinds-design-description">
            It shapes your mornings, softens your afternoons,
            and makes your home feel like your own.
            Our blinds are designed to make every moment
            a little more beautiful.
          </div>

          <div className="blinds-design-features">
            <div className="blinds-design-feature">
              <span className="blinds-feature-number">01</span>
              <span>Thoughtful design</span>
            </div>
            <div className="blinds-design-feature">
              <span className="blinds-feature-number">02</span>
              <span>Made to measure</span>
            </div>
            <div className="blinds-design-feature">
              <span className="blinds-feature-number">03</span>
              <span>Beautiful materials</span>
            </div>
          </div>
        </div>
      </section>

      {/* BOTTOM CTA */}
      <section className="blinds-bottom-cta">
        <div className="blinds-cta-decoration">V</div>

        <div className="blinds-cta-content">
          <div className="blinds-section-label blinds-cta-label">
            YOUR WINDOWS. YOUR WAY.
          </div>

          <div className="blinds-cta-title">
            A beautiful space
            <br />
            <span>starts here.</span>
          </div>

          <div className="blinds-cta-description">
            Let's find the right blinds for your space.
            Made to measure, made for you.
          </div>

          <div
            className="blinds-cta-button"
            role="button"
            tabIndex={0}
            onClick={() => {
              if (onModelSelect) {
                onModelSelect({
                  name: "Custom Blinds Enquiry",
                  category: "All Collections"
                });
              } else {
                document
                  .getElementById("blinds-collection")
                  ?.scrollIntoView({ behavior: "smooth" });
              }
            }}
          >
            <span>LET'S DESIGN YOUR WINDOWS</span>
            <span className="blinds-cta-arrow">↗</span>
          </div>
        </div>
      </section>

      {/* MODEL PREVIEW */}
      {selectedModel && (
        <div
          className="blinds-preview-backdrop"
          onClick={closePreview}
        >
          <div
            className="blinds-preview-panel"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="blinds-preview-image-wrap">
              <img
                className="blinds-preview-image"
                src={selectedModel.image}
                alt={selectedModel.name}
              />
            </div>

            <div className="blinds-preview-content">
              <div className="blinds-preview-close-row">
                <span>MODEL {selectedModel.number || ""}</span>
                <div
                  className="blinds-preview-close"
                  role="button"
                  tabIndex={0}
                  onClick={closePreview}
                >
                  ×
                </div>
              </div>

              <div className="blinds-preview-title">
                {selectedModel.name}
              </div>

              <div className="blinds-preview-subtitle">
                {selectedModel.subtitle || "Designed for your space"}
              </div>

              <div className="blinds-preview-description">
                {selectedModel.description ||
                  "Discover beautiful window solutions designed around your space."}
              </div>

              <div
                className="blinds-preview-cta"
                role="button"
                tabIndex={0}
                onClick={() => {
                  if (onModelSelect) onModelSelect(selectedModel);
                  closePreview();
                }}
              >
                <span>EXPLORE THIS MODEL</span>
                <span>↗</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
