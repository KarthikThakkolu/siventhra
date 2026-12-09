
import React, { useMemo, useState } from "react";
import "./ZebraBlinds.css";

const fabricOptions = [
  {
    id: "standard",
    name: "Standard Zebra Fabric",
    description: "Practical everyday fabric with smooth light control.",
    rate: 180,
    tag: "Popular",
    image:
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: "premium",
    name: "Premium Zebra Fabric",
    description: "Elegant textures and refined finishes for modern spaces.",
    rate: 240,
    tag: "Premium",
    image:
      "https://images.unsplash.com/photo-1616486029423-aaa4789e8c9a?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: "blackout",
    name: "Zebra Blackout Fabric",
    description: "Enhanced privacy and reduced incoming light.",
    rate: 300,
    tag: "Privacy",
    image:
      "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: "textured",
    name: "Textured Zebra Fabric",
    description: "Decorative fabric with a rich and premium appearance.",
    rate: 280,
    tag: "Designer",
    image:
      "https://images.unsplash.com/photo-1615874694520-474822394e73?auto=format&fit=crop&w=900&q=85",
  },
];

const qualityOptions = [
  { id: "standard", name: "Standard", multiplier: 1 },
  { id: "premium", name: "Premium", multiplier: 1.15 },
  { id: "luxury", name: "Luxury", multiplier: 1.3 },
];

const initialForm = {
  name: "",
  phone: "",
  city: "",
  message: "",
};

const formatPrice = (amount) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);

