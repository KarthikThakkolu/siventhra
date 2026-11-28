
import React, { useState } from "react";
import "./BlindDetailsPage.css";

const blindDetails = {
  "Roller Blinds": {
    eyebrow: "THE ESSENTIAL COLLECTION",
    title: "Roller Blinds",
    subtitle: "Simplicity, beautifully refined.",
    description:
      "A timeless window solution designed to soften sunlight, create privacy and bring a clean, effortless feel to your interiors.",
    hero:
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1600&q=90",
    gallery: [
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1000&q=85",
      "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1000&q=85",
      "https://images.unsplash.com/photo-1615874694520-4748227b86b8?auto=format&fit=crop&w=1000&q=85"
    ],
    lightOptions: ["Sunscreen", "Light Filtering", "Blackout"],
    features: [
      "Smooth & minimal appearance",
      "Custom width and height",
      "Multiple fabric choices",
      "Manual or motorized operation"
    ],
    suitable: ["Living room", "Bedroom", "Home office", "Kitchen"]
  },
  "Zebra Blinds": {
    eyebrow: "THE LIGHT & SHADOW COLLECTION",
    title: "Zebra Blinds",
    subtitle: "A beautiful rhythm of light.",
    description:
      "Two layers of alternating sheer and opaque fabric let you play with sunlight, views and privacy throughout the day.",
    hero:
      "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1600&q=90",
    gallery: [
      "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1000&q=85",
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1000&q=85",
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=85"
    ],
    lightOptions: ["Open", "Balanced", "Privacy"],
    features: [
      "Dual-layer fabric mechanism",
      "Adjustable light alignment",
      "Modern striped appearance",
      "Custom-made dimensions"
    ],
    suitable: ["Living room", "Bedroom", "Dining room", "Office"]
  },
  "Roman Blinds": {
    eyebrow: "THE SOFT TEXTURE COLLECTION",
    title: "Roman Blinds",
    subtitle: "Fabric, folded into elegance.",
    description:
      "Beautiful fabric panels fold into soft horizontal pleats, bringing a warmer, more tailored look to your windows.",
    hero:
      "https://images.unsplash.com/photo-1615874694520-4748227b86b8?auto=format&fit=crop&w=1600&q=90",
    gallery: [
      "https://images.unsplash.com/photo-1615874694520-4748227b86b8?auto=format&fit=crop&w=1000&q=85",
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1000&q=85",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=85"
    ],
    lightOptions: ["Light Fabric", "Textured", "Lined"],
    features: [
      "Elegant fabric folds",
      "Premium textile choices",
      "Lining options available",
      "Made to your measurements"
    ],
    suitable: ["Bedroom", "Living room", "Dining room", "Guest room"]
  },
  "Vertical Blinds": {
    eyebrow: "THE WIDE WINDOW COLLECTION",
    title: "Vertical Blinds",
    subtitle: "Beautifully made for wider views.",
    description:
      "Vertical panels create a clean architectural look for large windows and sliding doors, while giving you control over incoming light.",
    hero:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1600&q=90",
    gallery: [
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=85",
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1000&q=85",
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1000&q=85"
    ],
    lightOptions: ["Open", "Angled", "Closed"],
    features: [
      "Ideal for wide openings",
      "Rotating vertical vanes",
      "Sliding panel operation",
      "Fabric and finish options"
    ],
    suitable: ["Balcony doors", "Living room", "Large windows", "Office"]
  },
  "Venetian Blinds": {
    eyebrow: "THE PRECISION COLLECTION",
    title: "Venetian Blinds",
    subtitle: "Control light. Define your mood.",
    description:
      "Horizontal slats create a timeless window design with precise light direction and adjustable privacy.",
    hero:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=90",
    gallery: [
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=85",
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1000&q=85",
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1000&q=85"
    ],
    lightOptions: ["Open Slats", "Tilted", "Closed"],
    features: [
      "Adjustable horizontal slats",
      "Directional light control",
      "Contemporary clean finish",
      "Custom dimensions available"
    ],
    suitable: ["Home office", "Kitchen", "Living room", "Commercial spaces"]
  },
  "Wooden Blinds": {
    eyebrow: "THE NATURAL LIVING COLLECTION",
    title: "Wooden Blinds",
    subtitle: "Bring nature into the light.",
    description:
      "Warm wood tones and elegant horizontal slats add depth, natural character and timeless style to your interiors.",
    hero:
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1600&q=90",
    gallery: [
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1000&q=85",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=85",
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1000&q=85"
    ],
    lightOptions: ["Open", "Tilted", "Closed"],
    features: [
      "Natural wood-inspired finishes",
      "Adjustable slat angles",
      "Warm premium appearance",
      "Made-to-fit installation"
    ],
    suitable: ["Living room", "Bedroom", "Study", "Luxury interiors"]
  },
  "Blackout Blinds": {
    eyebrow: "THE REST & RESET COLLECTION",
    title: "Blackout Blinds",
    subtitle: "Make darkness your comfort.",
    description:
      "Designed for spaces where reducing outside light matters. Create a calm, restful atmosphere for sleep and relaxation.",
    hero:
      "https://images.unsplash.com/photo-1617104678098-de229db51175?auto=format&fit=crop&w=1600&q=90",
    gallery: [
      "https://images.unsplash.com/photo-1617104678098-de229db51175?auto=format&fit=crop&w=1000&q=85",
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1000&q=85",
      "https://images.unsplash.com/photo-1615874694520-4748227b86b8?auto=format&fit=crop&w=1000&q=85"
    ],
    lightOptions: ["Standard Blackout", "Premium Blackout", "Cassette"],
    features: [
      "Light-blocking fabric options",
      "Enhanced privacy",
      "Suitable for sleeping spaces",
      "Optional side and top light-gap solutions"
    ],
    suitable: ["Bedroom", "Media room", "Nursery", "Guest room"]
  },
  "Motorized Blinds": {
    eyebrow: "THE SMART LIVING COLLECTION",
    title: "Motorized Blinds",
    subtitle: "Comfort at the touch of a button.",
    description:
      "A refined window experience powered by effortless movement. Enjoy convenient operation for everyday living and hard-to-reach windows.",
    hero:
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1600&q=90",
    gallery: [
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1000&q=85",
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=85",
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1000&q=85"
    ],
    lightOptions: ["Remote Control", "Smart Control", "Automation"],
    features: [
      "Motor-powered movement",
      "Convenient remote operation",
      "Smart-control options depending on motor",
      "Ideal for multiple or tall windows"
    ],
    suitable: ["Luxury homes", "Tall windows", "Living rooms", "Smart homes"]
  }
};

