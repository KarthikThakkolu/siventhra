
import React, { useMemo, useState } from "react";
import "./RollerBlinds.css";

const fabricOptions = [
  {
    name: "Sunscreen Fabric",
    description: "Reduces glare while allowing natural light.",
    rate: 150,
    image:
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=700",
  },
  {
    name: "Blackout Fabric",
    description: "Blocks outside light for privacy and comfort.",
    rate: 190,
    image:
      "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=700",
  },
  {
    name: "Light Filtering Fabric",
    description: "Soft daylight with improved privacy.",
    rate: 170,
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=700",
  },
];

const qualityOptions = [
  { name: "Budget", multiplier: 1, description: "Practical and affordable" },
  { name: "Premium", multiplier: 1.25, description: "Enhanced finish and quality" },
  { name: "Luxury", multiplier: 1.55, description: "Elevated look and finish" },
];

const districtTransport = {
  Nellore: 200,
  Tirupati: 350,
  Chittoor: 450,
  Kadapa: 450,
  Anantapur: 550,
  Kurnool: 550,
  Prakasam: 350,
  Guntur: 500,
  Bapatla: 450,
  Palnadu: 500,
  Krishna: 550,
  NTR: 550,
  Eluru: 650,
  "West Godavari": 650,
  "East Godavari": 750,
  Kakinada: 750,
  Konaseema: 750,
  Visakhapatnam: 900,
  Anakapalli: 900,
  Vizianagaram: 950,
  Srikakulam: 1100,
  Manyam: 1100,
  Alluri: 1100,
  "Sri Sathya Sai": 600,
  Nandyal: 600,
  "YSR Kadapa": 450,
  Hyderabad: 900,
  Rangareddy: 950,
  Medchal: 950,
  Sangareddy: 1100,
  Nalgonda: 1000,
  Warangal: 1100,
  Hanamkonda: 1100,
  Karimnagar: 1200,
  Khammam: 1200,
  Nizamabad: 1300,
  Adilabad: 1500,
  Mahabubnagar: 1100,
  Siddipet: 1200,
  Suryapet: 1100,
  Jagtial: 1300,
  Mancherial: 1500,
  "Other Location": 1500,
};