function ZebraBlinds() {
  const [selectedFabric, setSelectedFabric] = useState("standard");
  const [quality, setQuality] = useState("standard");
  const [width, setWidth] = useState("4");
  const [height, setHeight] = useState("5");
  const [quantity, setQuantity] = useState("1");
  const [motorized, setMotorized] = useState(false);
  const [cassette, setCassette] = useState(false);
  const [installation, setInstallation] = useState(true);
  const [mounting, setMounting] = useState("inside");
  const [form, setForm] = useState(initialForm);
//   const [showEnquiry, setShowEnquiry] = useState(false);
const [ setShowEnquiry] = useState(false);

  const activeFabric =
    fabricOptions.find((item) => item.id === selectedFabric) ||
    fabricOptions[0];

  const activeQuality =
    qualityOptions.find((item) => item.id === quality) ||
    qualityOptions[0];

  const calculation = useMemo(() => {
    const safeWidth = Math.max(0, Number(width) || 0);
    const safeHeight = Math.max(0, Number(height) || 0);
    const safeQuantity = Math.max(1, Number(quantity) || 1);

    const areaPerBlind = safeWidth * safeHeight;
    const totalArea = areaPerBlind * safeQuantity;

    const fabricCost =
      totalArea * activeFabric.rate * activeQuality.multiplier;

    const motorCost = motorized ? 4500 * safeQuantity : 0;
    const cassetteCost = cassette ? 750 * safeQuantity : 0;
    const installationCost = installation ? 350 * safeQuantity : 0;

    const subtotal =
      fabricCost + motorCost + cassetteCost + installationCost;

    return {
      areaPerBlind,
      totalArea,
      fabricCost,
      motorCost,
      cassetteCost,
      installationCost,
      subtotal,
    };
  }, [
    width,
    height,
    quantity,
    activeFabric,
    activeQuality,
    motorized,
    cassette,
    installation,
  ]);

  const updateForm = (field, value) => {
    setForm((previous) => ({ ...previous, [field]: value }));
  };

  const resetCalculator = () => {
    setSelectedFabric("standard");
    setQuality("standard");
    setWidth("4");
    setHeight("5");
    setQuantity("1");
    setMotorized(false);
    setCassette(false);
    setInstallation(true);
    setMounting("inside");
    setForm(initialForm);
    setShowEnquiry(false);
  };

  const handleWhatsApp = () => {
    if (!form.name.trim()) {
      alert("Please enter your name.");
      return;
    }

    const cleanPhone = form.phone.replace(/\D/g, "");

    if (cleanPhone.length !== 10) {
      alert("Please enter a valid 10-digit mobile number.");
      return;
    }

    if (!form.city.trim()) {
      alert("Please enter your city.");
      return;
    }

    const message = `
ZEBRA BLINDS ENQUIRY - SIVENTHRA INTERIOR & DECORS

Customer Name: ${form.name}
Phone: ${cleanPhone}
City: ${form.city}

Selected Fabric: ${activeFabric.name}
Quality: ${activeQuality.name}
Width: ${width} ft
Height: ${height} ft
Quantity: ${quantity}
Area per Blind: ${calculation.areaPerBlind.toFixed(2)} sq.ft
Total Area: ${calculation.totalArea.toFixed(2)} sq.ft
Mounting: ${mounting === "inside" ? "Inside Mount" : "Outside Mount"}

Motorized: ${motorized ? "Yes" : "No"}
Cassette: ${cassette ? "Yes" : "No"}
Installation: ${installation ? "Required" : "Not Required"}

Estimated Amount: ${formatPrice(calculation.subtotal)}

Additional Message: ${form.message || "Not provided"}

Please contact me regarding Zebra Blinds.
    `.trim();

    window.open(
      `https://wa.me/6383431936?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <main className="zebra-page">
      <section className="zebra-hero">
        <div className="zebra-hero-content">
          <div className="zebra-hero-copy">
            <div className="zebra-eyebrow">
              <span className="zebra-eyebrow-line" />
              SIVENTHRA INTERIOR & DECORS
            </div>

<h1 className="zebra-hero-title">
  Beautiful light.
  <span className="zebra-hero-title-highlight">
    Perfect privacy.
  </span>
</h1>
            <p className="zebra-hero-description">
              Bring elegance and flexibility to your windows with stylish
              Zebra Blinds. Adjust light, privacy and ambience with a
              beautifully layered design.
            </p>

            <div className="zebra-hero-actions">
  <button
    type="button"
    className="zebra-primary-btn"
    onClick={() =>
      document
        .getElementById("zebra-calculator")
        ?.scrollIntoView({ behavior: "smooth" })
    }
  >
    Calculate Your Price
    <span className="zebra-button-arrow">↗</span>
  </button>

  <button
    type="button"
    className="zebra-secondary-btn"
    onClick={() =>
      document
        .getElementById("zebra-fabrics")
        ?.scrollIntoView({ behavior: "smooth" })
    }
  >
    Explore Fabrics
  </button>
</div>

            <div className="zebra-hero-points">
              <div className="zebra-hero-point">
                <span className="zebra-point-icon">✦</span>
                <span>Modern Design</span>
              </div>
              <div className="zebra-hero-point">
                <span className="zebra-point-icon">◈</span>
                <span>Flexible Light Control</span>
              </div>
              <div className="zebra-hero-point">
                <span className="zebra-point-icon">✓</span>
                <span>Custom Measurements</span>
              </div>
            </div>
          </div>

          <div className="zebra-hero-visual">
            <div className="zebra-hero-image-wrap">
              <img
                className="zebra-hero-image"
                src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1400&q=90"
                alt="Modern living room window blinds"
              />
              <div className="zebra-image-label">
                <span className="zebra-image-label-icon">✦</span>
                <span className="zebra-image-label-text">
                  Designed around your lifestyle
                </span>
              </div>
            </div>
            <div className="zebra-hero-floating">
              <span className="zebra-floating-symbol">◫</span>
              <span className="zebra-floating-title">Two layers.</span>
              <span className="zebra-floating-description">
                One beautiful solution.
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="zebra-benefits">
        <div className="zebra-benefit">
          <span className="zebra-benefit-icon">☼</span>
          <div className="zebra-benefit-copy">
            <h3 className="zebra-benefit-title">Light Control</h3>
            <p className="zebra-benefit-text">
              Adjust light with alternating fabric layers.
            </p>
          </div>
        </div>

        <div className="zebra-benefit">
          <span className="zebra-benefit-icon">◉</span>
          <div className="zebra-benefit-copy">
            <h3 className="zebra-benefit-title">Privacy Control</h3>
            <p className="zebra-benefit-text">
              Choose the privacy level that suits your room.
            </p>
          </div>
        </div>

        <div className="zebra-benefit">
          <span className="zebra-benefit-icon">◇</span>
          <div className="zebra-benefit-copy">
            <h3 className="zebra-benefit-title">Modern Appearance</h3>
            <p className="zebra-benefit-text">
              A clean, layered look for contemporary interiors.
            </p>
          </div>
        </div>

        <div className="zebra-benefit">
          <span className="zebra-benefit-icon">⌂</span>
          <div className="zebra-benefit-copy">
            <h3 className="zebra-benefit-title">Custom Made</h3>
            <p className="zebra-benefit-text">
              Made to suit your window measurements.
            </p>
          </div>
        </div>
      </section>

      <section className="zebra-fabric-section" id="zebra-fabrics">
        <div className="zebra-section-heading">
          <span className="zebra-section-kicker">FABRIC COLLECTION</span>
          <h2 className="zebra-section-title">
            Find the right look for your space
          </h2>
          <p className="zebra-section-description">
            Explore our Zebra Blind fabric choices, from everyday essentials
            to elegant designer finishes.
          </p>
        </div>

        <div className="zebra-fabric-grid">
          {fabricOptions.map((fabric, index) => (
            <button
              type="button"
              className={`zebra-fabric-card ${
                selectedFabric === fabric.id ? "zebra-fabric-active" : ""
              }`}
              key={fabric.id}
              onClick={() => setSelectedFabric(fabric.id)}
            >
              <div className="zebra-fabric-image-wrap">
                <img
                  className="zebra-fabric-image"
                  src={fabric.image}
                  alt={fabric.name}
                  loading="lazy"
                />
                <span className="zebra-fabric-tag">{fabric.tag}</span>
                <span className="zebra-fabric-number">
                  0{index + 1}
                </span>
                <span className="zebra-fabric-check">
                  {selectedFabric === fabric.id ? "✓" : "+"}
                </span>
              </div>
              <div className="zebra-fabric-info">
                <h3 className="zebra-fabric-name">{fabric.name}</h3>
                <p className="zebra-fabric-description">
                  {fabric.description}
                </p>
                <span className="zebra-fabric-rate">
                  Starting from {formatPrice(fabric.rate)} / sq.ft
                </span>
              </div>
            </button>
          ))}
        </div>
      </section>

      <section className="zebra-calculator-section" id="zebra-calculator">
        <div className="zebra-calculator-heading">
          <span className="zebra-section-kicker">CUSTOMISE YOUR BLINDS</span>
          <h2 className="zebra-section-title">
            Let's create your perfect window
          </h2>
          <p className="zebra-section-description">
            Enter your measurements, choose your preferred finish and
            customise your Zebra Blinds.
          </p>
        </div>

        <div className="zebra-calculator-layout">
          <div className="zebra-calculator-main">
            <div className="zebra-step-card">
              <div className="zebra-step-heading">
                <span className="zebra-step-number">01</span>
                <div className="zebra-step-heading-copy">
                  <h3 className="zebra-step-title">Choose your fabric</h3>
                  <p className="zebra-step-description">
                    Select the fabric style for your window.
                  </p>
                </div>
              </div>

              <div className="zebra-selected-fabric">
                <div className="zebra-selected-fabric-info">
                  <span className="zebra-selected-label">SELECTED FABRIC</span>
                  <strong className="zebra-selected-name">
                    {activeFabric.name}
                  </strong>
                </div>
                <span className="zebra-selected-price">
                  {formatPrice(activeFabric.rate)} / sq.ft
                </span>
              </div>

              <div className="zebra-inline-fabric-list">
                {fabricOptions.map((fabric) => (
                  <button
                    type="button"
                    key={fabric.id}
                    className={`zebra-inline-fabric ${
                      selectedFabric === fabric.id
                        ? "zebra-inline-fabric-active"
                        : ""
                    }`}
                    onClick={() => setSelectedFabric(fabric.id)}
                  >
                    <span className="zebra-inline-fabric-dot">
                      {selectedFabric === fabric.id ? "✓" : ""}
                    </span>
                    {fabric.name}
                  </button>
                ))}
              </div>
            </div>

            <div className="zebra-step-card">
              <div className="zebra-step-heading">
                <span className="zebra-step-number">02</span>
                <div className="zebra-step-heading-copy">
                  <h3 className="zebra-step-title">Select quality</h3>
                  <p className="zebra-step-description">
                    Choose the finish level you prefer.
                  </p>
                </div>
              </div>

              <div className="zebra-quality-grid">
                {qualityOptions.map((item) => (
                  <button
                    type="button"
                    key={item.id}
                    className={`zebra-quality-card ${
                      quality === item.id ? "zebra-quality-active" : ""
                    }`}
                    onClick={() => setQuality(item.id)}
                  >
                    <span className="zebra-quality-check">
                      {quality === item.id ? "✓" : "+"}
                    </span>
                    <strong className="zebra-quality-name">
                      {item.name}
                    </strong>
                    <span className="zebra-quality-description">
                      {item.id === "standard"
                        ? "Essential finish"
                        : item.id === "premium"
                          ? "Enhanced finish"
                          : "Exclusive finish"}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <div className="zebra-step-card">
              <div className="zebra-step-heading">
                <span className="zebra-step-number">03</span>
                <div className="zebra-step-heading-copy">
                  <h3 className="zebra-step-title">Enter measurements</h3>
                  <p className="zebra-step-description">
                    Enter the width and height of your window in feet.
                  </p>
                </div>
              </div>

              <div className="zebra-measurement-grid">
                <div className="zebra-field">
                  <label className="zebra-field-label" htmlFor="zebra-width">
                    Width <span>(Feet)</span>
                  </label>
                  <div className="zebra-input-unit">
                    <input
                      className="zebra-field-input"
                      id="zebra-width"
                      type="number"
                      min="0.1"
                      step="0.1"
                      value={width}
                      onChange={(event) => setWidth(event.target.value)}
                    />
                    <span className="zebra-input-suffix">FT</span>
                  </div>
                </div>

                <div className="zebra-field">
                  <label className="zebra-field-label" htmlFor="zebra-height">
                    Height <span>(Feet)</span>
                  </label>
                  <div className="zebra-input-unit">
                    <input
                      className="zebra-field-input"
                      id="zebra-height"
                      type="number"
                      min="0.1"
                      step="0.1"
                      value={height}
                      onChange={(event) => setHeight(event.target.value)}
                    />
                    <span className="zebra-input-suffix">FT</span>
                  </div>
                </div>

                <div className="zebra-field">
                  <label className="zebra-field-label" htmlFor="zebra-quantity">
                    Number of windows
                  </label>
                  <input
                    className="zebra-field-input zebra-quantity-input"
                    id="zebra-quantity"
                    type="number"
                    min="1"
                    step="1"
                    value={quantity}
                    onChange={(event) =>
                      setQuantity(
                        String(Math.max(1, Number(event.target.value) || 1))
                      )
                    }
                  />
                </div>
              </div>

              <div className="zebra-area-result">
                <span className="zebra-area-label">Total measured area</span>
                <strong className="zebra-area-value">
                  {calculation.totalArea.toFixed(2)} sq.ft
                </strong>
              </div>
            </div>

            <div className="zebra-step-card">
              <div className="zebra-step-heading">
                <span className="zebra-step-number">04</span>
                <div className="zebra-step-heading-copy">
                  <h3 className="zebra-step-title">Choose mounting type</h3>
                  <p className="zebra-step-description">
                    Select how you would like your blinds fitted.
                  </p>
                </div>
              </div>

              <div className="zebra-mounting-grid">
                <button
                  type="button"
                  className={`zebra-mounting-card ${
                    mounting === "inside" ? "zebra-mounting-active" : ""
                  }`}
                  onClick={() => setMounting("inside")}
                >
                  <span className="zebra-mounting-icon">▣</span>
                  <strong className="zebra-mounting-name">Inside Mount</strong>
                  <span className="zebra-mounting-description">
                    Fitted within the window frame.
                  </span>
                </button>

                <button
                  type="button"
                  className={`zebra-mounting-card ${
                    mounting === "outside" ? "zebra-mounting-active" : ""
                  }`}
                  onClick={() => setMounting("outside")}
                >
                  <span className="zebra-mounting-icon">▤</span>
                  <strong className="zebra-mounting-name">Outside Mount</strong>
                  <span className="zebra-mounting-description">
                    Fitted above or outside the frame.
                  </span>
                </button>
              </div>
            </div>

            <div className="zebra-step-card">
              <div className="zebra-step-heading">
                <span className="zebra-step-number">05</span>
                <div className="zebra-step-heading-copy">
                  <h3 className="zebra-step-title">Add extra features</h3>
                  <p className="zebra-step-description">
                    Add convenience and finishing options.
                  </p>
                </div>
              </div>

              <div className="zebra-addon-list">
                <label className="zebra-addon-row">
                  <span className="zebra-addon-icon">⚡</span>
                  <span className="zebra-addon-copy">
                    <strong className="zebra-addon-name">
                      Motorised operation
                    </strong>
                    <span className="zebra-addon-description">
                      Convenient motor-controlled operation.
                    </span>
                  </span>
                  <span className="zebra-addon-price">
                    + {formatPrice(4500)} / blind
                  </span>
                  <input
                    className="zebra-addon-checkbox"
                    type="checkbox"
                    checked={motorized}
                    onChange={(event) => setMotorized(event.target.checked)}
                  />
                </label>

                <label className="zebra-addon-row">
                  <span className="zebra-addon-icon">▱</span>
                  <span className="zebra-addon-copy">
                    <strong className="zebra-addon-name">
                      Decorative cassette
                    </strong>
                    <span className="zebra-addon-description">
                      Neat and refined top-cover finish.
                    </span>
                  </span>
                  <span className="zebra-addon-price">
                    + {formatPrice(750)} / blind
                  </span>
                  <input
                    className="zebra-addon-checkbox"
                    type="checkbox"
                    checked={cassette}
                    onChange={(event) => setCassette(event.target.checked)}
                  />
                </label>

                <label className="zebra-addon-row">
                  <span className="zebra-addon-icon">⌂</span>
                  <span className="zebra-addon-copy">
                    <strong className="zebra-addon-name">
                      Professional installation
                    </strong>
                    <span className="zebra-addon-description">
                      Installation support by our team.
                    </span>
                  </span>
                  <span className="zebra-addon-price">
                    + {formatPrice(350)} / blind
                  </span>
                  <input
                    className="zebra-addon-checkbox"
                    type="checkbox"
                    checked={installation}
                    onChange={(event) => setInstallation(event.target.checked)}
                  />
                </label>
              </div>
            </div>

            <div className="zebra-step-card">
              <div className="zebra-step-heading">
                <span className="zebra-step-number">06</span>
                <div className="zebra-step-heading-copy">
                  <h3 className="zebra-step-title">Your contact details</h3>
                  <p className="zebra-step-description">
                    Share your details to receive a personalised quotation.
                  </p>
                </div>
              </div>

              <div className="zebra-contact-grid">
                <div className="zebra-field">
                  <label className="zebra-field-label" htmlFor="zebra-name">
                    Your name
                  </label>
                  <input
                    className="zebra-field-input"
                    id="zebra-name"
                    type="text"
                    placeholder="Enter your name"
                    value={form.name}
                    onChange={(event) =>
                      updateForm("name", event.target.value)
                    }
                  />
                </div>

                <div className="zebra-field">
                  <label className="zebra-field-label" htmlFor="zebra-phone">
                    Mobile number
                  </label>
                  <input
                    className="zebra-field-input"
                    id="zebra-phone"
                    type="tel"
                    maxLength="10"
                    placeholder="10-digit mobile number"
                    value={form.phone}
                    onChange={(event) =>
                      updateForm(
                        "phone",
                        event.target.value.replace(/\D/g, "").slice(0, 10)
                      )
                    }
                  />
                </div>

                <div className="zebra-field zebra-field-full">
                  <label className="zebra-field-label" htmlFor="zebra-city">
                    City / Location
                  </label>
                  <input
                    className="zebra-field-input"
                    id="zebra-city"
                    type="text"
                    placeholder="Enter your city or area"
                    value={form.city}
                    onChange={(event) =>
                      updateForm("city", event.target.value)
                    }
                  />
                </div>

                <div className="zebra-field zebra-field-full">
                  <label className="zebra-field-label" htmlFor="zebra-message">
                    Additional requirements
                  </label>
                  <textarea
                    className="zebra-field-textarea"
                    id="zebra-message"
                    rows="4"
                    placeholder="Tell us about your window or design requirements..."
                    value={form.message}
                    onChange={(event) =>
                      updateForm("message", event.target.value)
                    }
                  />
                </div>
              </div>
            </div>
          </div>

          <aside className="zebra-summary-card">
            <div className="zebra-summary-top">
              <span className="zebra-summary-kicker">YOUR CONFIGURATION</span>
              <h3 className="zebra-summary-title">Price summary</h3>
              <p className="zebra-summary-description">
                Your estimated Zebra Blinds configuration.
              </p>
            </div>

            <div className="zebra-summary-product">
              <img
                className="zebra-summary-image"
                src={activeFabric.image}
                alt={activeFabric.name}
              />
              <div className="zebra-summary-product-copy">
                <strong className="zebra-summary-product-name">
                  Zebra Blinds
                </strong>
                <span className="zebra-summary-product-detail">
                  {activeFabric.name}
                </span>
              </div>
            </div>

            <div className="zebra-summary-details">
              <div className="zebra-summary-line">
                <span>Quality</span>
                <strong>{activeQuality.name}</strong>
              </div>
              <div className="zebra-summary-line">
                <span>Dimensions</span>
                <strong>
                  {width || 0} × {height || 0} ft
                </strong>
              </div>
              <div className="zebra-summary-line">
                <span>Quantity</span>
                <strong>{quantity}</strong>
              </div>
              <div className="zebra-summary-line">
                <span>Total area</span>
                <strong>{calculation.totalArea.toFixed(2)} sq.ft</strong>
              </div>
              <div className="zebra-summary-line">
                <span>Fabric amount</span>
                <strong>{formatPrice(calculation.fabricCost)}</strong>
              </div>
              {motorized && (
                <div className="zebra-summary-line">
                  <span>Motorisation</span>
                  <strong>{formatPrice(calculation.motorCost)}</strong>
                </div>
              )}
              {cassette && (
                <div className="zebra-summary-line">
                  <span>Cassette</span>
                  <strong>{formatPrice(calculation.cassetteCost)}</strong>
                </div>
              )}
              {installation && (
                <div className="zebra-summary-line">
                  <span>Installation</span>
                  <strong>{formatPrice(calculation.installationCost)}</strong>
                </div>
              )}
            </div>

            <div className="zebra-summary-total">
              <span className="zebra-total-label">Estimated total</span>
              <strong className="zebra-total-price">
                {formatPrice(calculation.subtotal)}
              </strong>
              <span className="zebra-total-note">
                Final price will be confirmed after measurement and site
                assessment.
              </span>
            </div>

            <button
              type="button"
              className="zebra-summary-submit"
              onClick={handleWhatsApp}
            >
              Send Enquiry on WhatsApp <span>↗</span>
            </button>

            <button
              type="button"
              className="zebra-summary-reset"
              onClick={resetCalculator}
            >
              ↺ Reset Configuration
            </button>

            <div className="zebra-summary-trust">
              <span className="zebra-trust-icon">✓</span>
              <span>Custom sizing and personalised support</span>
            </div>
          </aside>
        </div>
      </section>

      <section className="zebra-cta">
        <div className="zebra-cta-content">
          <span className="zebra-section-kicker">SIVENTHRA INTERIOR & DECORS</span>
          <h2 className="zebra-cta-title">
            Give your windows a beautiful new look.
          </h2>
          <p className="zebra-cta-description">
            From simple designs to premium finishes, let's find the right
            Zebra Blinds for your space.
          </p>
         <button
  type="button"
  className="zebra-cta-button"
  onClick={() =>
    document
      .getElementById("zebra-calculator")
      ?.scrollIntoView({ behavior: "smooth" })
  }
>
  Customise Your Blinds
  <span className="zebra-button-arrow">↗</span>
</button>
        </div>
      </section>
    </main>
  );
}

export default ZebraBlinds;