const fabrics = [
  { name: "Ivory", hex: "#E6DFD0" },
  { name: "Sand", hex: "#CBBBA4" },
  { name: "Linen", hex: "#B4A894" },
  { name: "Stone", hex: "#A2A39A" },
  { name: "Olive", hex: "#777D69" },
  { name: "Charcoal", hex: "#575B57" }
];

const rooms = [
  {
    name: "Living spaces",
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=85"
  },
  {
    name: "Quiet bedrooms",
    image:
      "https://images.unsplash.com/photo-1615874694520-4748227b86b8?auto=format&fit=crop&w=900&q=85"
  },
  {
    name: "Work & study",
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=85"
  }
];

export default function BlindDetailsPage({
  model,
  onRequestQuote,
  onBack
}) {
  const [activeImage, setActiveImage] = useState(0);
  const [activeFabric, setActiveFabric] = useState(0);
  const [activeLight, setActiveLight] = useState(0);
  const [showAllFeatures, setShowAllFeatures] = useState(false);

  const modelName = model?.name || "Roller Blinds";
  const detail = blindDetails[modelName] || blindDetails["Roller Blinds"];

  const requestQuote = () => {
    if (onRequestQuote) {
      onRequestQuote({
        model: modelName,
        fabric: fabrics[activeFabric].name,
        lightOption: detail.lightOptions[activeLight]
      });
    } else {
      const message = `Hello, I would like to enquire about ${modelName}. Fabric: ${fabrics[activeFabric].name}. Option: ${detail.lightOptions[activeLight]}. Please help me with a quotation.`;
      window.open(
        `https://wa.me/?text=${encodeURIComponent(message)}`,
        "_blank"
      );
    }
  };

  return (
    <div className="blind-detail-page">
      {/* DETAIL HERO */}
      <section className="blind-detail-hero">
        <div className="blind-detail-breadcrumb">
          <div
            className="blind-detail-back"
            role="button"
            tabIndex={0}
            onClick={onBack}
            onKeyDown={(event) => {
              if (event.key === "Enter") onBack?.();
            }}
          >
            ← BACK TO COLLECTION
          </div>
          <div className="blind-detail-breadcrumb-path">
            COLLECTION / {modelName.toUpperCase()}
          </div>
        </div>

        <div className="blind-detail-main">
          <div className="blind-detail-gallery">
            <div className="blind-detail-image-main">
              <img
                className="blind-detail-main-photo"
                src={detail.gallery[activeImage]}
                alt={`${modelName} view ${activeImage + 1}`}
              />

              <div className="blind-detail-image-label">
                <span>{detail.eyebrow}</span>
                <span>0{activeImage + 1} / 0{detail.gallery.length}</span>
              </div>
            </div>

            <div className="blind-detail-thumbnails">
              {detail.gallery.map((image, index) => (
                <div
                  key={image}
                  className={`blind-detail-thumbnail ${
                    activeImage === index
                      ? "blind-detail-thumbnail-active"
                      : ""
                  }`}
                  role="button"
                  tabIndex={0}
                  onClick={() => setActiveImage(index)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === " ") {
                      setActiveImage(index);
                    }
                  }}
                >
                  <img
                    className="blind-detail-thumbnail-photo"
                    src={image}
                    alt={`${modelName} thumbnail ${index + 1}`}
                  />
                </div>
              ))}
              <div className="blind-detail-gallery-note">
                EXPLORE THE DETAILS
              </div>
            </div>
          </div>

          {/* PRODUCT INFO */}
          <div className="blind-detail-info">
            <div className="blind-detail-eyebrow">
              <span className="blind-detail-eyebrow-dot" />
              {detail.eyebrow}
            </div>

            <div className="blind-detail-heading">
              <div className="blind-detail-model-title">{detail.title}</div>
              <div className="blind-detail-model-subtitle">
                {detail.subtitle}
              </div>
            </div>

            <div className="blind-detail-description">
              {detail.description}
            </div>

            <div className="blind-detail-divider" />

            {/* LIGHT CONTROL */}
            <div className="blind-detail-choice-block">
              <div className="blind-detail-choice-heading">
                <div className="blind-detail-choice-title">
                  Choose your light
                </div>
                <div className="blind-detail-choice-count">
                  0{activeLight + 1} / 0{detail.lightOptions.length}
                </div>
              </div>

              <div className="blind-detail-light-options">
                {detail.lightOptions.map((option, index) => (
                  <div
                    key={option}
                    className={`blind-detail-light-option ${
                      activeLight === index
                        ? "blind-detail-light-option-active"
                        : ""
                    }`}
                    role="button"
                    tabIndex={0}
                    onClick={() => setActiveLight(index)}
                    onKeyDown={(event) => {
                      if (event.key === "Enter" || event.key === " ") {
                        setActiveLight(index);
                      }
                    }}
                  >
                    <div className="blind-detail-light-icon">
                      <div
                        className={`blind-light-graphic blind-light-graphic-${index}`}
                      />
                    </div>
                    <div className="blind-detail-light-name">{option}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="blind-detail-divider" />

            {/* FABRIC */}
            <div className="blind-detail-choice-block">
              <div className="blind-detail-choice-heading">
                <div className="blind-detail-choice-title">
                  Choose your colour
                </div>
                <div className="blind-detail-fabric-name">
                  {fabrics[activeFabric].name}
                </div>
              </div>

              <div className="blind-detail-fabric-swatches">
                {fabrics.map((fabric, index) => (
                  <div
                    key={fabric.name}
                    className={`blind-detail-fabric-swatch ${
                      activeFabric === index
                        ? "blind-detail-fabric-swatch-active"
                        : ""
                    }`}
                    role="button"
                    tabIndex={0}
                    aria-label={fabric.name}
                    onClick={() => setActiveFabric(index)}
                    onKeyDown={(event) => {
                      if (event.key === "Enter" || event.key === " ") {
                        setActiveFabric(index);
                      }
                    }}
                  >
                    <div
                      className="blind-detail-fabric-color"
                      style={{ backgroundColor: fabric.hex }}
                    />
                  </div>
                ))}
              </div>
              <div className="blind-detail-fabric-caption">
                COLORS SHOWN ARE INDICATIVE. ACTUAL FABRIC SAMPLES MAY VARY.
              </div>
            </div>

            <div className="blind-detail-divider" />

            {/* QUOTE */}
            <div className="blind-detail-order-block">
              <div className="blind-detail-order-note">
                MADE TO MEASURE FOR YOUR WINDOWS
              </div>
              <div
                className="blind-detail-quote-button"
                role="button"
                tabIndex={0}
                onClick={requestQuote}
                onKeyDown={(event) => {
                  if (event.key === "Enter") requestQuote();
                }}
              >
                <span>REQUEST A PERSONALIZED QUOTE</span>
                <span className="blind-detail-quote-arrow">↗</span>
              </div>
              <div className="blind-detail-order-meta">
                Custom dimensions <span>·</span> Fabric options <span>·</span>{" "}
                Installation
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* DESIGN STORY */}
      <section className="blind-detail-story">
        <div className="blind-detail-story-top">
          <div className="blind-detail-story-label">
            <span className="blind-detail-eyebrow-dot" />
            THE ART OF LIGHT
          </div>
          <div className="blind-detail-story-heading">
            <div>Not just covering</div>
            <div className="blind-detail-story-italic">your window.</div>
            <div>Creating your mood.</div>
          </div>
        </div>

        <div className="blind-detail-story-grid">
          <div className="blind-detail-story-image-large">
            <img
              className="blind-detail-story-photo"
              src={detail.hero}
              alt={`${modelName} in an interior`}
              loading="lazy"
            />
            <div className="blind-detail-story-image-caption">
              LIGHT HAS A WAY OF CHANGING EVERYTHING.
            </div>
          </div>

          <div className="blind-detail-story-text">
            <div className="blind-detail-story-small-image">
              <img
                className="blind-detail-story-small-photo"
                src={detail.gallery[1]}
                alt={`${modelName} fabric and interior details`}
                loading="lazy"
              />
            </div>
            <div className="blind-detail-story-paragraph">
              The right window treatment is never just a finishing touch.
              It brings together natural light, texture, comfort and
              personality to make your space feel complete.
            </div>
            <div className="blind-detail-story-signature">
              A considered choice. A beautiful difference.
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="blind-detail-features">
        <div className="blind-detail-features-header">
          <div className="blind-detail-story-label">
            <span className="blind-detail-eyebrow-dot" />
            THE DETAILS
          </div>
          <div className="blind-detail-features-title">
            Thoughtfully designed.
            <span> Beautifully finished.</span>
          </div>
        </div>

        <div className="blind-detail-features-grid">
          {detail.features
            .slice(0, showAllFeatures ? detail.features.length : 4)
            .map((feature, index) => (
              <div className="blind-detail-feature-card" key={feature}>
                <div className="blind-detail-feature-number">
                  0{index + 1}
                </div>
                <div className="blind-detail-feature-symbol">
                  {["◌", "⌁", "◇", "↗"][index % 4]}
                </div>
                <div className="blind-detail-feature-text">{feature}</div>
              </div>
            ))}
        </div>

        <div
          className="blind-detail-features-toggle"
          role="button"
          tabIndex={0}
          onClick={() => setShowAllFeatures((previous) => !previous)}
          onKeyDown={(event) => {
            if (event.key === "Enter") {
              setShowAllFeatures((previous) => !previous);
            }
          }}
        >
          {showAllFeatures ? "SHOW LESS" : "EXPLORE FEATURES"}
          <span>{showAllFeatures ? "−" : "+"}</span>
        </div>
      </section>

      {/* ROOM INSPIRATION */}
      <section className="blind-detail-rooms">
        <div className="blind-detail-rooms-heading">
          <div className="blind-detail-story-label">
            <span className="blind-detail-eyebrow-dot" />
            A BLIND FOR EVERY ROOM
          </div>
          <div className="blind-detail-rooms-title">
            Beautifully at home, <span>everywhere.</span>
          </div>
        </div>

        <div className="blind-detail-room-grid">
          {rooms.map((room, index) => (
            <div className="blind-detail-room-card" key={room.name}>
              <div className="blind-detail-room-image-wrap">
                <img
                  className="blind-detail-room-image"
                  src={room.image}
                  alt={room.name}
                  loading="lazy"
                />
                <div className="blind-detail-room-number">0{index + 1}</div>
              </div>
              <div className="blind-detail-room-name">{room.name}</div>
            </div>
          ))}
        </div>
      </section>

      {/* CUSTOM MADE SECTION */}
      <section className="blind-detail-custom">
        <div className="blind-detail-custom-image">
          <img
            className="blind-detail-custom-photo"
            src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1600&q=85"
            alt="Custom window blind interior"
            loading="lazy"
          />
        </div>
        <div className="blind-detail-custom-content">
          <div className="blind-detail-story-label blind-detail-custom-label">
            YOUR WINDOW. YOUR MEASUREMENTS.
          </div>
          <div className="blind-detail-custom-title">
            Made to fit.
            <span> Made for you.</span>
          </div>
          <div className="blind-detail-custom-description">
            Every window is different. We help you choose the right style,
            fabric and measurements for a beautiful fit.
          </div>
          <div
            className="blind-detail-custom-button"
            role="button"
            tabIndex={0}
            onClick={requestQuote}
            onKeyDown={(event) => {
              if (event.key === "Enter") requestQuote();
            }}
          >
            <span>START YOUR CUSTOM ORDER</span>
            <span>↗</span>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="blind-detail-final">
        <div className="blind-detail-final-eyebrow">
          LET'S FIND YOUR PERFECT BLIND
        </div>
        <div className="blind-detail-final-title">
          Your space deserves
          <span> beautiful light.</span>
        </div>
        <div className="blind-detail-final-description">
          Tell us about your windows. We'll help you find the right
          solution, one beautiful detail at a time.
        </div>
        <div
          className="blind-detail-final-button"
          role="button"
          tabIndex={0}
          onClick={requestQuote}
          onKeyDown={(event) => {
            if (event.key === "Enter") requestQuote();
          }}
        >
          <span>GET YOUR FREE QUOTE</span>
          <span>↗</span>
        </div>
      </section>
    </div>
  );
}
