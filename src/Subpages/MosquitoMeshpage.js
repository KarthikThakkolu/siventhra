
import React, { useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import "./MosquitoMeshpage.css";

const productDetails = {
  metal: {
    name: "Metal Security Mosquito Mesh",
    subtitle: "Strong protection with a premium metal finish.",
    rate: 750,
    installation: 1000,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSSG5fkElEBvIHrbeGfNf7TI7zhN84yYtBnB_8cgK732Q&s=10",
    description:
      "A durable metal mosquito mesh solution designed for customers looking for additional strength and long-term protection.",
    features: [
      "Strong metal mesh construction",
      "Designed for long-term use",
      "Allows ventilation",
      "Customised measurements",
      "Professional installation",
    ],
  },

  sliding: {
    name: "Sliding Mosquito Mesh",
    subtitle: "Smooth operation for modern windows and doors.",
    rate: 260,
    installation: 350,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRZUiSW6L0ou0wN6_GcODtaoaikIQchE6S9eSaynkgLgA&s=10",
    description:
      "A practical sliding mosquito mesh system designed for convenient access, ventilation and everyday use.",
    features: [
      "Smooth sliding operation",
      "Space-saving design",
      "Convenient everyday use",
      "Customised measurements",
      "Professional installation",
    ],
  },

  openable: {
    name: "Openable Door Mosquito Mesh",
    subtitle: "Convenient hinged mesh doors for everyday living.",
    rate: 260,
    installation: 350,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTNOkwx4xQzegqVeVm6EbL69i8Q9Sf8LnoBrBISMkBk2Q&s=10",
    description:
      "An openable mosquito mesh door solution that provides convenient access while helping keep insects outside.",
    features: [
      "Hinged opening mechanism",
      "Convenient door access",
      "Customised measurements",
      "Suitable for selected door openings",
      "Professional installation",
    ],
  },
};

function MosquitoMeshpage() {
  const { productType } = useParams();
  const navigate = useNavigate();

  const product = productDetails[productType];

  const [width, setWidth] = useState("");
  const [height, setHeight] = useState("");
  const [quantity, setQuantity] = useState("1");
  const [customerName, setCustomerName] = useState("");
  const [phone, setPhone] = useState("");
  const [location, setLocation] = useState("");
  const [notes, setNotes] = useState("");

  const formatCurrency = (value) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 2,
    }).format(value);

  const estimate = useMemo(() => {
    if (!product) {
      return {
        area: 0,
        materialCost: 0,
        installationCost: 0,
        total: 0,
      };
    }

    const w = Number(width);
    const h = Number(height);
    const qty = Number(quantity);

    if (
      !Number.isFinite(w) ||
      !Number.isFinite(h) ||
      !Number.isFinite(qty) ||
      w <= 0 ||
      h <= 0 ||
      qty <= 0
    ) {
      return {
        area: 0,
        materialCost: 0,
        installationCost: 0,
        total: 0,
      };
    }

    const area = w * h * qty;
    const materialCost = area * product.rate;
    const installationCost = product.installation * qty;

    return {
      area,
      materialCost,
      installationCost,
      total: materialCost + installationCost,
    };
  }, [width, height, quantity, product]);

  if (!product) {
    return (
      <main className="mosquito-details-page">
        <section className="mosquito-not-found">
          <h2 className="mosquito-not-found-title">
            Product Not Found
          </h2>

          <p className="mosquito-not-found-description">
            Please select a valid mosquito mesh product.
          </p>

          <button
            type="button"
            className="mosquito-detail-primary-btn"
            onClick={() => navigate("/Pages/MosquitoMesh")}
          >
            Back to Products
          </button>
        </section>
      </main>
    );
  }

  const validMeasurements =
    Number(width) > 0 &&
    Number(height) > 0 &&
    Number(quantity) > 0;

  const handleWhatsAppEnquiry = (event) => {
    event.preventDefault();

    if (!validMeasurements) {
      window.alert(
        "Please enter valid width, height and quantity."
      );
      return;
    }

    if (
      !customerName.trim() ||
      !phone.trim() ||
      !location.trim()
    ) {
      window.alert(
        "Please enter your name, phone number and location."
      );
      return;
    }

    if (!/^[6-9]\d{9}$/.test(phone.trim())) {
      window.alert(
        "Please enter a valid 10-digit Indian mobile number."
      );
      return;
    }

    const message = `
Hello Siventhra Interior & Decors,

I would like to enquire about:

Product: ${product.name}
Customer Name: ${customerName}
Phone: ${phone}
Location: ${location}

Measurements:
Width: ${width} ft
Height: ${height} ft
Quantity: ${quantity}

Total Area: ${estimate.area.toFixed(2)} sq.ft.

Material Rate: ${formatCurrency(product.rate)} / sq.ft.
Material Cost: ${formatCurrency(estimate.materialCost)}
Installation & Transport: ${formatCurrency(estimate.installationCost)}

Estimated Total: ${formatCurrency(estimate.total)}

Additional Requirements:
${notes || "Not specified"}

Please contact me with further details.
    `.trim();

    window.open(
      `https://wa.me/916383431936?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  const resetCalculator = () => {
    setWidth("");
    setHeight("");
    setQuantity("1");
    setCustomerName("");
    setPhone("");
    setLocation("");
    setNotes("");
  };

  const scrollToCalculator = () => {
    document
      .getElementById("mosquito-calculator")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  const openWhatsApp = () => {
    const message =
      "Hello Siventhra, I need mosquito mesh assistance.";

    window.open(
      `https://wa.me/916383431936?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <main className="mosquito-details-page">

      {/* HERO SECTION */}

      <section className="mosquito-detail-hero">

        <div className="mosquito-detail-hero-content">

          <button
            type="button"
            className="mosquito-back-btn"
            onClick={() => navigate("/Pages/MosquitoMesh")}
          >
            ← Back to Mosquito Mesh
          </button>

          <div className="mosquito-detail-eyebrow">
            SIVENTHRA INTERIOR & DECORS
          </div>

          <h1 className="mosquito-detail-hero-title">
            {product.name}
          </h1>

          <p className="mosquito-detail-hero-description">
            {product.subtitle}
          </p>

          <div className="mosquito-detail-rate">

            <span className="mosquito-rate-label">
              Starting from
            </span>

            <strong className="mosquito-rate-value">
              {formatCurrency(product.rate)}
            </strong>

            <span className="mosquito-rate-unit">
              per sq.ft.
            </span>

          </div>

          <button
            type="button"
            className="mosquito-detail-primary-btn"
            onClick={scrollToCalculator}
          >
            Calculate Your Estimate
            <span className="mosquito-detail-btn-arrow">↘</span>
          </button>

        </div>

        <div className="mosquito-detail-hero-image-wrap">
          <img
            className="mosquito-detail-hero-image"
            src={product.image}
            alt={product.name}
          />
        </div>

      </section>

      {/* PRODUCT INFORMATION */}

      <section className="mosquito-detail-info-section">

        <div className="mosquito-detail-info-content">

          <div className="mosquito-detail-eyebrow">
            PRODUCT OVERVIEW
          </div>

          <h2 className="mosquito-info-title">
            Designed for Comfort and Protection
          </h2>

          <p className="mosquito-info-description">
            {product.description}
          </p>

          <div className="mosquito-detail-feature-list">

            {product.features.map((feature) => (
              <div
                className="mosquito-detail-feature"
                key={feature}
              >
                <span className="mosquito-detail-check">
                  ✓
                </span>

                <span className="mosquito-detail-feature-text">
                  {feature}
                </span>
              </div>
            ))}

          </div>

        </div>

        <div className="mosquito-detail-info-card">

          <div className="mosquito-detail-info-icon">
            ₹
          </div>

          <h3 className="mosquito-info-card-title">
            Transparent Pricing
          </h3>

          <p className="mosquito-info-card-description">
            Calculate your approximate material and installation
            cost using your measurements.
          </p>

          <div className="mosquito-detail-price-row">
            <span className="mosquito-price-label">
              Material rate
            </span>

            <strong className="mosquito-price-value">
              {formatCurrency(product.rate)} / sq.ft.
            </strong>
          </div>

          <div className="mosquito-detail-price-row">
            <span className="mosquito-price-label">
              Installation per door
            </span>

            <strong className="mosquito-price-value">
              {formatCurrency(product.installation)}
            </strong>
          </div>

          <span className="mosquito-detail-small-note">
            Final quotation may vary after site measurement
            and confirmation.
          </span>

        </div>

      </section>

      {/* CALCULATOR SECTION */}

      <section
        className="mosquito-calculator-section"
        id="mosquito-calculator"
      >

        <div className="mosquito-calculator-heading">

          <div className="mosquito-detail-eyebrow">
            INSTANT ESTIMATE
          </div>

          <h2 className="mosquito-calculator-title">
            Calculate Your Mosquito Mesh Cost
          </h2>

          <p className="mosquito-calculator-description">
            Enter the width and height in feet to calculate
            your approximate requirement.
          </p>

        </div>

        <div className="mosquito-calculator-layout">

          {/* CUSTOMER FORM */}

          <form
            className="mosquito-calculator-form"
            onSubmit={handleWhatsAppEnquiry}
          >

            <div className="mosquito-calculator-form-heading">

              <h3 className="mosquito-form-title">
                Measurement Details
              </h3>

              <p className="mosquito-form-description">
                All measurements should be entered in feet.
              </p>

            </div>

            <div className="mosquito-measurement-grid">

              <div className="mosquito-field">

                <label
                  className="mosquito-field-label"
                  htmlFor="mesh-width"
                >
                  Width (ft)
                </label>

                <input
                  className="mosquito-field-input"
                  id="mesh-width"
                  type="number"
                  min="0.1"
                  step="0.01"
                  placeholder="Example: 4"
                  value={width}
                  onChange={(event) =>
                    setWidth(event.target.value)
                  }
                  required
                />

              </div>

              <div className="mosquito-field">

                <label
                  className="mosquito-field-label"
                  htmlFor="mesh-height"
                >
                  Height (ft)
                </label>

                <input
                  className="mosquito-field-input"
                  id="mesh-height"
                  type="number"
                  min="0.1"
                  step="0.01"
                  placeholder="Example: 5"
                  value={height}
                  onChange={(event) =>
                    setHeight(event.target.value)
                  }
                  required
                />

              </div>

            </div>

            <div className="mosquito-field">

              <label
                className="mosquito-field-label"
                htmlFor="mesh-quantity"
              >
                Number of Doors / Windows
              </label>

              <input
                className="mosquito-field-input"
                id="mesh-quantity"
                type="number"
                min="1"
                step="1"
                value={quantity}
                onChange={(event) =>
                  setQuantity(event.target.value)
                }
                required
              />

            </div>

            <div className="mosquito-calculator-divider"></div>

            <div className="mosquito-calculator-form-heading">

              <h3 className="mosquito-form-title">
                Your Contact Details
              </h3>

              <p className="mosquito-form-description">
                Share your details to receive a quotation.
              </p>

            </div>

            <div className="mosquito-field">

              <label
                className="mosquito-field-label"
                htmlFor="mesh-customer-name"
              >
                Your Name
              </label>

              <input
                className="mosquito-field-input"
                id="mesh-customer-name"
                type="text"
                placeholder="Enter your name"
                value={customerName}
                onChange={(event) =>
                  setCustomerName(event.target.value)
                }
                required
              />

            </div>

            <div className="mosquito-field">

              <label
                className="mosquito-field-label"
                htmlFor="mesh-phone"
              >
                Mobile Number
              </label>

              <input
                className="mosquito-field-input"
                id="mesh-phone"
                type="tel"
                inputMode="numeric"
                maxLength="10"
                placeholder="10-digit mobile number"
                value={phone}
                onChange={(event) =>
                  setPhone(
                    event.target.value
                      .replace(/\D/g, "")
                      .slice(0, 10)
                  )
                }
                required
              />

            </div>

            <div className="mosquito-field">

              <label
                className="mosquito-field-label"
                htmlFor="mesh-location"
              >
                Installation Location
              </label>

              <input
                className="mosquito-field-input"
                id="mesh-location"
                type="text"
                placeholder="Enter your city / area"
                value={location}
                onChange={(event) =>
                  setLocation(event.target.value)
                }
                required
              />

            </div>

            <div className="mosquito-field">

              <label
                className="mosquito-field-label"
                htmlFor="mesh-notes"
              >
                Additional Requirements
              </label>

              <textarea
                className="mosquito-field-textarea"
                id="mesh-notes"
                rows="3"
                placeholder="Any additional details..."
                value={notes}
                onChange={(event) =>
                  setNotes(event.target.value)
                }
              />

            </div>

            <div className="mosquito-calculator-actions">

              <button
                className="mosquito-detail-primary-btn mosquito-submit-btn"
                type="submit"
              >
                Send Enquiry on WhatsApp ↗
              </button>

              <button
                className="mosquito-reset-btn"
                type="button"
                onClick={resetCalculator}
              >
                Reset Calculator
              </button>

            </div>

          </form>

          {/* LIVE ESTIMATE SUMMARY */}

          <aside className="mosquito-summary-card">

            <div className="mosquito-summary-top">

              <span className="mosquito-summary-eyebrow">
                YOUR ESTIMATE
              </span>

              <h3 className="mosquito-summary-title">
                {product.name}
              </h3>

              <p className="mosquito-summary-description">
                Approximate cost breakdown
              </p>

            </div>

            <div className="mosquito-summary-price">

              <span className="mosquito-summary-price-label">
                Estimated Total
              </span>

              <strong className="mosquito-summary-total">
                {formatCurrency(estimate.total)}
              </strong>

            </div>

            <div className="mosquito-summary-row">
              <span className="mosquito-summary-label">
                Width
              </span>

              <strong className="mosquito-summary-value">
                {width ? `${width} ft` : "—"}
              </strong>
            </div>

            <div className="mosquito-summary-row">
              <span className="mosquito-summary-label">
                Height
              </span>

              <strong className="mosquito-summary-value">
                {height ? `${height} ft` : "—"}
              </strong>
            </div>

            <div className="mosquito-summary-row">
              <span className="mosquito-summary-label">
                Quantity
              </span>

              <strong className="mosquito-summary-value">
                {quantity || "—"}
              </strong>
            </div>

            <div className="mosquito-summary-row">
              <span className="mosquito-summary-label">
                Total Area
              </span>

              <strong className="mosquito-summary-value">
                {estimate.area.toFixed(2)} sq.ft.
              </strong>
            </div>

            <div className="mosquito-summary-divider"></div>

            <div className="mosquito-summary-row">
              <span className="mosquito-summary-label">
                Material Cost
              </span>

              <strong className="mosquito-summary-value">
                {formatCurrency(estimate.materialCost)}
              </strong>
            </div>

            <div className="mosquito-summary-row">
              <span className="mosquito-summary-label">
                Installation & Transport
              </span>

              <strong className="mosquito-summary-value">
                {formatCurrency(estimate.installationCost)}
              </strong>
            </div>

            <div className="mosquito-summary-note">

              <span className="mosquito-summary-note-icon">
                i
              </span>

              <p className="mosquito-summary-note-text">
                This is an approximate estimate based on the
                entered measurements. Final pricing will be
                confirmed after site measurement.
              </p>

            </div>

            <div className="mosquito-summary-contact">

              <span className="mosquito-contact-label">
                Need assistance?
              </span>

              <strong className="mosquito-contact-number">
                63834 31936
              </strong>

              <small className="mosquito-contact-brand">
                Siventhra Interior & Decors
              </small>

            </div>

          </aside>

        </div>

      </section>

      {/* BOTTOM CTA */}

      <section className="mosquito-detail-bottom-cta">

        <div className="mosquito-detail-eyebrow">
          SIVENTHRA INTERIOR & DECORS
        </div>

        <h2 className="mosquito-bottom-cta-title">
          Let's Make Your Home More Comfortable
        </h2>

        <p className="mosquito-bottom-cta-description">
          Contact our team for product details and installation support.
        </p>

        <button
          type="button"
          className="mosquito-detail-primary-btn"
          onClick={openWhatsApp}
        >
          Contact Us on WhatsApp ↗
        </button>

      </section>

    </main>
  );
}

export default MosquitoMeshpage;