function RollerBlinds() {
  const [widthFeet, setWidthFeet] = useState("4");
  const [widthInches, setWidthInches] = useState("0");
  const [heightFeet, setHeightFeet] = useState("5");
  const [heightInches, setHeightInches] = useState("0");
  const [quantity, setQuantity] = useState("1");

  const [fabric, setFabric] = useState("Sunscreen Fabric");
  const [quality, setQuality] = useState("Premium");
  const [operation, setOperation] = useState("Chain Operated");
  const [mounting, setMounting] = useState("Inside Mount");
  const [cassette, setCassette] = useState(false);
  const [installation, setInstallation] = useState(true);
  const [district, setDistrict] = useState("Nellore");

  const selectedFabric = fabricOptions.find(
    (item) => item.name === fabric
  );

  const selectedQuality = qualityOptions.find(
    (item) => item.name === quality
  );

  const width =
    Math.max(0, Number(widthFeet) || 0) +
    Math.min(11, Math.max(0, Number(widthInches) || 0)) / 12;

  const height =
    Math.max(0, Number(heightFeet) || 0) +
    Math.min(11, Math.max(0, Number(heightInches) || 0)) / 12;

  const area = width * height;

  const calculation = useMemo(() => {
    const safeQuantity = Math.max(1, Math.floor(Number(quantity) || 1));
    const rate =
      (selectedFabric?.rate || 0) *
      (selectedQuality?.multiplier || 1);

    const materialCost = area * rate * safeQuantity;
    const operationCost =
      operation === "Motorized" ? 4500 * safeQuantity : 0;
    const cassetteCost = cassette ? 650 * safeQuantity : 0;
    const mountingCost =
      mounting === "Outside Mount" ? 150 * safeQuantity : 0;
    const installationCost = installation ? 500 : 0;
    const transportCost = districtTransport[district] || 1500;

    const total =
      materialCost +
      operationCost +
      cassetteCost +
      mountingCost +
      installationCost +
      transportCost;

    return {
      safeQuantity,
      rate,
      materialCost,
      operationCost,
      cassetteCost,
      mountingCost,
      installationCost,
      transportCost,
      total,
    };
  }, [
    area,
    quantity,
    selectedFabric,
    selectedQuality,
    operation,
    cassette,
    mounting,
    installation,
    district,
  ]);

  const formatPrice = (value) =>
    `₹${Math.round(value).toLocaleString("en-IN")}`;

  const sendWhatsAppEnquiry = () => {
    if (width <= 0 || height <= 0 || Number(quantity) < 1) {
      window.alert("Please enter valid blind measurements and quantity.");
      return;
    }

    const message = `
Hello Siventhra Interior & Decors,

I am interested in Roller Blinds.

Measurements:
Width: ${widthFeet} ft ${widthInches} in
Height: ${heightFeet} ft ${heightInches} in

Area per blind: ${area.toFixed(2)} sq.ft.
Quantity: ${calculation.safeQuantity}

Fabric: ${fabric}
Quality: ${quality}
Operation: ${operation}
Mounting: ${mounting}
Cassette: ${cassette ? "Yes" : "No"}
Installation: ${installation ? "Required" : "Not Required"}
Location: ${district}

Estimated Total: ${formatPrice(calculation.total)}

Please contact me with the final quotation.
`;

    const whatsappUrl = `https://wa.me/916383431936?text=${encodeURIComponent(
      message
    )}`;

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  const resetCalculator = () => {
    setWidthFeet("4");
    setWidthInches("0");
    setHeightFeet("5");
    setHeightInches("0");
    setQuantity("1");
    setFabric("Sunscreen Fabric");
    setQuality("Premium");
    setOperation("Chain Operated");
    setMounting("Inside Mount");
    setCassette(false);
    setInstallation(true);
    setDistrict("Nellore");
  };

  return (
    <main className="roller-page">
      <section className="roller-hero">
        <div className="roller-hero-content">
          <div className="roller-eyebrow">
            SIVENTHRA INTERIOR & DECORS
          </div>

          <h1 className="roller-hero-title">
            Roller Blinds
            <span className="roller-hero-title-accent">
              {" "}Made for Modern Living
            </span>
          </h1>

          <p className="roller-hero-description">
            Discover elegant window coverings with practical light
            control, privacy and a clean modern finish. Choose your
            fabric, enter your measurements and calculate your
            estimated price instantly.
          </p>

          <div className="roller-hero-points">
            <span className="roller-hero-point">Custom Measurements</span>
            <span className="roller-hero-point">Premium Fabrics</span>
            <span className="roller-hero-point">Professional Installation</span>
          </div>

          <a href="#roller-calculator" className="roller-hero-button">
            Calculate Your Price
          </a>
        </div>

        <div className="roller-hero-image-wrap">
          <img
            className="roller-hero-image"
            src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=1200"
            alt="Modern interior with elegant window blinds"
          />

          <div className="roller-image-caption">
            <span className="roller-caption-small">
              DESIGNED FOR YOUR SPACE
            </span>
            <span className="roller-caption-large">
              Light. Privacy. Style.
            </span>
          </div>
        </div>
      </section>

      <section className="roller-benefits">
        <div className="roller-benefit">
          <span className="roller-benefit-icon">✦</span>
          <div className="roller-benefit-text">
            <strong className="roller-benefit-title">Custom Fit</strong>
            <span className="roller-benefit-description">
              Made to your measurements
            </span>
          </div>
        </div>

        <div className="roller-benefit">
          <span className="roller-benefit-icon">◈</span>
          <div className="roller-benefit-text">
            <strong className="roller-benefit-title">Fabric Choices</strong>
            <span className="roller-benefit-description">
              Options for every room
            </span>
          </div>
        </div>

        <div className="roller-benefit">
          <span className="roller-benefit-icon">✓</span>
          <div className="roller-benefit-text">
            <strong className="roller-benefit-title">Expert Support</strong>
            <span className="roller-benefit-description">
              Guidance from selection to fitting
            </span>
          </div>
        </div>
      </section>

      <section className="roller-calculator-section" id="roller-calculator">
        <div className="roller-section-heading">
          <span className="roller-section-kicker">
            PERSONALISE YOUR BLINDS
          </span>
          <h2 className="roller-section-title">
            Build Your Roller Blinds
          </h2>
          <p className="roller-section-description">
            Select your requirements below to see an estimated quotation.
          </p>
        </div>

        <div className="roller-calculator-layout">
          <div className="roller-form-panel">
            <section className="roller-form-section">
              <div className="roller-step-heading">
                <span className="roller-step-number">01</span>
                <div className="roller-step-copy">
                  <h3 className="roller-step-title">Enter Measurements</h3>
                  <p className="roller-step-description">
                    Provide the size of one window.
                  </p>
                </div>
              </div>

              <div className="roller-measurement-grid">
                <div className="roller-field">
                  <label className="roller-label" htmlFor="roller-width-feet">
                    Width
                  </label>
                  <div className="roller-input-pair">
                    <div className="roller-input-unit">
                      <input
                        id="roller-width-feet"
                        className="roller-input"
                        type="number"
                        min="0"
                        value={widthFeet}
                        onChange={(event) => setWidthFeet(event.target.value)}
                      />
                      <span className="roller-input-suffix">Feet</span>
                    </div>
                    <div className="roller-input-unit">
                      <input
                        id="roller-width-inches"
                        className="roller-input"
                        type="number"
                        min="0"
                        max="11"
                        value={widthInches}
                        onChange={(event) => setWidthInches(event.target.value)}
                      />
                      <span className="roller-input-suffix">Inches</span>
                    </div>
                  </div>
                </div>

                <div className="roller-field">
                  <label className="roller-label" htmlFor="roller-height-feet">
                    Height
                  </label>
                  <div className="roller-input-pair">
                    <div className="roller-input-unit">
                      <input
                        id="roller-height-feet"
                        className="roller-input"
                        type="number"
                        min="0"
                        value={heightFeet}
                        onChange={(event) => setHeightFeet(event.target.value)}
                      />
                      <span className="roller-input-suffix">Feet</span>
                    </div>
                    <div className="roller-input-unit">
                      <input
                        id="roller-height-inches"
                        className="roller-input"
                        type="number"
                        min="0"
                        max="11"
                        value={heightInches}
                        onChange={(event) => setHeightInches(event.target.value)}
                      />
                      <span className="roller-input-suffix">Inches</span>
                    </div>
                  </div>
                </div>

                <div className="roller-field roller-quantity-field">
                  <label className="roller-label" htmlFor="roller-quantity">
                    Number of Blinds
                  </label>
                  <input
                    id="roller-quantity"
                    className="roller-input roller-quantity-input"
                    type="number"
                    min="1"
                    step="1"
                    value={quantity}
                    onChange={(event) => setQuantity(event.target.value)}
                  />
                </div>
              </div>

              <div className="roller-area-display">
                <span className="roller-area-label">Area per blind</span>
                <strong className="roller-area-value">
                  {area.toFixed(2)} sq.ft.
                </strong>
              </div>
            </section>

            <section className="roller-form-section">
              <div className="roller-step-heading">
                <span className="roller-step-number">02</span>
                <div className="roller-step-copy">
                  <h3 className="roller-step-title">Choose Your Fabric</h3>
                  <p className="roller-step-description">
                    Select the fabric that suits your room.
                  </p>
                </div>
              </div>

              <div className="roller-fabric-grid">
                {fabricOptions.map((item) => (
                  <button
                    type="button"
                    key={item.name}
                    className={`roller-fabric-card ${
                      fabric === item.name ? "roller-fabric-active" : ""
                    }`}
                    onClick={() => setFabric(item.name)}
                  >
                    <img
                      className="roller-fabric-image"
                      src={item.image}
                      alt={item.name}
                    />
                    <span className="roller-fabric-name">{item.name}</span>
                    <span className="roller-fabric-description">
                      {item.description}
                    </span>
                    <span className="roller-fabric-rate">
                      From {formatPrice(item.rate)} / sq.ft.
                    </span>
                    <span className="roller-fabric-select">
                      {fabric === item.name ? "Selected ✓" : "Select Fabric"}
                    </span>
                  </button>
                ))}
              </div>
            </section>

            <section className="roller-form-section">
              <div className="roller-step-heading">
                <span className="roller-step-number">03</span>
                <div className="roller-step-copy">
                  <h3 className="roller-step-title">Choose Quality</h3>
                  <p className="roller-step-description">
                    Select your preferred finish and price range.
                  </p>
                </div>
              </div>

              <div className="roller-choice-grid">
                {qualityOptions.map((item) => (
                  <button
                    type="button"
                    key={item.name}
                    className={`roller-choice-card ${
                      quality === item.name ? "roller-choice-active" : ""
                    }`}
                    onClick={() => setQuality(item.name)}
                  >
                    <strong className="roller-choice-title">
                      {item.name}
                    </strong>
                    <span className="roller-choice-description">
                      {item.description}
                    </span>
                    {quality === item.name && (
                      <span className="roller-choice-check">✓ Selected</span>
                    )}
                  </button>
                ))}
              </div>
            </section>

            <section className="roller-form-section">
              <div className="roller-step-heading">
                <span className="roller-step-number">04</span>
                <div className="roller-step-copy">
                  <h3 className="roller-step-title">Operating Mechanism</h3>
                  <p className="roller-step-description">
                    Choose how you want to operate your blinds.
                  </p>
                </div>
              </div>

              <div className="roller-choice-grid roller-two-choice">
                <button
                  type="button"
                  className={`roller-choice-card ${
                    operation === "Chain Operated" ? "roller-choice-active" : ""
                  }`}
                  onClick={() => setOperation("Chain Operated")}
                >
                  <strong className="roller-choice-title">Chain Operated</strong>
                  <span className="roller-choice-description">
                    Simple and convenient manual operation.
                  </span>
                  <small className="roller-choice-extra">No motor charge</small>
                </button>

                <button
                  type="button"
                  className={`roller-choice-card ${
                    operation === "Motorized" ? "roller-choice-active" : ""
                  }`}
                  onClick={() => setOperation("Motorized")}
                >
                  <strong className="roller-choice-title">Motorized</strong>
                  <span className="roller-choice-description">
                    Convenient powered operation.
                  </span>
                  <small className="roller-choice-extra">
                    Additional ₹4,500 per blind
                  </small>
                </button>
              </div>
            </section>

            <section className="roller-form-section">
              <div className="roller-step-heading">
                <span className="roller-step-number">05</span>
                <div className="roller-step-copy">
                  <h3 className="roller-step-title">Mounting & Accessories</h3>
                  <p className="roller-step-description">
                    Choose the finishing details.
                  </p>
                </div>
              </div>

              <div className="roller-field">
                <label className="roller-label">Mounting Type</label>
                <div className="roller-choice-grid roller-two-choice">
                  <button
                    type="button"
                    className={`roller-choice-card ${
                      mounting === "Inside Mount" ? "roller-choice-active" : ""
                    }`}
                    onClick={() => setMounting("Inside Mount")}
                  >
                    <strong className="roller-choice-title">Inside Mount</strong>
                    <span className="roller-choice-description">
                      Fitted within the window frame.
                    </span>
                  </button>

                  <button
                    type="button"
                    className={`roller-choice-card ${
                      mounting === "Outside Mount" ? "roller-choice-active" : ""
                    }`}
                    onClick={() => setMounting("Outside Mount")}
                  >
                    <strong className="roller-choice-title">Outside Mount</strong>
                    <span className="roller-choice-description">
                      Fitted outside the window frame.
                    </span>
                  </button>
                </div>
              </div>

              <label className="roller-toggle-row">
                <span className="roller-toggle-copy">
                  <strong className="roller-toggle-title">
                    Decorative Cassette / Fascia
                  </strong>
                  <small className="roller-toggle-description">
                    Conceals the top roller mechanism.
                  </small>
                </span>
                <input
                  className="roller-checkbox"
                  type="checkbox"
                  checked={cassette}
                  onChange={(event) => setCassette(event.target.checked)}
                />
              </label>

              <label className="roller-toggle-row">
                <span className="roller-toggle-copy">
                  <strong className="roller-toggle-title">
                    Professional Installation
                  </strong>
                  <small className="roller-toggle-description">
                    Include installation in the estimate.
                  </small>
                </span>
                <input
                  className="roller-checkbox"
                  type="checkbox"
                  checked={installation}
                  onChange={(event) => setInstallation(event.target.checked)}
                />
              </label>
            </section>

            <section className="roller-form-section">
              <div className="roller-step-heading">
                <span className="roller-step-number">06</span>
                <div className="roller-step-copy">
                  <h3 className="roller-step-title">Delivery Location</h3>
                  <p className="roller-step-description">
                    Select your district for estimated transportation.
                  </p>
                </div>
              </div>

              <div className="roller-field">
                <label className="roller-label" htmlFor="roller-district">
                  District / Location
                </label>
                <select
                  id="roller-district"
                  className="roller-select"
                  value={district}
                  onChange={(event) => setDistrict(event.target.value)}
                >
                  {Object.keys(districtTransport)
                    .sort((a, b) => a.localeCompare(b))
                    .map((name) => (
                      <option key={name} value={name}>
                        {name}
                      </option>
                    ))}
                </select>
              </div>
            </section>
          </div>

          <aside className="roller-summary-panel">
            <div className="roller-summary-top">
              <span className="roller-summary-kicker">YOUR ESTIMATE</span>
              <h3 className="roller-summary-title">Price Summary</h3>
              <p className="roller-summary-description">
                Based on the options you selected.
              </p>
            </div>

            <div className="roller-summary-area">
              <span className="roller-summary-area-label">Total Area</span>
              <strong className="roller-summary-area-value">
                {(area * calculation.safeQuantity).toFixed(2)} sq.ft.
              </strong>
            </div>

            <div className="roller-summary-list">
              <div className="roller-summary-row">
                <span className="roller-summary-label">Fabric & material</span>
                <strong className="roller-summary-value">
                  {formatPrice(calculation.materialCost)}
                </strong>
              </div>
              <div className="roller-summary-row">
                <span className="roller-summary-label">Motorisation</span>
                <strong className="roller-summary-value">
                  {formatPrice(calculation.operationCost)}
                </strong>
              </div>
              <div className="roller-summary-row">
                <span className="roller-summary-label">Cassette / fascia</span>
                <strong className="roller-summary-value">
                  {formatPrice(calculation.cassetteCost)}
                </strong>
              </div>
              <div className="roller-summary-row">
                <span className="roller-summary-label">Outside mounting</span>
                <strong className="roller-summary-value">
                  {formatPrice(calculation.mountingCost)}
                </strong>
              </div>
              <div className="roller-summary-row">
                <span className="roller-summary-label">Installation</span>
                <strong className="roller-summary-value">
                  {formatPrice(calculation.installationCost)}
                </strong>
              </div>
              <div className="roller-summary-row">
                <span className="roller-summary-label">Transportation</span>
                <strong className="roller-summary-value">
                  {formatPrice(calculation.transportCost)}
                </strong>
              </div>
            </div>

            <div className="roller-summary-total">
              <span className="roller-total-label">Estimated Total</span>
              <strong className="roller-total-value">
                {formatPrice(calculation.total)}
              </strong>
              <small className="roller-total-note">
                Final price may vary after site measurement.
              </small>
            </div>

            <button
              type="button"
              className="roller-whatsapp-button"
              onClick={sendWhatsAppEnquiry}
            >
              Request Quote on WhatsApp
            </button>

            <button
              type="button"
              className="roller-reset-button"
              onClick={resetCalculator}
            >
              Reset Calculator
            </button>

            <div className="roller-summary-note">
              <span className="roller-note-icon">i</span>
              <p className="roller-note-description">
                This is an indicative estimate, not a final quotation.
                Our team will confirm the exact price after checking
                measurements, fabric availability and site conditions.
              </p>
            </div>
          </aside>
        </div>
      </section>

      <section className="roller-bottom-cta">
        <div className="roller-bottom-content">
          <span className="roller-section-kicker">
            SIVENTHRA INTERIOR & DECORS
          </span>
          <h2 className="roller-bottom-title">
            Let's Create a Better Window Experience.
          </h2>
          <p className="roller-bottom-description">
            From fabric selection to final installation, our team
            helps you find the right roller blinds for your space.
          </p>
          <a
            className="roller-bottom-button"
            href="https://wa.me/916383431936"
            target="_blank"
            rel="noreferrer"
          >
            Talk to Our Team
          </a>
        </div>
      </section>
    </main>
  );
}

export default RollerBlinds;
