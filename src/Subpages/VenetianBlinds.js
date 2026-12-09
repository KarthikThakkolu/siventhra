
import React, { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./VenetianBlinds.css";

const materialOptions = [
  {
    name: "Aluminium Venetian",
    rate: 180,
    description: "Lightweight, durable and ideal for modern interiors.",
    tag: "Popular",
  },
  {
    name: "Faux Wood Venetian",
    rate: 420,
    description: "Elegant wood appearance with moisture resistance.",
    tag: "Premium",
  },
  {
    name: "Natural Wood Venetian",
    rate: 650,
    description: "Natural wooden texture for sophisticated interiors.",
    tag: "Luxury",
  },
];

const qualityOptions = [
  { name: "Standard", multiplier: 1 },
  { name: "Premium", multiplier: 1.2 },
  { name: "Luxury", multiplier: 1.4 },
];

const slatOptions = ["16 mm", "25 mm", "35 mm", "50 mm"];

const colourOptions = [
  "White",
  "Ivory",
  "Grey",
  "Black",
  "Silver",
  "Walnut",
  "Oak",
  "Custom Colour",
];

const finishOptions = [
  "Matte",
  "Glossy",
  "Wood Grain",
  "Metallic",
];

const operationOptions = [
  "Manual Cord Control",
  "Wand Control",
  "Motorized Operation",
];

const mountingOptions = [
  "Inside Mount",
  "Outside Mount",
];

const initialWindows = [
  { id: 1, width: "", height: "", quantity: 1 },
];

function VenetianBlinds() {
  const navigate = useNavigate();

  const [material, setMaterial] = useState("Aluminium Venetian");
  const [quality, setQuality] = useState("Standard");
  const [slatSize, setSlatSize] = useState("25 mm");
  const [colour, setColour] = useState("White");
  const [finish, setFinish] = useState("Matte");
  const [operation, setOperation] = useState("Manual Cord Control");
  const [mounting, setMounting] = useState("Inside Mount");

  const [windows, setWindows] = useState(initialWindows);

  const [valance, setValance] = useState(false);
  const [installation, setInstallation] = useState(false);
  const [motor, setMotor] = useState(false);

  const [customerName, setCustomerName] = useState("");
  const [phone, setPhone] = useState("");
  const [location, setLocation] = useState("");
  const [notes, setNotes] = useState("");

  const selectedMaterial = materialOptions.find(
    (item) => item.name === material
  );

  const selectedQuality = qualityOptions.find(
    (item) => item.name === quality
  );

  const addWindow = () => {
    setWindows((previous) => [
      ...previous,
      {
        id: Date.now(),
        width: "",
        height: "",
        quantity: 1,
      },
    ]);
  };

  const removeWindow = (id) => {
    if (windows.length === 1) return;

    setWindows((previous) =>
      previous.filter((window) => window.id !== id)
    );
  };

  const updateWindow = (id, field, value) => {
    setWindows((previous) =>
      previous.map((window) =>
        window.id === id
          ? { ...window, [field]: value }
          : window
      )
    );
  };

  const calculations = useMemo(() => {
    const rate = selectedMaterial.rate * selectedQuality.multiplier;

    const windowDetails = windows.map((window) => {
      const width = Math.max(0, Number(window.width) || 0);
      const height = Math.max(0, Number(window.height) || 0);
      const quantity = Math.max(
        1,
        Number(window.quantity) || 1
      );

      const area = (width * height * quantity) / 144;

      return {
        ...window,
        area,
        amount: area * rate,
      };
    });

    const totalArea = windowDetails.reduce(
      (total, window) => total + window.area,
      0
    );

    const materialAmount = windowDetails.reduce(
      (total, window) => total + window.amount,
      0
    );

    const addons =
      (valance ? 350 * windows.length : 0) +
      (installation ? 500 * windows.length : 0) +
      (motor ? 2500 * windows.length : 0);

    const total = materialAmount + addons;

    return {
      rate,
      windowDetails,
      totalArea,
      materialAmount,
      addons,
      total,
    };
  }, [
    windows,
    selectedMaterial,
    selectedQuality,
    valance,
    installation,
    motor,
  ]);

  const formatPrice = (amount) =>
    `₹${Math.round(amount).toLocaleString("en-IN")}`;

  const resetCalculator = () => {
    setMaterial("Aluminium Venetian");
    setQuality("Standard");
    setSlatSize("25 mm");
    setColour("White");
    setFinish("Matte");
    setOperation("Manual Cord Control");
    setMounting("Inside Mount");
    setWindows(initialWindows);
    setValance(false);
    setInstallation(false);
    setMotor(false);
    setCustomerName("");
    setPhone("");
    setLocation("");
    setNotes("");
  };

  const sendWhatsApp = () => {
    if (!customerName.trim()) {
      alert("Please enter your name.");
      return;
    }

    if (!phone.trim()) {
      alert("Please enter your mobile number.");
      return;
    }

    const windowMessage = calculations.windowDetails
      .map(
        (window, index) =>
          `Window ${index + 1}: ${window.width || 0}" x ${
            window.height || 0
          }", Quantity: ${window.quantity}, Area: ${window.area.toFixed(
            2
          )} sq.ft`
      )
      .join("\n");

    const message = `
*SIVENTHRA INTERIOR AND DECORS*
VENETIAN BLINDS ENQUIRY

Customer: ${customerName}
Mobile: ${phone}
Location: ${location || "Not provided"}

MATERIAL DETAILS
Material: ${material}
Quality: ${quality}
Slat Size: ${slatSize}
Colour: ${colour}
Finish: ${finish}
Operation: ${operation}
Mounting: ${mounting}

WINDOW MEASUREMENTS
${windowMessage}

TOTAL AREA: ${calculations.totalArea.toFixed(2)} sq.ft

ADDITIONAL OPTIONS
Valance: ${valance ? "Yes" : "No"}
Installation: ${installation ? "Yes" : "No"}
Motor Upgrade: ${motor ? "Yes" : "No"}

ESTIMATED TOTAL: ${formatPrice(calculations.total)}

Additional Notes: ${notes || "None"}

Please contact me with the final quotation.
Creative Spaces, Happy Faces.
`;

    window.open(
      `https://wa.me/916383431936?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <div className="venetian-page">

      <section className="venetian-hero">
        <div className="venetian-hero-content">
          <div className="venetian-hero-label">
            PREMIUM WINDOW COLLECTION
          </div>

          <div className="venetian-hero-title">
            Venetian Blinds
            <span className="venetian-title-accent">.</span>
          </div>

          <div className="venetian-hero-description">
            Experience the perfect balance of privacy, natural
            light and timeless elegance. Discover beautifully
            crafted Venetian blinds for your home and workspace.
          </div>

          <div className="venetian-hero-actions">
            <button
              className="venetian-primary-button"
              onClick={() =>
                document
                  .getElementById("venetian-calculator")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
            >
              Calculate Your Price
            </button>

            <button
              className="venetian-secondary-button"
              onClick={() => navigate("/contact")}
            >
              Contact Us →
            </button>
          </div>

          <div className="venetian-hero-points">
            <div className="venetian-hero-point">
              <span className="venetian-point-icon">✓</span>
              Custom Measurements
            </div>

            <div className="venetian-hero-point">
              <span className="venetian-point-icon">✓</span>
              Premium Materials
            </div>

            <div className="venetian-hero-point">
              <span className="venetian-point-icon">✓</span>
              Professional Installation
            </div>
          </div>
        </div>

        <div className="venetian-hero-image">
          <div className="venetian-image-overlay">
            <div className="venetian-image-caption">
              <span>REFINED WINDOW LIVING</span>
              <div>Control light. Create comfort.</div>
            </div>
          </div>
        </div>
      </section>

      <section className="venetian-intro">
        <div className="venetian-section-heading">
          <div className="venetian-eyebrow">
            ELEGANCE MEETS FUNCTIONALITY
          </div>

          <div className="venetian-section-title">
            Designed Around Your Lifestyle
          </div>

          <div className="venetian-section-description">
            Venetian blinds feature adjustable horizontal slats
            that allow you to control light, privacy and ventilation
            with effortless precision.
          </div>
        </div>

        <div className="venetian-benefits-grid">
          {[
            {
              icon: "☀",
              title: "Light Control",
              description:
                "Adjust the slats to manage sunlight and brightness.",
            },
            {
              icon: "◈",
              title: "Privacy Control",
              description:
                "Enjoy privacy while maintaining comfortable lighting.",
            },
            {
              icon: "✧",
              title: "Modern Appearance",
              description:
                "A clean and elegant finish for every interior.",
            },
            {
              icon: "⌂",
              title: "Easy Maintenance",
              description:
                "Simple cleaning and convenient everyday operation.",
            },
          ].map((item) => (
            <div className="venetian-benefit-card" key={item.title}>
              <div className="venetian-benefit-icon">
                {item.icon}
              </div>

              <div className="venetian-benefit-title">
                {item.title}
              </div>

              <div className="venetian-benefit-description">
                {item.description}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="venetian-material-section">
        <div className="venetian-section-heading">
          <div className="venetian-eyebrow">
            SELECT YOUR MATERIAL
          </div>

          <div className="venetian-section-title">
            Materials That Define Your Space
          </div>

          <div className="venetian-section-description">
            Choose the material that matches your interiors,
            performance requirements and budget.
          </div>
        </div>

        <div className="venetian-material-grid">
          <div className="venetian-material-card">
            <div className="venetian-material-image venetian-aluminium-image" />

            <div className="venetian-material-content">
              <div className="venetian-material-tag">POPULAR CHOICE</div>
              <div className="venetian-material-title">
                Aluminium Venetian
              </div>
              <div className="venetian-material-description">
                Lightweight slats with a contemporary metallic finish.
                Suitable for homes, offices and commercial spaces.
              </div>
              <div className="venetian-material-price">
                Starting ₹180 <span>/ sq.ft</span>
              </div>
            </div>
          </div>

          <div className="venetian-material-card">
            <div className="venetian-material-image venetian-fauxwood-image" />

            <div className="venetian-material-content">
              <div className="venetian-material-tag">PREMIUM CHOICE</div>
              <div className="venetian-material-title">
                Faux Wood Venetian
              </div>
              <div className="venetian-material-description">
                A beautiful wood-inspired finish with practical
                moisture-resistant material options.
              </div>
              <div className="venetian-material-price">
                Starting ₹420 <span>/ sq.ft</span>
              </div>
            </div>
          </div>

          <div className="venetian-material-card">
            <div className="venetian-material-image venetian-naturalwood-image" />

            <div className="venetian-material-content">
              <div className="venetian-material-tag">LUXURY CHOICE</div>
              <div className="venetian-material-title">
                Natural Wood Venetian
              </div>
              <div className="venetian-material-description">
                Genuine wooden slats with beautiful natural grain
                patterns and a sophisticated appearance.
              </div>
              <div className="venetian-material-price">
                Starting ₹650 <span>/ sq.ft</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        className="venetian-calculator-section"
        id="venetian-calculator"
      >
        <div className="venetian-section-heading">
          <div className="venetian-eyebrow">
            PERSONALISE YOUR BLINDS
          </div>

          <div className="venetian-section-title">
            Configure Your Venetian Blinds
          </div>

          <div className="venetian-section-description">
            Select your preferences, enter window measurements
            and receive an instant estimated price.
          </div>
        </div>

        <div className="venetian-calculator-layout">

          <div className="venetian-calculator-main">

            <div className="venetian-config-card">
              <div className="venetian-config-heading">
                <span className="venetian-step-number">01</span>
                <div>
                  <div className="venetian-config-title">
                    Material & Quality
                  </div>
                  <div className="venetian-config-subtitle">
                    Select your preferred material and quality.
                  </div>
                </div>
              </div>

              <div className="venetian-field-label">
                Material Type
              </div>

              <div className="venetian-option-grid">
                {materialOptions.map((item) => (
                  <button
                    key={item.name}
                    className={`venetian-option-card ${
                      material === item.name
                        ? "venetian-option-active"
                        : ""
                    }`}
                    onClick={() => setMaterial(item.name)}
                  >
                    <span className="venetian-option-tag">
                      {item.tag}
                    </span>

                    <span className="venetian-option-name">
                      {item.name}
                    </span>

                    <span className="venetian-option-description">
                      {item.description}
                    </span>

                    <span className="venetian-option-rate">
                      ₹{item.rate}/sq.ft
                    </span>
                  </button>
                ))}
              </div>

              <div className="venetian-field-label">
                Quality Level
              </div>

              <div className="venetian-select-grid">
                {qualityOptions.map((item) => (
                  <button
                    key={item.name}
                    className={`venetian-select-option ${
                      quality === item.name
                        ? "venetian-select-active"
                        : ""
                    }`}
                    onClick={() => setQuality(item.name)}
                  >
                    {item.name}
                  </button>
                ))}
              </div>
            </div>

            <div className="venetian-config-card">
              <div className="venetian-config-heading">
                <span className="venetian-step-number">02</span>
                <div>
                  <div className="venetian-config-title">
                    Slat Size & Appearance
                  </div>
                  <div className="venetian-config-subtitle">
                    Personalise the look of your blinds.
                  </div>
                </div>
              </div>

              <div className="venetian-field-label">
                Horizontal Slat Width
              </div>

              <div className="venetian-select-grid">
                {slatOptions.map((item) => (
                  <button
                    key={item}
                    className={`venetian-select-option ${
                      slatSize === item
                        ? "venetian-select-active"
                        : ""
                    }`}
                    onClick={() => setSlatSize(item)}
                  >
                    {item}
                  </button>
                ))}
              </div>

              <div className="venetian-field-label">
                Colour Selection
              </div>

              <select
                className="venetian-input"
                value={colour}
                onChange={(event) => setColour(event.target.value)}
              >
                {colourOptions.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>

              <div className="venetian-field-label">
                Surface Finish
              </div>

              <div className="venetian-select-grid venetian-finish-grid">
                {finishOptions.map((item) => (
                  <button
                    key={item}
                    className={`venetian-select-option ${
                      finish === item
                        ? "venetian-select-active"
                        : ""
                    }`}
                    onClick={() => setFinish(item)}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>

            <div className="venetian-config-card">
              <div className="venetian-config-heading">
                <span className="venetian-step-number">03</span>
                <div>
                  <div className="venetian-config-title">
                    Operation & Mounting
                  </div>
                  <div className="venetian-config-subtitle">
                    Choose how your blinds operate and fit.
                  </div>
                </div>
              </div>

              <div className="venetian-field-label">
                Operating System
              </div>

              <div className="venetian-select-grid venetian-operation-grid">
                {operationOptions.map((item) => (
                  <button
                    key={item}
                    className={`venetian-select-option ${
                      operation === item
                        ? "venetian-select-active"
                        : ""
                    }`}
                    onClick={() => {
                      setOperation(item);
                      setMotor(item === "Motorized Operation");
                    }}
                  >
                    {item}
                  </button>
                ))}
              </div>

              <div className="venetian-field-label">
                Mounting Preference
              </div>

              <div className="venetian-select-grid">
                {mountingOptions.map((item) => (
                  <button
                    key={item}
                    className={`venetian-select-option ${
                      mounting === item
                        ? "venetian-select-active"
                        : ""
                    }`}
                    onClick={() => setMounting(item)}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>

            <div className="venetian-config-card">
              <div className="venetian-config-heading">
                <span className="venetian-step-number">04</span>
                <div>
                  <div className="venetian-config-title">
                    Window Measurements
                  </div>
                  <div className="venetian-config-subtitle">
                    Enter width and height in inches.
                  </div>
                </div>
              </div>

              {windows.map((window, index) => (
                <div className="venetian-window-card" key={window.id}>
                  <div className="venetian-window-heading">
                    <div className="venetian-window-title">
                      Window {index + 1}
                    </div>

                    {windows.length > 1 && (
                      <button
                        className="venetian-remove-button"
                        onClick={() => removeWindow(window.id)}
                      >
                        Remove ×
                      </button>
                    )}
                  </div>

                  <div className="venetian-measurement-grid">
                    <div className="venetian-input-group">
                      <label className="venetian-field-label">
                        Width (inches)
                      </label>

                      <input
                        className="venetian-input"
                        type="number"
                        min="0"
                        placeholder="Enter width"
                        value={window.width}
                        onChange={(event) =>
                          updateWindow(
                            window.id,
                            "width",
                            event.target.value
                          )
                        }
                      />
                    </div>

                    <div className="venetian-input-group">
                      <label className="venetian-field-label">
                        Height (inches)
                      </label>

                      <input
                        className="venetian-input"
                        type="number"
                        min="0"
                        placeholder="Enter height"
                        value={window.height}
                        onChange={(event) =>
                          updateWindow(
                            window.id,
                            "height",
                            event.target.value
                          )
                        }
                      />
                    </div>

                    <div className="venetian-input-group">
                      <label className="venetian-field-label">
                        Quantity
                      </label>

                      <input
                        className="venetian-input"
                        type="number"
                        min="1"
                        value={window.quantity}
                        onChange={(event) =>
                          updateWindow(
                            window.id,
                            "quantity",
                            event.target.value
                          )
                        }
                      />
                    </div>
                  </div>

                  <div className="venetian-window-area">
                    Calculated Area:
                    <span>
                      {calculations.windowDetails[
                        index
                      ].area.toFixed(2)}{" "}
                      sq.ft
                    </span>
                  </div>
                </div>
              ))}

              <button
                className="venetian-add-window-button"
                onClick={addWindow}
              >
                + Add Another Window
              </button>
            </div>

            <div className="venetian-config-card">
              <div className="venetian-config-heading">
                <span className="venetian-step-number">05</span>
                <div>
                  <div className="venetian-config-title">
                    Additional Services
                  </div>
                  <div className="venetian-config-subtitle">
                    Complete your blinds installation.
                  </div>
                </div>
              </div>

              <div className="venetian-addon-list">
                <label className="venetian-addon-card">
                  <input
                    type="checkbox"
                    checked={valance}
                    onChange={(event) =>
                      setValance(event.target.checked)
                    }
                  />

                  <span className="venetian-addon-content">
                    <span className="venetian-addon-title">
                      Decorative Valance
                    </span>
                    <span className="venetian-addon-description">
                      Adds a neat and premium finish to the headrail.
                    </span>
                  </span>

                  <span className="venetian-addon-price">
                    + ₹350
                  </span>
                </label>

                <label className="venetian-addon-card">
                  <input
                    type="checkbox"
                    checked={installation}
                    onChange={(event) =>
                      setInstallation(event.target.checked)
                    }
                  />

                  <span className="venetian-addon-content">
                    <span className="venetian-addon-title">
                      Professional Installation
                    </span>
                    <span className="venetian-addon-description">
                      Professional fitting and installation support.
                    </span>
                  </span>

                  <span className="venetian-addon-price">
                    + ₹500
                  </span>
                </label>

                <label className="venetian-addon-card">
                  <input
                    type="checkbox"
                    checked={motor}
                    onChange={(event) => {
                      setMotor(event.target.checked);
                      if (event.target.checked) {
                        setOperation("Motorized Operation");
                      }
                    }}
                  />

                  <span className="venetian-addon-content">
                    <span className="venetian-addon-title">
                      Motorisation Upgrade
                    </span>
                    <span className="venetian-addon-description">
                      Convenient motorised operation for selected models.
                    </span>
                  </span>

                  <span className="venetian-addon-price">
                    + ₹2,500
                  </span>
                </label>
              </div>
            </div>

            <div className="venetian-config-card">
              <div className="venetian-config-heading">
                <span className="venetian-step-number">06</span>
                <div>
                  <div className="venetian-config-title">
                    Your Contact Details
                  </div>
                  <div className="venetian-config-subtitle">
                    Share your details to receive a final quotation.
                  </div>
                </div>
              </div>

              <div className="venetian-contact-grid">
                <div className="venetian-input-group">
                  <label className="venetian-field-label">
                    Your Name *
                  </label>
                  <input
                    className="venetian-input"
                    value={customerName}
                    onChange={(event) =>
                      setCustomerName(event.target.value)
                    }
                    placeholder="Enter your name"
                  />
                </div>

                <div className="venetian-input-group">
                  <label className="venetian-field-label">
                    Mobile Number *
                  </label>
                  <input
                    className="venetian-input"
                    type="tel"
                    value={phone}
                    onChange={(event) =>
                      setPhone(event.target.value)
                    }
                    placeholder="Enter mobile number"
                  />
                </div>

                <div className="venetian-input-group venetian-full-width">
                  <label className="venetian-field-label">
                    Location
                  </label>
                  <input
                    className="venetian-input"
                    value={location}
                    onChange={(event) =>
                      setLocation(event.target.value)
                    }
                    placeholder="Enter your city / area"
                  />
                </div>

                <div className="venetian-input-group venetian-full-width">
                  <label className="venetian-field-label">
                    Additional Requirements
                  </label>
                  <textarea
                    className="venetian-input venetian-textarea"
                    value={notes}
                    onChange={(event) =>
                      setNotes(event.target.value)
                    }
                    placeholder="Tell us about your requirements..."
                  />
                </div>
              </div>
            </div>

          </div>

          <aside className="venetian-summary-card">
            <div className="venetian-summary-top">
              <div className="venetian-summary-eyebrow">
                YOUR CUSTOM DESIGN
              </div>

              <div className="venetian-summary-title">
                Price Summary
              </div>

              <div className="venetian-summary-subtitle">
                Your estimated project details.
              </div>
            </div>

            <div className="venetian-summary-material">
              <div className="venetian-summary-material-name">
                {material}
              </div>

              <div className="venetian-summary-quality">
                {quality} Quality · {slatSize}
              </div>
            </div>

            <div className="venetian-summary-details">
              <div className="venetian-summary-row">
                <span>Colour</span>
                <span>{colour}</span>
              </div>

              <div className="venetian-summary-row">
                <span>Finish</span>
                <span>{finish}</span>
              </div>

              <div className="venetian-summary-row">
                <span>Operation</span>
                <span>{operation}</span>
              </div>

              <div className="venetian-summary-row">
                <span>Mounting</span>
                <span>{mounting}</span>
              </div>

              <div className="venetian-summary-row">
                <span>Windows</span>
                <span>{windows.length}</span>
              </div>

              <div className="venetian-summary-row">
                <span>Total Area</span>
                <span>
                  {calculations.totalArea.toFixed(2)} sq.ft
                </span>
              </div>

              <div className="venetian-summary-row">
                <span>Rate / sq.ft</span>
                <span>{formatPrice(calculations.rate)}</span>
              </div>
            </div>

            <div className="venetian-summary-divider" />

            <div className="venetian-summary-price-row">
              <span>Material Amount</span>
              <span>
                {formatPrice(calculations.materialAmount)}
              </span>
            </div>

            <div className="venetian-summary-price-row">
              <span>Additional Services</span>
              <span>
                {formatPrice(calculations.addons)}
              </span>
            </div>

            <div className="venetian-summary-total">
              <div className="venetian-total-label">
                Estimated Total
              </div>

              <div className="venetian-total-price">
                {formatPrice(calculations.total)}
              </div>

              <div className="venetian-total-note">
                Final quotation depends on measurements,
                material availability and installation requirements.
              </div>
            </div>

            <button
              className="venetian-whatsapp-button"
              onClick={sendWhatsApp}
            >
              Send Enquiry on WhatsApp →
            </button>

            <button
              className="venetian-reset-button"
              onClick={resetCalculator}
            >
              ↻ Reset Calculator
            </button>

            <div className="venetian-summary-support">
              <span>✦</span>
              Need assistance? Our team is ready to help.
              <div>63834 31936</div>
            </div>
          </aside>

        </div>
      </section>

      <section className="venetian-process-section">
        <div className="venetian-section-heading">
          <div className="venetian-eyebrow">
            SIMPLE & HASSLE-FREE
          </div>

          <div className="venetian-section-title">
            From Selection to Installation
          </div>
        </div>

        <div className="venetian-process-grid">
          {[
            {
              number: "01",
              title: "Choose Your Design",
              description: "Select material, colour and finish.",
            },
            {
              number: "02",
              title: "Measurement",
              description: "Get your window measurements confirmed.",
            },
            {
              number: "03",
              title: "Customisation",
              description: "Your blinds are prepared to your requirements.",
            },
            {
              number: "04",
              title: "Installation",
              description: "Enjoy your beautifully finished windows.",
            },
          ].map((item) => (
            <div className="venetian-process-card" key={item.number}>
              <div className="venetian-process-number">
                {item.number}
              </div>

              <div className="venetian-process-title">
                {item.title}
              </div>

              <div className="venetian-process-description">
                {item.description}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="venetian-cta-section">
        <div className="venetian-cta-content">
          <div className="venetian-cta-eyebrow">
            SIVENTHRA INTERIOR AND DECORS
          </div>

          <div className="venetian-cta-title">
            Give Your Windows a Beautiful New Look.
          </div>

          <div className="venetian-cta-description">
            Explore customised Venetian blinds with quality
            materials, thoughtful designs and professional support.
          </div>

          <button
            className="venetian-cta-button"
            onClick={() => navigate("/contact")}
          >
            Talk to Our Team →
          </button>
        </div>
      </section>

    </div>
  );
}

export default VenetianBlinds;
